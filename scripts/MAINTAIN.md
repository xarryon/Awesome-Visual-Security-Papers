# Maintaining Awesome Visual Security Papers

Run commands from the repository root. The website lives in `docs/` and the generators in `scripts/`.

## Add a paper

1. Add one entry to the array in `data.js`. Keep its `id` stable and unique so saved papers still work. Use a numeric `year`, one `venue`, and an English `title`, `authors` string and `tags` array. Keep the spelling and accents of author names. Use `d` for AI-generated content detection, `p` for privacy protection or `w` for visual watermarking in the `topic` field.
2. Use HTTPS links. The title points to `url`. Keep the conference listing or other evidence in `source` for verification and CSV export. Add `pdf` and `code` only where available. Use `note` for optional publication details.
3. Run `node scripts/build-readme.mjs YYYY-MM-DD` with the date the records were reviewed. This replaces the README, so edit its introduction, contact address and navigation in the template first. The script keeps two levels of collapsed panels and sorts the conference index alphabetically.
4. Update the review dates in `index.html` and `app.js`. When adding a new conference, check its order and aliases in the search interface. Remove the ACM MM 2027 preview when its papers are included.
5. Open `index.html` to test a search and check the links for the new paper. Check the table and both levels of panels in the README preview.

Use Node.js 22 or later. No package installation is needed.

## Contact and artwork

The contact address appears in `scripts/build-readme.mjs` and `index.html`. Change both together. Keep the banner in `docs/visual-security.png`. The search interface uses a separate canvas illustration.

## Star history

The README and search page both use `star-history.svg`. The chart groups the current stars by the date each was added, in UTC. GitHub does not include former stargazers in this list. When a star is removed, the chart reflects that on the next refresh.

The [Update star history workflow](../.github/workflows/stars.yml) refreshes the chart when someone stars the repository or pushes to main. To refresh it manually, open **Actions → Update star history → Run workflow** on main. The job uses GitHub’s temporary token and commits only the SVG when it changes. It needs permission to write repository contents. The generator stores no usernames or tokens.

For a local refresh, run `node scripts/star-history.mjs` with a suitable `GITHUB_TOKEN` in the environment for a private repository. An API error leaves the existing chart intact. When forking the collection, update the repository links, the creation date, and the fallback repository in the generator.

## Site files

In `docs/`, keep `index.html`, `styles.css`, `data.js`, `app.js` and `star-history.svg` together. To deploy the site where GitHub Pages is available, select the `main` branch and `/docs` directory in **Settings → Pages**. Review the publishing visibility before enabling it. The repository README works independently of Pages.
