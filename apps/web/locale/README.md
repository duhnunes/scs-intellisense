# Translating the docs

The user docs at [docs.duhnunes.dev/scs-intellisense](https://docs.duhnunes.dev/scs-intellisense/docs)
are written in English in [`apps/web/docs/`](../docs). Each translation lives
here, in a folder named after its language, with the same files at the same
paths:

```text
apps/web/docs/02-features/formatter.mdx            English (the original)
apps/web/locale/pt-br/docs/02-features/formatter.mdx   Brazilian Portuguese
```

You don't need to translate everything at once. A page with no translation
shows the English page, with a note saying so, so a partial translation is
already useful.

## Translate a page

1. Copy the English page to the same path under `locale/<language>/docs/`.
2. Translate `title` and `description` in the frontmatter (between the `---`
   lines). Keep `order` as it is.
3. Translate the text, headings, table cells and callout titles.
4. Mark it as up to date with the English page, from `apps/web`:

   ```bash
   pnpm rdx i18n mark locale/<language>/docs/02-features/formatter.mdx
   ```

   This adds a `sourceHash` line to the frontmatter: a fingerprint of the
   English page as it is now. Don't edit it by hand.

Keep these as they are in English:

- **Code blocks, file paths, class and attribute names.** They are what the
  game and the files use.
- **What the reader sees on screen in VS Code**: menu items, command names
  (**SCS IntelliSense: Show Output**), settings, buttons. The reader looks for
  those exact words.
- **Links**: the path stays the same (`../02-features/formatter.mdx`). Only the
  part after `#` changes, because it is made from the heading, and the heading
  is now translated: `#format-a-file` becomes `#formatar-um-arquivo` in
  Portuguese (lowercase, spaces become `-`, accents stay).

The [Brazilian Portuguese pages](./pt-br/docs) are a complete example.

## Translate the homepage

The homepage's translations live in `locale/<language>/home.json`: each
English phrase, exactly as written in
[`components/home.tsx`](../components/home.tsx) inside `t('...')`, followed by
its translation. You don't write the English side: from `apps/web`, run

```bash
pnpm rdx i18n sync
```

and it creates `home.json` for every language in `rdx.config.ts`, or adds the
phrases it is missing, each with an empty translation. Fill in the right side:

```json
{
  "Built for SCS modding.": "Feito para mods da SCS."
}
```

`$metadata` (add it by hand, see [`pt-br/home.json`](./pt-br/home.json)) holds
the page title and description shown in search results and link previews.

A phrase left empty shows in English, so a partial translation works. Keep
the English side exactly as it is: if it doesn't match the page, the
translation isn't used. `pnpm build` lists, per language, the phrases still
missing and the ones whose English changed or no longer exists. Sync never
deletes those: rewrite the old translation under the new phrase, then delete
the old entry. The code
examples and the extension's messages on the page stay in English, as the
extension shows them.

## Translate the site's interface and the sidebar

Everything around the pages, the site's own buttons and labels (**On this
page**, **Copy code**, the search box) and the sidebar's category names
(**Getting Started**, **Features**), lives in `locale/<language>/_labels.json`.
The same command creates it, or adds what it is missing, with empty values:

```json
{
  "interface": {
    "On this page": "Nesta página",
    "Version {version}": "Versão {version}"
  },
  "categories": {
    "Features": "Recursos"
  }
}
```

Keep words in braces, like `{version}`, exactly as they are: the site puts a
value there, and a translation that changes them isn't used. An empty value
shows in English. [`pt-br/_labels.json`](./pt-br/_labels.json) is a complete
example.

## Add a new language

1. Create `locale/<tag>/docs/`, where `<tag>` is the language tag in lowercase:
   `es-es`, `de`, `fr`.
2. Add the language to `locales` in [`rdx.config.ts`](../rdx.config.ts):

   ```ts
   { code: 'es-ES', label: 'Español' },
   ```

   Until it is there, the site doesn't show the language, even with the pages
   in place.
3. Run `pnpm rdx i18n sync` to create the language's `home.json` and
   `_labels.json` (see [Translate the homepage](#translate-the-homepage) and
   [Translate the site's interface](#translate-the-sites-interface-and-the-sidebar)).
   Without `_labels.json`, the site's own buttons stay in English.

## Check your work

From `apps/web` (see the [contributing guide](../../../CONTRIBUTING.md#setting-up)
to set up the repository):

```bash
pnpm build
```

It checks every page and link in every language and lists any broken one. To
read the pages as you write, run `pnpm dev`, open the address it prints and
add `/scs-intellisense/<tag>/docs` to it.

Then open a pull request. The commit message is `docs: translate ... to <language>`.

## When the English page changes

A translation doesn't update itself. When an English page changes, its
translations need the same change; a pull request that changes an English page
updates the translations it can and says which ones it couldn't.

The site notices when a page falls behind: once the English page changes, its
`sourceHash` no longer matches, so the translated page opens with an
**Outdated translation** notice linking to the English one, and `pnpm build`
lists it as a warning. After bringing the translation up to date, run
`pnpm rdx i18n mark` on it again (step 4 of [Translate a page](#translate-a-page)).
Only mark a page you actually updated: marking is what tells the site the
translation matches. The same goes
for the homepage: a pull request that adds or changes a `t('...')` phrase runs
`pnpm rdx i18n sync`, so every `home.json` lists it.
