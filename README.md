# omm-ui

Angular UI components and styles shared across the LOX apps (`dox`,
`b24-energy`, `private-assets`). Built with `ng-packagr`; **never published to a
registry** — other projects install it straight from git.

**Building UI with omm-ui?** Read [`AGENTS.md`](AGENTS.md) (shipped in the package as
`node_modules/omm-ui/AGENTS.md`). It holds the design rules every consuming app
follows. Point your app's `CLAUDE.md` / `AGENTS.md` at it.

## Install

```bash
npm i omm-ui@github:andelz/omm-ui-dist#v0.0.1
```

`andelz/omm-ui-dist` holds nothing but the built package: every release is one
commit plus an immutable `vX.Y.Z` tag, cut by
[`scripts/release-lib.js`](https://github.com/andelz/dox/blob/master/scripts/release-lib.js)
in the source repo. Always pin the tag — a branch reference re-resolves on every
`npm install` and will silently move consumers onto a new version.

Peer dependencies are not installed for you:

```bash
npm i @angular/cdk@^21 @angular/aria@^21 @ngx-translate/core lucide-angular
```

The library targets **Angular 21 and 22** (`@angular/cdk` / `@angular/aria` must
stay on 21 — aria 22 renamed exports omm-ui uses) and `@ngx-translate/core` 17. There is no
`@ngx-translate` fallback: components use `TranslatePipe` in their templates and
`ConfirmService` injects `TranslateService`, so the provider must exist in the
consuming app.

### Alternatives to the git install

- **Tarball** — `npm run pack:omm-ui` in the dox repo writes
  `dist/omm-ui-<version>.tgz`; install it with `npm i ../path/to/omm-ui-<version>.tgz`.
  Useful for a one-off hand-off or an air-gapped build.
- **GitHub Packages** — if you would rather have a real registry, the same build
  output can be published to `npm.pkg.github.com` under a scoped name
  (`@andelz/omm-ui`). That buys proper semver ranges and deduping, at the cost of
  a `NODE_AUTH_TOKEN` in every consumer and CI job.
- **Local development** — point a consumer at a working copy with
  `"omm-ui": "file:../dox/dist/omm-ui"` and re-run `ng build omm-ui` after each
  change. Prefer this over `npm link`, which needs `preserveSymlinks` in the
  consumer's Angular build.

## Styles

The SCSS layer ships inside the package under `omm-ui/styles/`. Add
`node_modules` to the Sass load path in the consumer's `angular.json`:

```jsonc
"stylePreprocessorOptions": { "includePaths": ["node_modules"] }
```

then, in the app's global stylesheet:

```scss
@use 'omm-ui/styles/omm-ui';
```

`omm-ui.scss` pulls in the design tokens, typography, form, dialog,
tooltip, pane, scrollbar, aria and responsive partials. Individual partials can
be used on their own — `@use 'omm-ui/styles/tokens'` — when an app only needs the
custom properties.

`ThemeService` stores a pinned light or dark theme under `localStorage['omm.theme']`
and sets `data-theme` on `<html>` once the app boots. To avoid a flash of the
other theme before that, apply it in the app's `index.html`, right after
`<meta name="theme-color">`:

```html
<script>
  try {
    var t = localStorage.getItem('omm.theme');
    if (t === 'light' || t === 'dark') document.documentElement.setAttribute('data-theme', t);
    else t = matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
    document.querySelector('meta[name="theme-color"]').content = t === 'light' ? '#ffffff' : '#121212';
  } catch (e) {}
</script>
```

An app whose Content-Security-Policy forbids inline scripts puts the same code in
a file of its own and loads it with a plain `<script src="…">` in `<head>` — it
still runs before the first paint. `dox` does this (`public/theme-init.js`).

The UI font is set via `--omm-font-family` (default `"Google Sans Code", monospace`;
the font itself is not bundled). Override it on `:root` in the consuming app.

## Translations

Component strings are extracted from the library source as well as the app's.
Point `ngx-translate-extract` at both, the way the dox scripts do:

```bash
ngx-translate-extract --input ./src ./node_modules/omm-ui --output ./src/assets/i18n/{en,de}.json --clean --format json
```

All library keys use the `omm.ui.` prefix. `ConfirmService`'s default button labels
moved from `dox.app.confirm.button.{confirm,reject}` to
`omm.ui.confirm.button.{confirm,reject}`. Re-run the extraction and copy the
existing texts over. Since 0.4.0 `<omm-toaster>` labels its close button with
`omm.ui.toaster.dismiss` unless you pass `[dismissLabel]`. It also needs
`omm.ui.toaster.region` (the stack's region name, e.g. "Notifications") and
`omm.ui.toaster.actions-available` (appended when a toast with actions is announced).

### Locale

`omm-datepicker`, `omm-calendar`, `omm-currency-input` and the `ommCurrencyInput`
directive format and parse with one UI locale (`UiLocale`, `resolveUiLocale`),
picked in this order:

1. the component's `[locale]` input,
2. ngx-translate's current language (`getCurrentLang()`); a bare `de` takes the
   browser's region when it speaks the same language (`de-AT`),
3. Angular's `LOCALE_ID`, unless it is the untouched default `en-US`,
4. `navigator.language`, else `en-US`.

They re-format when ngx-translate's `onLangChange` fires. Dates show a 4-digit
year and parse in the locale's day/month/year order or as ISO `yyyy-mm-dd` (a
local date). Amounts accept either decimal separator (`12.50` and `12,50` are
12.5 in German; `1.234` is 1234) and round to the currency's fraction digits;
`parseAmount()` is exported for other inputs.

### Upgrading to 0.4.0

- `confirmWithOption({ danger: true })` now requires `confirmLabel`, so the
  button names the action. Prefer the new `confirmDestructive(message, label)`
  for deletes and removals.
- `omm-select` closes on outside clicks by itself. Remove any app-level
  light-dismiss workaround.
- New: monochrome chart tokens and classes (`_chart.scss`, included in
  `omm-ui.scss`), breakpoint mixins (`_breakpoints.scss`), the `hero` icon
  size and styled `<input type="range">`.

## Working on the library

Inside the dox workspace `omm-ui` resolves to its source, not the built package
(`tsconfig.json` maps `omm-ui` → `projects/omm-ui/src/public-api.ts`, and
`stylePreprocessorOptions.includePaths` points at `projects/omm-ui`), so changes
are picked up by `ng serve` without a rebuild.

```bash
npm run start:playground   # component playground
npm run test:omm-ui        # unit tests
npm run build:omm-ui       # ng-packagr build → dist/omm-ui
npm run release:omm-ui -- patch   # build, version, tag and push to the dist repo
```

See [Sharing omm-ui](https://github.com/andelz/dox#sharing-omm-ui) for the
release flow.
