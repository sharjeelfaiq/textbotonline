# Security policy

## Reporting a problem

Please report security problems privately, not in a public issue. Use **[Report a vulnerability](https://github.com/sharjeelfaiq/textbotonline/security/advisories/new)** on the repository's Security tab. If that button is not available, contact the maintainer, [@sharjeelfaiq](https://github.com/sharjeelfaiq), using the contact details on their GitHub profile.

Include:

- what an attacker could do, and what they would need first
- the steps, or the input text, that show it
- the browser and the commit you tested

No response or fix time is guaranteed.

## What is supported

The latest commit on `master`. Older commits do not get separate fixes.

## Where a problem would matter most

- **Text leaving the browser.** The tools run in the browser and the code sends the text nowhere. The home page keeps its text in `sessionStorage` for that tab, and the theme is kept in `localStorage`.
- **Script running from someone's text.** Input is untrusted. Show it only as text or in a form field, never as HTML.
- **Dependencies.** Report a vulnerable package here only if you can show that it affects this site. Otherwise a normal issue or pull request is fine.
