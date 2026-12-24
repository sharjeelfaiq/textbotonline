# Contributing

Thanks for helping. Bug reports, translations, documentation and code are all welcome.

Everyone taking part follows the [Code of Conduct](CODE_OF_CONDUCT.md). Report security problems privately, as [SECURITY.md](SECURITY.md) describes, not in a public issue.

## Pick something to work on

- Issues labeled [`good first issue`](https://github.com/sharjeelfaiq/textbotonline/issues?q=is%3Aissue+is%3Aopen+label%3A%22good+first+issue%22) are small and name the files to look at.
- Issues labeled [`help wanted`](https://github.com/sharjeelfaiq/textbotonline/issues?q=is%3Aissue+is%3Aopen+label%3A%22help+wanted%22) are larger.

To claim an issue, comment on it and wait until a maintainer assigns it to you. Skip issues that are already assigned. For a new tool, or a larger change that has no issue, open a feature request first and agree on the approach.

## Set up

You need Node.js 22 (`.nvmrc` holds the version CI uses), npm and Git. No account, key or `.env` file is needed.

Fork the repository on GitHub, then:

```bash
git clone https://github.com/YOUR-USERNAME/textbotonline.git
cd textbotonline
git checkout -b short-name-for-your-change
npm ci
npm run dev
```

Open <http://localhost:3000>. It redirects to `/en/tools`.

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the site and reloads it when you save |
| `npm run typecheck` | Checks the types. CI runs this on every pull request |
| `npm run build` | Makes the production build. It downloads the Inter font from Google, so it needs internet access |

## Where things are

| Path | Contents |
| --- | --- |
| `app/[locale]/` | One folder for each page, for example `uppercase/page.tsx` |
| `components/tools/` | The home page, and the two page layouts: change text (`ToolTransformClient`) and generate text (`ToolGenerateClient`) |
| `components/AppHeader.tsx` | Menus, theme switch and language list |
| `src/features/tools/definitions/` | What each tool does. A page finds its tool by `id` |
| `src/utils/` | Small text helpers and the quotes |
| `messages/` | Text of the site in English, Spanish, French and German |
| `src/i18n/`, `middleware.ts` | Languages, and the redirect to `/en`, `/es`, `/fr` or `/de` |

## Good to know

- **The production build fails at the moment**, so CI checks only the types. The dev server works.
- **The [live site](https://textbotonline.vercel.app/) runs an earlier version.** Check a bug on the dev server before you fix it.
- **Some files are left over from earlier versions of the site**, such as `index.html`, `vite.config.js` and most of `src/components/`. Check that a page imports a file before you change it.

## Add or fix a tool

1. Find or add the tool in `src/features/tools/definitions/`. Give a new one a unique `id`.
2. Give it a page in `app/[locale]/`, and pass exactly that `id` to the page layout.
3. Add the page to the menu in `components/AppHeader.tsx` and to `app/sitemap.xml/route.ts`.
4. Try empty text, several lines, emoji, accented letters and text that is not in Latin script, such as Urdu.

## Open the pull request

Push your branch to your fork and open a pull request against `master`. Keep it to one fix or feature, fill in the template and link the issue. CI must pass. On your first pull request it may wait until the maintainer approves the run.

A maintainer reviews and merges. By opening a pull request you agree that your work is published under this project's [MIT License](LICENSE).
