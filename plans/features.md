# canopy/headless-ui — Feature Plan: Extend Components

## Priority: MEDIUM
## Effort: 2-3 weeks

## Context

The headless-ui package has 37 components already (Accordion, Alert, AlertDialog, Avatar, Breadcrumb, Button, Carousel, Checkbox, Collapsible, Combobox, ContextMenu, Dialog, Disclosure, HoverCard, Listbox, Menu, Menubar, Meter, NumberInput, Pagination, PinInput, Popover, Progress, RadioGroup, ScrollArea, Select, Slider, Splitter, Switch, Table, Tabs, TagsInput, Toast, Toggle, ToggleGroup, Toolbar, Tooltip) plus 6 utilities and 6 internal helpers.

The TODO.md lists components to add. Some items in the TODO are already implemented (Combobox, Switch, RadioGroup, Breadcrumb, Disclosure, Slider exist). Updating the TODO is needed.

---

## Priority 1: Missing Components (Week 1-2)

| Component | WAI-ARIA Pattern | Effort |
|-----------|-----------------|--------|
| **Ui.Tree** | `tree` + `treeitem` | 3-4 days |
| **Ui.DatePicker** | `grid` + `gridcell` | 3-4 days |
| **Ui.TimePicker** | `spinbutton` | 2-3 days |
| **Ui.ColorPicker** | `slider` composite | 2-3 days |
| **Ui.FileUpload** | `button` + drop zone | 1-2 days |
| **Ui.Drawer** | `dialog` (side variant) | 1-2 days |
| **Ui.Sheet** | `dialog` (bottom variant) | 1 day |
| **Ui.Skeleton** | `status` + `aria-busy` | 1 day |

### Ui.Tree (most complex)

Keyboard navigation per WAI-ARIA Tree pattern:
- Arrow Down/Up: next/previous visible node
- Arrow Right: expand collapsed, or move to first child
- Arrow Left: collapse expanded, or move to parent
- Home/End: first/last visible node
- Type-ahead: focus matching node

Features:
- [ ] Lazy loading (expand triggers callback, children loaded on demand)
- [ ] Multi-select with Ctrl+Click and Shift+Click
- [ ] Integration with canopy/virtual-list for large trees
- [ ] Drag-and-drop reordering (via canopy/drag-and-drop)

### Ui.DatePicker

- [ ] Calendar grid with month/year navigation
- [ ] Arrow keys move between days, Page Up/Down change months
- [ ] Range selection (start -> end date)
- [ ] Min/max date constraints
- [ ] Integrates with canopy/date-ui (wraps with full ARIA layer)

### Ui.TimePicker

- [ ] Hour/minute/second spinbuttons
- [ ] 12-hour (AM/PM) and 24-hour modes
- [ ] Arrow Up/Down increment/decrement
- [ ] Combine with DatePicker for datetime

### Ui.ColorPicker

- [ ] Hue slider + saturation/lightness 2D area
- [ ] RGB/HSL/Hex input fields
- [ ] Preset swatches
- [ ] Integrates with canopy/color-ui

### Ui.FileUpload

- [ ] Drag-and-drop zone with visual feedback
- [ ] Click-to-browse fallback
- [ ] File type/size validation
- [ ] Multiple file support
- [ ] Keyboard: Enter/Space to open picker
- [ ] Uses canopy/file for File API

### Ui.Drawer / Ui.Sheet

- [ ] Reuse Dialog internals with slide positioning (left/right for Drawer, bottom for Sheet)
- [ ] Overlay backdrop, focus trap, Escape to close
- [ ] Sheet: drag-to-dismiss gesture zone, snap points

### Ui.Skeleton

- [ ] Shape variants: text line, circle, rectangle
- [ ] Configurable width/height
- [ ] `aria-busy="true"` + `aria-label="Loading"`

---

## Priority 2: Nice-to-Have Components (Week 3)

| Component | Effort |
|-----------|--------|
| **Ui.Stepper** — Multi-step wizard indicator | 2 days |
| **Ui.Timeline** — Chronological event display | 1 day |
| **Ui.Rating** — Star/heart rating input | 1 day |
| **Ui.Segmented** — iOS-style segmented control | 1 day |
| **Ui.Command** — Command palette (Ctrl+K) | 2-3 days |

---

## Also Address from TODO.md

- [ ] Focus trap integration in Dialog/Popover (upgrade from attribute-level to component-level)
- [ ] Animation hooks for enter/exit transitions on all components
- [ ] Ui.Portal — render at document.body (for z-index issues)

---

## Update TODO.md

Remove items that are already implemented:
- ~~Ui.Combobox~~ (exists)
- ~~Ui.Disclosure~~ (exists)
- ~~Ui.Switch~~ (exists)
- ~~Ui.RadioGroup~~ (exists)
- ~~Ui.Slider~~ (exists)
- ~~Ui.Breadcrumb~~ (exists)

---

## Definition of Done

- [ ] 8 Priority 1 components implemented
- [ ] 5 Priority 2 components implemented
- [ ] All follow headless pattern (no styles)
- [ ] Full keyboard navigation per WAI-ARIA
- [ ] Simple + full API for each
- [ ] Test suite per component
- [ ] canopy.json updated with new modules
- [ ] TODO.md cleaned up
