# canopy/headless-ui — TODO

## Status: Production Ready (v1.0.0)

10 headless components following WAI-ARIA patterns: Dialog, Tabs, Accordion, Select, Popover, Tooltip, Toast, Menu, plus internal Key/Id helpers.

---

## Features to Add

- [ ] `Ui.Combobox` — Autocomplete combobox (distinct from Select)
- [ ] `Ui.MultiSelect` — Multi-selection listbox
- [ ] `Ui.Disclosure` — Simple show/hide toggle (simpler than Accordion)
- [ ] `Ui.Switch` — Toggle switch component
- [ ] `Ui.RadioGroup` — Radio button group with roving tabindex
- [ ] `Ui.Slider` — Range slider component
- [ ] `Ui.DatePicker` — Accessible date picker
- [ ] `Ui.TreeView` — Tree view with keyboard navigation
- [ ] `Ui.Breadcrumb` — Breadcrumb navigation
- [ ] Focus trap integration in Dialog/Popover (currently implemented as attribute-level only)
- [ ] Animation hooks for enter/exit transitions on all components
- [ ] `Ui.Portal` — Render component at document.body level (for z-index issues)

---

## Test Improvements

- [ ] Excellent coverage (10 test files, 1:1) — maintain for new additions
- [ ] Add keyboard navigation integration tests
- [ ] Add screen reader announcement tests
