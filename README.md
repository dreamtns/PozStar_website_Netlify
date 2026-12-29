# PozStar Pilot

Static site for PozStar high-precision surveying.

The Korean Pilot and case study pages live at `Ko/pozstar-pilot.html` and
`Ko/case-studies.html`. Their copy follows the supplied Korean webpage decks.
Run `npm run build:korean` after updating their English source markup. Korean
translations are maintained in `scripts/build-korean-pages.cjs`.
`npm run build:case-studies` rebuilds both languages of the installation gallery.

## Deploy

From the project root, with the [Netlify CLI](https://docs.netlify.com/cli/get-started/) installed and the site linked:

```bash
netlify deploy --prod --dir=.
```

`--dir=.` publishes the current directory. `--prod` deploys it to the production site.
