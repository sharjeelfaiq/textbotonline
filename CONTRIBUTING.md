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
| `npm run build` | Makes the production build. CI runs this too. It downloads the Inter font from Google, so it needs internet access |

## Where things are

| Path | Contents |
| --- | --- |
| `app/[locale]/` | The pages. `tools/[id]/page.tsx` opens any tool, and 11 tools have a page of their own, for example `uppercase/page.tsx` |
| `components/tools/` | The home page with the list of all tools (`ToolList`), and the two page layouts: change text (`ToolTransformClient`) and generate text (`ToolGenerateClient`) |
| `components/AppHeader.tsx` | Menus, theme switch and language list |
| `src/features/tools/definitions/` | What each tool does. A page finds its tool by `id`. The list of tools and the sitemap are made from these files |
| `src/utils/` | Small text helpers and the quotes |
| `messages/` | Text of the site in English, Spanish, French and German |
| `src/i18n/`, `middleware.ts` | Languages, and the redirect to `/en`, `/es`, `/fr` or `/de` |

## Good to know

- **A merge to `master` updates the [live site](https://textbotonline.vercel.app/).** Check a bug on the dev server before you fix it.
- **`useSearchParams()` needs a `<Suspense>` boundary**, or the production build fails. The dev server does not show this.
- **Some files are left over from earlier versions of the site**, such as `index.html`, `vite.config.js` and most of `src/components/`. Check that a page imports a file before you change it.

## Add or fix a tool

1. Find or add the tool in `src/features/tools/definitions/`. Give a new one a unique `id`, and set `requiresInput` to `true` if it works on the visitor's text.
2. That is all it needs: its page is `/tools/<id>`, and the list of tools and the sitemap include it.
3. If the tool asks a question with `runtime.prompt()`, return `null` when the answer is `null`, so that Cancel changes nothing.
4. Try empty text, several lines, emoji, accented letters and text that is not in Latin script, such as Urdu.

## Open the pull request

Push your branch to your fork and open a pull request against `master`. Keep it to one fix or feature, fill in the template and link the issue. CI must pass. On your first pull request it may wait until the maintainer approves the run.

A maintainer reviews and merges. By opening a pull request you agree that your work is published under this project's [MIT License](LICENSE).
