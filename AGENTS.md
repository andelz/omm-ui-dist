# omm-ui — rules for building UI

Read this before you build or change a screen in an app that uses omm-ui. These
rules keep every app that uses omm-ui looking and behaving the same. The README covers
installation; this file covers how to use the library.

If a rule here conflicts with something an app wants, raise it with the user
instead of working around the library.

## 1. Layout

- **One decision per screen, one primary action.** A screen asks the user one
  thing. If it needs a second decision, that goes on its own step, in a sheet or
  in a dialog.
- **Use the available space well.** A layout makes the most of the screen it
  is on: a phone gets one column, a wide window may show a list next to its
  details or a side pane next to the content, instead of stretching one column
  or leaving the space empty. Switch layouts with the breakpoint mixins
  (`@use 'omm-ui/styles/breakpoints' as bp;`
  `@include bp.below(tablet-portrait) { … }`) or
  `EnvironmentService.breakpoint`. Never hard-code widths in `@media`.
- **Details sit behind a tap where space is short.** On a narrow screen,
  secondary information and settings open in `omm-bottom-sheet` or a
  `<dialog>`; where there is room they may sit beside the content instead.
- **Undo is better than more controls.** For actions that destroy nothing
  (move, archive, reorder, mark), act right away and offer a toast with an undo
  action. Don't add a mode switch or settings toggle instead.
- **Destructive actions are always confirmed.** Deleting, removing,
  unsubscribing or overwriting anything goes through
  `ConfirmService.confirmDestructive(msg, label)`, even when an undo would be
  possible. `label` is the translated action ("Delete", "Remove"), never
  "OK" or "Confirm". With a checkbox, use `confirmWithOption(msg, { danger:
  true, confirmLabel, optionLabel })`; its type requires `confirmLabel`
  whenever `danger` is set. `confirm()` is only for questions that destroy
  nothing.
- Don't add: shortcut legends, dense toolbars, decorative dashboards or
  features that only work on one device.
- **Exceptions per app.** This section is the default for every app. An app's
  own `CLAUDE.md` may allow specific exceptions, such as a table or chart on an
  overview screen. Without such a written exception, the rules above apply.

## 2. Use the library before writing your own

| Need | Use |
| --- | --- |
| Page actions, the main action (FAB) | `injectActionBar([...])` + one `<omm-action-bar>` in the shell |
| Yes/no question | `ConfirmService.confirm()`; destructive: `confirmDestructive()` — never `window.confirm()` |
| Feedback after an action, undo | `ToastService.toast()` + one `<omm-toaster />` in the root template (without it no toast shows) |
| Secondary content, pickers | `omm-bottom-sheet` |
| Dropdown | `omm-select` (not a styled `<select>`); without a visible label give it `[ariaLabel]` |
| Slider, seek bar, volume | native `<input type="range">` (styled globally); never a `div role="slider"` |
| Date | `omm-datepicker` |
| Money | `omm-currency-input` / `ommCurrencyInput` |
| Tags | `omm-tags-input` |
| Checkbox, segmented choice | `omm-checkbox`, `omm-button-toggle` |
| Lists, selectable rows | `omm-list`, `omm-list-item`, `dragSelect` |
| Tree | `omm-collection-tree` |
| File upload | `omm-file-drop` |
| PIN / passphrase | `omm-pin-pad`, `omm-new-passphrase`, `omm-reveal-toggle`, `ratePassphrase()` |
| Theme switch | `ThemeService`, `omm-theme-toggle` |
| Tooltip | `ommTooltip` (not the `title` attribute) |
| Auto-growing text field | `GrowingTextarea` |
| Charts | `_chart.scss` tokens and classes (see §3a); no chart colours of your own |
| Tabs inside a page | `@angular/aria` tabs (`ngTabs`, styled in `_aria.scss`) |
| Viewport, touch, on-screen keyboard | `EnvironmentService` signals |

Plain `<button>`, `<input>`, `<textarea>` and `<dialog>` are already styled by
the global stylesheet. Use them as they are; don't wrap them in your own button
or input components.

**Action bar rules.** The action bar is optional. A screen may place its
actions inline instead, as long as it still has only one primary action. When
you use the bar, each action gets a stable `id` (the same action has the same
id on every page), and each screen has at most one `primary` action. Only the
primary action can use `showLabel`, and only when the main step needs a name
(Unlock, Done). Every `label` is translated.

**Buttons.** Use `.primary` for the single main action, plain buttons for the
others, `.tertiary` for cancel and low-weight actions, and `.icon` for
icon-only buttons (always give them a translated `[attr.aria-label]`; an
`ommTooltip` is a visual extra and does not name the button).
`.outline` is for a secondary action that needs an edge but no fill, such as
buttons over images, scans or tinted surfaces.

## 3. Styling: tokens only

- **Colours** come from `--omm-*` tokens (`_tokens.scss`). Never write hex,
  `rgb()` or named colours in an app. Every token uses `light-dark()`, so
  using tokens is how both themes keep working.
  - Text: `--omm-text`, `--omm-text-muted`
  - Surfaces: `--omm-surface`, `--omm-pane-surface` (`.omm-pane`),
    `--omm-surface-inverted`
  - States: `--omm-{color,surface,on-surface}-{success,warning,error,info}`
  - Lines: `--omm-outline`, `--omm-outline-muted`, `--omm-divider`
  - Hover and selection: `--omm-active-background`,
    `--omm-selected-background`, `--omm-overlay{-weak,,-strong}`
  - Accent: `--omm-accent` is for selection, focus and small highlights. It is
    not a fill for buttons or large areas; primary buttons use the inverted
    surface.
- **Washes and alpha.** Derive them with `color-mix(in srgb, var(--token) N%,
  transparent)`. Don't use `rgb(from var(--token) …)`: it breaks on
  `light-dark()` tokens and renders transparent.
- **Spacing**: `--omm-spacing-{xs,s,,l,xl}`. **Corners**:
  `--omm-corner-{xs,s,,l,xl}`, and a nested box's corner is the outer corner
  minus the padding. **Type**: `h1`–`h4`, `--omm-font-size{-xl,-l,,-muted,-tiny}`,
  the weights `--omm-font-weight-{medium,strong}`, and `--omm-font-mono` for
  data (file names, sizes, dates, keys). Don't use raw `px`/`rem`/`em` or
  `bold` for these, and don't build an app-level type or spacing scale next to
  the tokens. The font sizes are rem-based, so they don't compound when
  nested. `--omm-font-monospace` is a full `font` shorthand for data blocks;
  the UI font itself stays `--omm-font-family`.
- **Muted text** uses `--omm-text-muted`, not `opacity`. Opacity drops the
  contrast below the minimum.
- **Error text** on the page surface uses `--omm-color-error`.
  `--omm-on-surface-error` is only for text on `--omm-surface-error`.
- **Icons**: lucide only, no text glyphs as icons. Never set `[size]`. Use the
  default or `data-size="xs|sm|lg|xl"`, which switches to touch sizes on its
  own, or `data-size="hero"` (64 px) for illustrative icons on login and empty
  screens.
- **Touch**: icon-only buttons get `--omm-touch-target` (44 px on touch
  devices) automatically. Use `.compact` only inside small things such as chip
  remove buttons. Don't add your own minimum sizes for buttons.
- **Don't restyle library elements.** `button`, `input`, `dialog`, `.sr-only`
  and the focus ring come from omm-ui. Use a variant (`.primary`, `.tertiary`,
  `.outline`, `.icon`) instead of resetting border and background, and don't
  redefine library classes. If no variant fits, raise it with the user.
- **Overlays** that leave the app root (`position: fixed`, the top layer) pad
  themselves with `--omm-safe-area-*`.
- **Branding.** An app may override only `--omm-font-family`, `--omm-font-mono`,
  `--omm-accent` and `--omm-on-accent` on `:root`. Use `light-dark()` for both
  accent values, and check that `--omm-on-accent` still has enough contrast on
  the accent. An app doesn't redefine any other `--omm-*` token and doesn't add
  new tokens under the `--omm-` prefix. App-specific tokens use the app's own
  prefix and are built from `--omm-*` tokens.
- **Component hooks.** These are meant to be set by apps, on the component or
  a container, to fit a component into a layout:
  `--omm-action-bar-{height,offset,gap,fab-size,item-size,group-padding}`,
  `--omm-toaster-{offset,width,corner}`,
  `--omm-list-highlight-{corner,inset,inset-block,inset-inline}` and
  `--omm-scrollbar-{outer-size,inner-size,thumb-color,thumb-color-hover,track-color}`.
  Values come from tokens (spacing, corners, colours), not raw numbers, except
  sizes the layout itself defines.

## 3a. Charts: monochrome

Charts follow the same calm rules: a chart is only on a screen when the app's
`CLAUDE.md` allows it (see §1). Where one is allowed, it looks like this.
Tokens and helper classes are in `_chart.scss`; the playground's Charts page
shows every pattern.

- **No hues for series.** Series are steps of the text colour:
  `--omm-chart-1` … `--omm-chart-3`, strongest first, and `--omm-chart-4` for
  empty cells and tracks. Use no more than three series plus the highlight.
  With more categories, group the rest into "Other" or show a list with values
  instead of a chart.
- **One solid highlight.** The value the screen is about (current period,
  selected or hovered bar, the biggest share) is `--omm-chart-ink`. Everything
  else is a step back.
- **Comparisons are hatched or dashed.** Previous period, forecast and budget
  use `data-tone="hatch"` (`--omm-chart-hatch`), and reference lines (average,
  target) use `.omm-chart-rule`.
- **Colour only for change.** `--omm-chart-up` / `--omm-chart-down` colour
  the small delta under a figure (`.omm-chart-delta[data-trend]`), never a
  series. The accent is not used in charts.
- **Shapes.**
  - Bars: `.omm-chart-bars` holds `.omm-chart-mark`s; set `--value` (0 to 1)
    and `data-tone` on each mark.
  - Distributions (per hour, per day): `.omm-chart-cells` with `--columns`
    and a `data-level` from 0 to 4 on each cell.
  - Lines: a 1.5 px `--omm-chart-ink` stroke with
    `vector-effect: non-scaling-stroke`, over `.omm-chart-hairlines` clipped
    to the area. Never a solid area fill.
  - Shares of a whole: one stacked bar plus a legend, not a donut or pie.
- **Text.** Put a figure on top (`.omm-chart-figure`, with
  `.omm-chart-delta` under it) and keep labels small
  (`.omm-chart-label`, `.omm-chart-legend` with `.omm-chart-swatch`). Don't
  add axis boxes or gridlines; when a scale is needed, use
  `--omm-chart-grid` hairlines.
- **SVG charts** (from a library such as Unovis) set `fill` and `stroke` from
  the same tokens. For hatching in SVG, define a pattern once:
  `<pattern id="omm-hatch" width="5" height="5" patternUnits="userSpaceOnUse"
  patternTransform="rotate(45)"><rect width="1.5" height="5"
  style="fill: var(--omm-chart-1)"/></pattern>`, and use `fill="url(#omm-hatch)"`.
  If a library can only take plain colour values, read the resolved token with
  `getComputedStyle` at runtime. Never hard-code a hex fallback.
- **Accessible.** A chart is `role="img"` with an `aria-label` that states
  what it shows ("Spend by quarter, Q4 highest"), or it comes with the numbers
  as a visually hidden table. Tone and hatching keep series apart without
  relying on colour.
- **Exception: user-chosen colours.** Colours that users pick for their own
  data (category colours, for example) are data, not styling, and may stay.

## 4. Motion

- Animate with CSS only: transitions, `@starting-style`, `transition-behavior:
  allow-discrete`, Angular `animate.enter` / `animate.leave`. Don't write
  `requestAnimationFrame` loops or use animation libraries for UI motion.
- Timing comes from the spring tokens in `_motion.scss`: `--omm-spring-move`
  for things that travel, `--omm-spring-settle` for fades and scales, and a
  named `--omm-spring-<k>-<c>` when a component needs its own feel. New springs
  go into `_motion.scss` (generated by `scripts/spring-curves.mjs`). Never
  paste a `linear()` curve into a component.
- Animate `transform`, `opacity` and `clip-path`, not `width`, `height` or
  `top`.
- DOM state changes right away: a dialog closes and focus returns at once, and
  only the visual exit animates.
- Reduced motion is handled by the tokens. Don't add your own stagger or delay
  without a `prefers-reduced-motion` fallback.
- Keep overshoot small (roughly ≤ 5 %). Raise bigger bounces with the user.

## 5. Text and translation

- Every visible string goes through ngx-translate (`| translate` or
  `marker()`), including `aria-label`, tooltips, toasts and confirm texts.
  Every string has an English and a German translation.
- Library keys use the `omm.ui.` prefix. App keys use the app's own prefix.
- **Tone: friendly and personal.** Write the way a helpful person talks, not
  the way a system message reads. Buttons are still short verbs (Unlock,
  Delete, Share). Empty states and first-run screens may have a little
  personality. Error messages say what happened and what to do next, without
  blaming the user and without technical jargon. Don't write error codes,
  stack traces or crypto terms in the UI. German uses "du".

## 5a. Errors and feedback

- **Validation errors** appear inline at the field, in `--omm-color-error`,
  and the field gets `aria-invalid` and `aria-describedby` pointing at the
  message.
- **Failures of async or background actions** (save, delete, sync, backup,
  import, download) appear as `ToastService.toast(msg, 'error')`, with a retry
  action when retrying makes sense. Every awaited write has a `catch` that
  tells the user. A `catch` that only resets a busy flag or logs is a bug.
- **Show translated messages, not exceptions.** Map errors to a translated
  key. Never put `e.message`, `String(e)` or an `Error` object into a toast or
  template.
- Success feedback uses a toast only when the result isn't already visible on
  screen.
- Never use `alert()`, `window.confirm()` or `console` as user feedback.

## 6. Accessibility

- Every control has an accessible name. For an input without a visible label,
  use a `<label class="sr-only">`; a placeholder is not a label. An icon-only
  button gets `[attr.aria-label]` (translated); `title` doesn't count.
- Clickable rows are `<button>`s or `omm-list-item`s, not `<div tabindex>`
  with a click handler.
- Use native elements (`<button>`, `<dialog>`, `popover`) and `@angular/aria`
  before writing ARIA by hand.
- Keep the focus outline (`:focus-visible`), and don't put `outline: none`
  without a replacement.
- Check every screen in light and dark mode and with a 200 % root font size.

## 7. Changing omm-ui itself

- **Missing component?** Build it in the app first, using omm-ui tokens and
  these rules. Then ask the user whether it should move into omm-ui. A component
  moves into omm-ui once a second app needs it. Don't release omm-ui changes
  from a consuming app's session.
- Components use standalone, `OnPush`, signal `input()`/`output()`, and the
  `omm-` selector. Strings use `omm.ui.*` keys. Styles use tokens only.
- Every new export goes into `src/public-api.ts`, gets a demo in
  `omm-ui-playground`, and gets a spec.
