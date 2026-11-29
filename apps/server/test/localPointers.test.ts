import { mkdir, mkdtemp, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { basename, join } from 'node:path'
import { URI } from 'vscode-uri'
import { TextDocument } from 'vscode-languageserver-textdocument'
import { afterAll, beforeAll, describe, expect, it } from 'vitest'
import { checkDocument } from '../src/diagnostic'
import { fragmentClassName } from '../src/index/fragments'
import { renameConflict, renameEdits } from '../src/index/navigation'
import { WorkspaceIndex, type PointerCheck } from '../src/index/workspaceIndex'
import type {
  SchemaAttributeDef,
  SchemaFileContent,
} from '../src/interfaces/schemas'

function def(fields: Partial<SchemaAttributeDef> = {}): SchemaAttributeDef {
  return {
    description: '',
    type: 'string',
    isArray: false,
    values: null,
    pointsTo: null,
    status: 'active',
    default: null,
    expectedExtensions: null,
    required: false,
    versionNote: null,
    supportsLocalization: false,
    internalOnly: false,
    notes: '',
    ...fields,
  }
}

function schema(key: Record<string, SchemaAttributeDef>): SchemaFileContent {
  return {
    meta: { version: '1.0.0', documentationStatus: 'undocumented' },
    scope: '',
    description: '',
    superclass: '',
    versionNote: null,
    allowsSiiNunitRoot: true,
    inheritsFrom: [],
    key,
  }
}

const SCHEMAS: Record<string, SchemaFileContent> = {
  truck: schema({
    wheels: def({ type: 'owner_ptr', isArray: true }),
    cabin: def({ type: 'link_ptr' }),
    width: def({ type: 'float' }),
  }),
  wheel: schema({ size: def({ type: 'float' }) }),
}
const schemaFor = (className: string) => SCHEMAS[className]

const codes = (
  text: string,
  nearby: Set<string> | undefined,
  uri = 'file:///mod/def/a.sii',
  fragmentClass?: string
) =>
  checkDocument(
    TextDocument.create(uri, 'sii', 1, text),
    ['warning'],
    schemaFor,
    fragmentClass,
    nearby
  ).issues.filter((issue) => issue.code === 'unknown-nameless-unit')

describe('unknown-nameless-unit', () => {
  const truck = (body: string) =>
    `SiiNunit\n{\nwheel : .w0 {\n}\ntruck : truck.a {\n${body}\n}\n}\n`

  it('reports a pointer to a nameless unit the file does not have', () => {
    const text = truck('wheels[]: .w0\nwheels[]: .w1')
    const issues = codes(text, new Set())
    expect(issues).toHaveLength(1)
    expect(text.slice(issues[0]!.range.start, issues[0]!.range.end)).toBe('.w1')
    expect(issues[0]!.severity).toBe('warning')
  })

  it('accepts one defined in a file @included with it', () => {
    expect(codes(truck('wheels[]: .w1'), new Set(['.w1']))).toEqual([])
  })

  it('says nothing when the include group cannot be read', () => {
    expect(codes(truck('wheels[]: .w1'), undefined)).toEqual([])
  })

  it('leaves named units, null, floats and counts alone', () => {
    const text = truck(
      'cabin: cabin.x\nwheels: 2\nwheels[]: null\nwidth: .9\ncabin: "named.one"'
    )
    expect(codes(text, new Set())).toEqual([])
  })

  it('checks quoted names on the inside', () => {
    const issues = codes(truck('cabin: ".c1"'), new Set())
    expect(issues).toHaveLength(1)
  })

  it('checks a .sui fragment with the class of its includers', () => {
    const issues = codes(
      'wheels[]: .w0\nwheels[]: .w9\n',
      new Set(['.w0']),
      'file:///mod/def/part.sui',
      'truck'
    )
    expect(issues.map((issue) => issue.message)).toEqual([
      'No unit ".w9" here: a nameless unit must be in this file or a file @included with it',
    ])
  })
})

describe('WorkspaceIndex.namelessUnitsAround', () => {
  let mod: string
  const index = new WorkspaceIndex()
  const file = (relative: string) =>
    index.get(URI.file(join(mod, relative)).toString())!

  beforeAll(async () => {
    mod = await mkdtemp(join(tmpdir(), 'scs-nameless-test-'))
    await writeFile(join(mod, 'manifest.sii'), 'SiiNunit\n{\n}\n')
    await mkdir(join(mod, 'def', 'truck'), { recursive: true })
    const put = (relative: string, text: string) =>
      writeFile(join(mod, relative), text)
    // A truck that includes its wheels, and a fragment pointing to them.
    await put(
      'def/truck/a.sii',
      'SiiNunit\n{\n@include "wheels.sui"\ntruck : truck.a {\n@include "parts.sui"\n}\n}\n'
    )
    await put('def/truck/wheels.sui', 'wheel : .w0 {\n}\nwheel : .w1 {\n}\n')
    await put('def/truck/parts.sui', 'wheels[]: .w0\n')
    // Includes a file the mod doesn't have (the game's).
    await put(
      'def/truck/b.sii',
      'SiiNunit\n{\n@include "/def/game_only.sui"\nwheel : .b0 {\n}\n}\n'
    )
    // A .sui nothing in the mod includes.
    await put('def/truck/orphan.sui', 'wheels[]: .w0\n')
    // Two files sharing one fragment see each other's units.
    await put(
      'def/truck/c.sii',
      'SiiNunit\n{\nwheel : .c0 {\n}\ntruck : truck.c {\n@include "parts.sui"\n}\n}\n'
    )
    // A fragment shared with a file whose other include is missing: the
    // missing file says nothing about d.sii.
    await put('def/truck/shared.sui', 'wheels[]: .d0\n')
    await put(
      'def/truck/d.sii',
      'SiiNunit\n{\nwheel : .d0 {\n}\ntruck : truck.d {\n@include "shared.sui"\n}\n}\n'
    )
    await put(
      'def/truck/e.sii',
      'SiiNunit\n{\n@include "/def/game_only.sui"\ntruck : truck.e {\n@include "shared.sui"\n}\n}\n'
    )
    await index.scan([mod], () => false)
  })
  afterAll(() => rm(mod, { recursive: true, force: true }))

  it('sees the units of the files it includes', () => {
    expect([...index.namelessUnitsAround(file('def/truck/a.sii'))!]).toEqual(
      expect.arrayContaining(['.w0', '.w1'])
    )
  })

  it('gives a fragment the units of its includers and their includes', () => {
    const names = index.namelessUnitsAround(file('def/truck/parts.sui'))!
    expect([...names]).toEqual(expect.arrayContaining(['.w0', '.w1', '.c0']))
    expect(
      fragmentClassName(index.classesOf(file('def/truck/parts.sui')))
    ).toBe('truck')
  })

  it('gives up on an @include of a file it does not have', () => {
    expect(index.namelessUnitsAround(file('def/truck/b.sii'))).toBeUndefined()
  })

  it("isn't silenced by a missing include of a file it only shares a fragment with", () => {
    expect(index.namelessUnitsAround(file('def/truck/d.sii'))).toBeDefined()
    // The fragment itself is read into e.sii too, so it can't say.
    expect(
      index.namelessUnitsAround(file('def/truck/shared.sui'))
    ).toBeUndefined()
  })

  it('gives up on a .sui nothing includes', () => {
    expect(
      index.namelessUnitsAround(file('def/truck/orphan.sui'))
    ).toBeUndefined()
  })
})

describe('navigation of nameless units across @include', () => {
  let mod: string
  const index = new WorkspaceIndex()
  const isPointer: PointerCheck = async (_className, key) => key === 'wheels'
  const uri = (relative: string) => URI.file(join(mod, relative)).toString()
  const names = (files: { file: { filePath: string } }[]) =>
    files.map(({ file }) => basename(file.filePath)).sort()

  beforeAll(async () => {
    mod = await mkdtemp(join(tmpdir(), 'scs-nameless-nav-test-'))
    await writeFile(join(mod, 'manifest.sii'), 'SiiNunit\n{\n}\n')
    await mkdir(join(mod, 'def'), { recursive: true })
    const put = (relative: string, text: string) =>
      writeFile(join(mod, relative), text)
    await put(
      'def/a.sii',
      'SiiNunit\n{\n@include "wheels.sui"\ntruck : truck.a {\n@include "parts.sui"\n}\n}\n'
    )
    await put('def/wheels.sui', 'wheel : .w0 {\n}\n')
    await put('def/parts.sui', 'wheels[]: .w0\n')
    // Two trucks, each with its own .s0, sharing the fragment that points to it.
    for (const name of ['x', 'y'])
      await put(
        `def/${name}.sii`,
        `SiiNunit\n{\nwheel : .s0 {\n}\ntruck : truck.${name} {\n@include "shared.sui"\n}\n}\n`
      )
    await put('def/shared.sui', 'wheels[]: .s0\n')
    await index.scan([mod], () => false)
  })
  afterAll(() => rm(mod, { recursive: true, force: true }))

  it('finds the definition in another file read with this one', () => {
    expect(names(index.definitions('.w0', uri('def/parts.sui')))).toEqual([
      'wheels.sui',
    ])
  })

  it('finds pointers in the fragments of the file that includes it', async () => {
    const refs = await index.references('.w0', uri('def/wheels.sui'), isPointer)
    expect(names(refs)).toEqual(['parts.sui'])
  })

  it('renames across the files when only one unit has the name', async () => {
    expect(
      await renameConflict(index, '.w0', uri('def/a.sii'), isPointer)
    ).toBeUndefined()
    const edits = await renameEdits(
      index,
      '.w0',
      '.w9',
      uri('def/a.sii'),
      isPointer
    )
    expect(edits?.map((e) => basename(e.file.filePath)).sort()).toEqual([
      'parts.sui',
      'wheels.sui',
    ])
  })

  it('shows every unit of the name a shared fragment sees', () => {
    expect(names(index.definitions('.s0', uri('def/shared.sui')))).toEqual([
      'x.sii',
      'y.sii',
    ])
  })

  it('refuses to rename when a file it touches sees two units of the name', async () => {
    expect(
      await renameConflict(index, '.s0', uri('def/x.sii'), isPointer)
    ).toBe(
      'Can\'t rename ".s0" safely: shared.sui is read with more than one unit of that name (in x.sii, y.sii). Rename them by hand.'
    )
  })

  it('keeps named units out of the check', async () => {
    expect(
      await renameConflict(index, 'truck.x', uri('def/x.sii'), isPointer)
    ).toBeUndefined()
  })
})
