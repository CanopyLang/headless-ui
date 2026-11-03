# Changelog

## 2.0.0

### Breaking: `Ui.Toast` absorbs `canopy/toast`

`canopy/toast` has been merged into `Ui.Toast` and archived. `Ui.Toast` now has
timers with hover/focus pause, `Entering`/`Active`/`Exiting` transition states
(`data-state`), action buttons (`ActionTriggered`), `updateToast`, an overflow
queue (`maxQueue`), separate polite and assertive live regions, and no
auto-dismiss for `Error` toasts without an explicit duration (WCAG 2.2.1).
The package now depends on `canopy/time`.

Migration from the old `Ui.Toast`:

| Before | After |
|---|---|
| `init { position = p, maxVisible = n }` | `init (defaults \|> withPosition p \|> withMaxVisible n)` |
| `{ severity, message, dismissible }` | add `duration = Nothing, actionLabel = Nothing` (or use `addSimple severity message`) |
| `DismissToast id` | `DismissClicked id` (still yields `Just (Dismissed id)`) |
| `dismiss` removed immediately | `dismiss` starts the exit transition; the toast is removed after `exitDurationMs` on the next `Tick`. Use `clear` for instant removal. |
| no subscription | wire `subscriptions toMsg state`, or toasts never auto-dismiss |
| `simpleRenderToast (\entry attrs -> ...)` | `simpleRenderToast (\entry parts -> ...)` with `parts.attributes`, `parts.action extraAttrs`, `parts.dismiss extraAttrs children` |
| per-toast `role="alert"` | removed: the live regions announce; toasts are `li` with `data-severity`/`data-state` |

New: `simpleRenderRegion`, `entries`, `isVisible`, `visibleCount`,
`queuedCount`, `toastIdToString`, `positionToString`, `severityToString`,
`transitionToString`, `FocusIn`/`FocusOut`.

Migration from `canopy/toast`:

| canopy/toast | canopy/headless-ui |
|---|---|
| `import Toast` / `import Toast.Config as Config` | `import Ui.Toast as Toast` (config builders live in `Ui.Toast`) |
| `Config.defaults`, `Config.withX` | `Toast.defaults`, `Toast.withX` |
| `Toast.subscriptions state toMsg` | `Toast.subscriptions toMsg state` |
| `Toast.viewCustom toMsg render state` | `Toast.simple [ Toast.simpleOnMsg toMsg, Toast.simpleRenderToast render ] state` |
| `ToastId(..)` | opaque `ToastId`; use `toastIdToString` for keys |
| `DismissClicked` gave no `OutMsg` | gives `Just (Dismissed id)` |

`canopy/time` was added to the dependencies; dependents' `canopy/headless-ui`
ranges were widened to `1.0.0 <= v < 3.0.0` (none use `Ui.Toast`).

### Added

- `Ui.Dialog.simpleRenderPanel`, `simpleRenderOverlay`, `simpleRenderTitle`,
  `simpleRenderDescription` and `simpleRenderCloseButton`: render hooks for
  the `simple` dialog, so a theme can style every part without rebuilding
  the focus trap and ARIA wiring. The panel hook receives the dialog
  attributes (`role="dialog"`, `aria-modal`, labelling ids) and the title,
  description, content and close button.
- `Ui.ToggleGroup.initWithPressed` is now exposed (it was defined but not
  exported), so a group can start with items pressed.

### Fixes

- `Ui.Slider.update` ignores every message when `Config.disabled` is set.
  The thumb already announced `aria-disabled="true"` but arrow keys,
  Page Up/Down and Home/End still changed the value.

- `Ui.Menubar` now exposes `SubItem`. It appears in the public
  `simpleRenderMenuItem` and `ViewConfig` signatures but was not exported,
  so no renderer could be annotated against it.
