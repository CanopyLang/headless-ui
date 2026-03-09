# canopy/headless-ui

Accessible headless UI components for Canopy applications. Provides behavior, state management, keyboard navigation, and WAI-ARIA attributes without imposing visual design.

## Components

| Module | Description |
|--------|-------------|
| `Ui.Tabs` | Tab panels with keyboard navigation and ARIA tablist/tab/tabpanel roles |
| `Ui.Accordion` | Expandable sections with single/multiple collapse modes |
| `Ui.Dialog` | Modal and non-modal dialogs with overlay click and Escape dismissal |
| `Ui.Select` | Single-select dropdown with typeahead, arrow key navigation |
| `Ui.Popover` | Click-triggered floating content with placement options |
| `Ui.Tooltip` | Hover/focus-triggered tooltip with ARIA describedby |
| `Ui.Toast` | Notification queue with severity levels and auto-positioning |
| `Ui.Menu` | Dropdown action menu with menuitem roles and keyboard navigation |

## Architecture

Every component follows a consistent TEA pattern:

```canopy
type State          -- opaque internal state
type Msg            -- internal messages
type OutMsg         -- meaningful events for the parent

init : Config -> State
update : Msg -> State -> ( State, Maybe OutMsg )
view : Config -> ViewConfig msg -> State -> Html.Html msg
```

The parent provides rendering via a `ViewConfig` record -- functions that produce HTML with ARIA attributes already applied. This gives full control over styling while guaranteeing accessibility.

## Quick Start

```canopy
import Ui.Tabs as Tabs

type Msg
    = TabsMsg Tabs.Msg
    | TabChanged String

tabsConfig : Tabs.Config
tabsConfig =
    { id = "my-tabs"
    , tabs =
        [ { id = "home", label = "Home", disabled = False }
        , { id = "settings", label = "Settings", disabled = False }
        ]
    , activeTab = "home"
    , orientation = Tabs.Horizontal
    , activationMode = Tabs.Automatic
    }

update : Msg -> Model -> ( Model, Cmd Msg )
update msg model =
    case msg of
        TabsMsg tabsMsg ->
            let
                ( newState, outMsg ) =
                    Tabs.update tabsMsg model.tabsState
            in
            ( { model | tabsState = newState }
            , Cmd.none
            )

        TabChanged tabId ->
            -- handle tab change
            ( model, Cmd.none )
```

## ARIA Compliance

All components implement WAI-ARIA authoring practices:

- **Dialog**: `role="dialog"`, `aria-modal`, `aria-labelledby`, focus management
- **Tabs**: `role="tablist/tab/tabpanel"`, `aria-selected`, `aria-controls`
- **Accordion**: `aria-expanded`, `aria-controls`, `role="region"`
- **Select**: `role="listbox/option"`, `aria-activedescendant`, `aria-selected`
- **Menu**: `role="menu/menuitem"`, `aria-haspopup`, `aria-expanded`
- **Popover**: `role="dialog"`, `aria-haspopup="dialog"`, `aria-controls`
- **Tooltip**: `role="tooltip"`, `aria-describedby`
- **Toast**: `role="status"`, `aria-live="polite"`

## Keyboard Navigation

| Component | Keys |
|-----------|------|
| Tabs | Arrow keys (cycle), Home/End (jump), Enter/Space (activate) |
| Accordion | Arrow Up/Down (navigate), Home/End (jump), Enter/Space (toggle) |
| Dialog | Escape (close), Tab (cycle within) |
| Select | Arrow Up/Down (navigate), Enter (select), Escape (close), Typeahead |
| Menu | Arrow Up/Down (navigate), Home/End (jump), Escape (close) |
| Popover | Enter/Space (toggle), Escape (close) |
| Tooltip | Escape (hide) |

## Dependencies

- `canopy/core` 1.0.0
- `canopy/html` 1.0.0
- `canopy/json` 1.0.0
- `canopy/virtual-dom` 1.0.0
- `canopy/browser` 1.0.0

## License

BSD-3-Clause
