import { POINTER_TYPES } from '../completion/pointer'
import type { SiiDocument, SiiIssue } from '../interfaces/structure'
import type { SchemaLookup } from './schemaRules'

const NAMELESS = /^\.[A-Za-z0-9_.]+$/

/**
 * A pointer to a nameless unit (`.wheel_3`) that isn't there. A nameless
 * unit exists only in its own file (wiki: unique within a file), so the
 * name can't come from the game or another mod: it's a typo, or a unit
 * that was renamed or deleted. "Its own file" is the file as the game
 * reads it, with every @include pasted in, so the unit may be in a .sui
 * it includes, or a .sui fragment may point to a unit of the file that
 * includes it: `nearby` holds the nameless units of those files
 * (WorkspaceIndex.namelessUnitsAround()). The caller passes nothing when
 * one of them can't be read (a game file, a "/" path outside the mod),
 * and then nothing is reported.
 *
 * Only values the schema says are pointers: `.9` is also a float
 * (`sign_editable_area.width: .9`). A warning: that the game resolves
 * them only there is inferred from its files (every one of ATS 1.61's
 * nameless pointers is found so), and what it does with a missing one
 * isn't known.
 */
export function validateLocalPointers(
  document: SiiDocument,
  schemaFor: SchemaLookup,
  nearby: ReadonlySet<string>
): SiiIssue[] {
  const own = new Set(document.units.map((unit) => unquote(unit.unitName)))
  const issues: SiiIssue[] = []
  for (const unit of document.units) {
    const schema = schemaFor(unit.className)
    if (!schema?.key || typeof schema.key !== 'object') continue

    for (const attribute of unit.attributes) {
      if (attribute.kind !== 'attribute') continue
      const def = Object.hasOwn(schema.key, attribute.key)
        ? schema.key[attribute.key]
        : undefined
      if (!def || !POINTER_TYPES.has(def.type)) continue
      // `items: 5` on an array is its count; the elements are `items[n]`.
      if (def.isArray && !attribute.isArray) continue

      const range = innerRange(document.text, attribute.valueRange)
      const name = document.text.slice(range.start, range.end)
      if (!NAMELESS.test(name) || own.has(name) || nearby.has(name)) continue
      issues.push({
        code: 'unknown-nameless-unit',
        message: `No unit "${name}" here: a nameless unit must be in this file or a file @included with it`,
        range,
        severity: 'warning',
      })
    }
  }
  return issues
}

function unquote(name: string): string {
  return name.length >= 2 && name.startsWith('"') && name.endsWith('"')
    ? name.slice(1, -1)
    : name
}

function innerRange(text: string, range: { start: number; end: number }) {
  return range.end - range.start >= 2 &&
    text[range.start] === '"' &&
    text[range.end - 1] === '"'
    ? { start: range.start + 1, end: range.end - 1 }
    : range
}
