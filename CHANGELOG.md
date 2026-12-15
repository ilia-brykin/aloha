![npm (scoped)](https://img.shields.io/npm/v/aloha-vue?label=NPM)
![NPM](https://img.shields.io/npm/l/aloha-vue?label=License)
![npm](https://img.shields.io/npm/dt/aloha-vue?label=Downloads)

![Aloha Framework logo](.images/aloha_logo.png)

---
# Versions

## 3.0.0-alpha.10

- fix(http): URL-encode query parameter keys and values


## 3.0.0-alpha.9

Changes since 3.0.0-alpha.8.

### Features

- feat(ACard): new card component with a translated title (`headerText`, `headerTag`) and slots `header`, `default` (body), `actions` and `footer`. All sections are optional: header-only, body-only and footer-only cards keep their padding and rounded corners. Empty slots, including comments from `v-if`, whitespace and empty fragments, do not create sections. `isDivided` (default `true`) controls the lines between sections without removing the outer border. `tag` and section class props support customization; appearance defaults can be set with `AComponentsPlugin`.
- feat(ACard): `href` or `to` makes the whole card clickable, including its padding and custom header; `to` takes precedence. A covering link keeps nested buttons, fields, links and cards independent. `target="_blank"` adds `rel="noopener noreferrer"`; `linkText` supplies an accessible link label. The `click` event receives `{ props, $event }`, is emitted once for card activation and allows navigation to be cancelled with `$event.preventDefault()`, including Vue Router links. A card without a link supports `tabindex="0"`, button semantics and activation with Enter or Space, without repeated activation from a held key.
- feat(ACard): `isLoading` replaces the body with a skeleton and sets `aria-busy`. `skeleton` defaults to `true`, accepts an object with `ASkeleton` settings, or `false` for a spinner; the slot `skeleton` supports a custom layout. `loadingText` configures the loading announcement. `isDisabled` makes the card inert and sets `aria-disabled`; loading and disabled cards block navigation and activation.
- feat(styles): component styles in `scss/components/ACard.scss`, classes `a_card` / `a_card__*` and CSS variables `--a_card_*`. Linked and focusable cards have hover and keyboard-focus styling; static, loading and disabled cards have no interactive hover treatment. Hover colors are configured with `--a_card_hover_bg`, `--a_card_hover_header_bg` and `--a_card_hover_border_color`.

### Fixes

- fix(tests): `VirtualPropsPassThrough.test.js` uses a small data fixture for `ASelectStyle` instead of rendering its complete built-in style catalogue. Prop-forwarding checks no longer depend on rendering hundreds of options, avoiding timeouts under a full parallel test run without increasing the timeout.

### Refactoring and tests

- refactor(ACard): interaction blocking, click handling and keyboard handling moved into `InteractionAPI`, `ClickAPI` and `KeyboardAPI`. Shared slot-content detection moved to `src/utils/utilsVNode.js` (`hasContent`).
- test(ACard): component and composition API tests cover optional sections, loading, links, event propagation, cancellation of navigation, keyboard activation, disabled states and nested controls. Tests for `hasContent` cover comments, whitespace, elements, components, nested fragments and preservation of the input nodes.

### Docs

- docs(ACard): new documentation page with examples, props, slots, the `click` event and CSS variables; skeleton integration also documented on the `ASkeleton` page.
- docs(types): TypeScript declarations, IDE metadata and generated AI documentation updated for `ACard`.

## 3.0.0-alpha.8

### Features

- feat: **virtual scrolling** for huge lists and tables: only the items near the visible area are rendered, the native scrollbar is kept (tested with 1,000,000 options and rows). The same props in all components (`getVirtualProps`): `isVirtual` (default `false`), `virtualMinItems` (100), `virtualItemSize` (measured at the first item by default), `virtualOverscan` (5); `ATable`, `ATree` and `AList` also `virtualHeight` (the component scrolls inside; without it the page scrolls). All items have the same height, a longer content is cut. The element with the focus or in the tab order always stays in the DOM when it is scrolled away, so the focus is not lost. The mechanism is the reusable `VirtualListAPI` (`src/compositionAPI/VirtualListAPI.js`). New docs page *Virtual scroll* with examples for all components, translated into all 11 languages.
- feat(ASelect, ASelectIcon, ASelectStyle, AMultiselectOrdered): virtual list of the options. `aria-posinset`/`aria-setsize` on every option, the keyboard (arrows, Home, End, PageUp, PageDown, type-ahead) works on all options by index, the search status counts all found options. Groups (`keyGroup`, also nested) work too: the header of a group is a row of the list with the height of an option (`aria-hidden`, class `a_select__virtual_group`, CSS variable `--a_select_virtual_group_indent`), the keyboard skips it, every option tells its groups to the screen reader (hidden text); the search keeps the groups with found options, `searchInGroup` shows all options of a found group. `ASelectIcon`, `ASelectStyle` and `AMultiselectOrdered` give the props to their `ASelect`.
- feat(ACombobox, AInputTags): virtual list of the suggestions: with `isVirtual` all found suggestions are shown (`maxItems` is not used). The focus stays in the input, the active option (`aria-activedescendant`) always stays in the DOM, `aria-posinset`/`aria-setsize` on the options. Groups (`keyGroup`): the header of a group is a row of the list (class `a_combobox__group__label_virtual`), every option tells its group to the screen reader.
- feat(AList): virtual list with `virtualHeight` (the scrolled area is focusable) or with the page scroll. The items are in the normal flow after a spacer, so the markers of `ul`/`ol` stay and an `ol` keeps its numbers (`value`, room for the longest number); the text is cut in an inner box (`a_list_virtual__content`); `aria-posinset`/`aria-setsize` on the items. Nested lists (`keyChildren`, `isDataSimpleArray`) and `isHtml: false` render all items.
- feat(ATree): virtual scrolling: the nodes of the expanded parents are a flat tree (`treeitem`s with `aria-level`, `aria-posinset` and `aria-setsize`, no nested groups). The node in the tab order and the node with the focus inside (e.g. a button in the slot `node`) always stay in the DOM, the focused node is scrolled into the visible area; the keyboard, expanding, the search and the checkboxes work with all nodes.
- feat(ATable): virtual scrolling of the rows: `aria-rowcount` on the table, `aria-rowindex` on the rows; with `virtualHeight` the header stays on top. Also as a tree (`isTree`): the rows of the open parents are one flat list, a click or Enter on a row with children opens and closes it, the rows keep `aria-level`, `aria-posinset` and `aria-setsize`. The mobile view renders all rows.

## 3.0.0-alpha.7

Migration notes: docs page **Migration 2.x → 3.0**.

### Breaking

- refactor(floating): all popups use the shared `AFloatingAPI` (`src/compositionAPI/AFloatingAPI.js`: `getFloatingProps`, `getFloatingMiddleware`, `startFloatingPosition`). ADatepicker, ASelect, ADropdown, AColorPicker, APopover, ATooltip, ACombobox, AInputTags, ADateInput, AMenu, ANavbar and ACalendar have the same props: `placement`, `floatingOffset`, `floatingFlip`, `floatingShift`, `isCloseByButtonInvisibleInViewport` (defaults per component, can be set with AComponentsPlugin). The `auto` placements use `autoPlacement()`. Renamed: `APopover` `offset` → `floatingOffset`; `ATooltip` `offsetDistance` / `offsetSkidding` → `floatingOffset`.
- feat(ADateInput): `range` without time (`date`, `week`, `month`, `quarter`, `year`) is **one field** `start – end` with one calendar button, not two fields. The calendar shows at least two months. `open(index)` opens the one calendar. Code that looks for the second field (`id` + `_date1`) must change. `range` with `mode="datetime"` keeps the date and time fields.

### Features

- feat(ADateInput): the range in one field is typed with ` – `, ` - ` or `~`; in the calendar the first click is one end, the second the other one (also backwards), the model changes after the second click and the calendar closes. Until then the days to the day under the mouse are marked, a status announces the start and the range to screen readers. One clear button empties the range, the float label works for a range. Inline range: a second click before the start selects backwards. CSS variable `--a_date_input_range_width`.
- feat(ADatepicker): `range` shows two following months (« ‹ only on the left, › » only on the right, both months move together). The first click selects the start, the second the end (in any month); a second click before the start selects the range backwards. Until the second click the days to the day under the mouse are marked. The popup closes after the end. `min-date` / `max-date` work in both months.
- feat(ADatepicker): the text of a shortcut accepts a translation key.
- feat(AFilters): emits `startSearch({ model })` after a click on the search button (it was declared but never emitted).
- feat(AScrollMenu): dividers: an item `{ divider: true }` or the new prop `selector-divider`. Dividers at the start, at the end and twice in a row are not shown and do not count for `min-items`. CSS variables `--a_scroll_menu_divider_margin_y`, `--a_scroll_menu_divider_color`.

### Fixes

- fix(ADatepicker): `range`: the model is `[start, end]` in `format-save`, an empty or incomplete range is `[]`; the field shows `start ~ end` (`range-separator`), a typed range is accepted, an end before the start or outside `min-date` / `max-date` gives `inputError`; the calendar starts from the model value. The range is marked only on the days of its own month.
- fix(ADatepicker): no click-outside listener after the calendar was closed within 300 ms (error `Cannot read properties of null (reading 'contains')`).
- fix(ATable): the preview closes when the data changes (it stays open if a row with the same `keyId` is still there); Escape closes the preview below and the desktop preview on the right.
- fix(ATable): the confirm of a multiple action no longer runs twice, Save is enabled again after a rejected callback.
- fix(ATable): drag and drop of the columns without `modelColumnsOrdering` uses the default order; the inject `isColumnsDnd` in the header cell is fixed.
- fix(ATable): tree: no checkbox and no preview for child rows, the multiple panel counts only top-level rows.
- fix(ATable): the sorting dialog starts every opening from the applied `modelSort`.
- fix(ATable): the column menu: German texts translated (5 new keys in all languages), the label is rendered as sanitized HTML, the search highlight keeps HTML intact.
- fix(ATable): focus: back to the multiple button after cancel, to the row after closing the preview below, stays on the arrows of the preview on the right, moves to the other arrow when a column reaches the edge. Preview row: `aria-label` and `aria-expanded` in the mode `down`, no wrong `aria-colindex`.
- fix(ABadge): `.a_badge_dot` uses the strong color (the subtle background was almost invisible).

### Docs

- docs(ADatepicker, ADateInput): examples "Range" and "Quick selection for ranges", descriptions of `range` and `shortcuts`; ATooltip example `floating-offset`; shared descriptions of the floating props; all languages.
- docs(AFilters): `view="right"` with props, events, slots, translations and CSS variables; event `start-search`, filter option `main`; `modelId` removed from the docs (it was removed from AFilters), examples fixed.
- docs(ASelect): the real props, events and translations (the props table was copied from AAlert).
- docs(ABadge): descriptions and props of all examples, all 11 languages.
- docs(AScrollMenu): example "Divider", a divider in the page menu before the tables; headings inside examples are no longer in the page menu.
- docs(i18n): untranslated pages translated (AScrollMenu, AGet, ABackToTop, AInView, AScrollIntoView, ATrapFocus, tables), missing keys added, ru/uk "скелетон".
- docs: the translation visibility example is after the examples on all pages; spacing between stacked fields in the examples.
- test(ATable): preview, multiple actions, tree, column menu, i18n, mobile view, drag and drop of the columns.
- llms: regenerated.

## 3.0.0-alpha.6

Migration notes: docs page **Migration 2.x → 3.0**, section **Translations**.

### Breaking

- refactor(plugins)!: `getPropDefault` takes one object: `getPropDefault({ componentName, propName, defaultValue })` instead of three arguments. Own components that call it must change the call, e.g. `getPropDefault({ componentName: "MyDialog", propName: "size", defaultValue: "medium" })`.
- build: **smaller bundle for your project.** The ES build is one file per source module and `package.json` has `"sideEffects": false`, so your bundler (Vite, webpack) takes only what you import: `import { AButton, AHttpAPI } from "aloha-vue"` works as before, but a project with only `AButton` gets about 44 KB instead of about 250 KB (gzip). `lodash-es`, `axios`, `dompurify` and `@floating-ui/vue` are no longer inside the bundle, they are normal dependencies of your project (one copy, no duplicates). The UMD build (`dist/aloha-vue.umd.js`) stays self-contained.
- perf: **axios is loaded at the first request** (`AHttpAPI`, `AHttpPlugin`, and so `ASelect` with `url`, `ACombobox`, `AInputTags`), not when the library is imported. The `client` in `errorCallbacks` is the axios instance as before (it exists after the first request). `axiosCreateOptions` works as before.
- refactor: the components import each other directly, not over `index.js` (no circular imports through the barrel). `AUiComponents` and `AUiContainerComponents` return the components when they are read.
- build!: **moment is no longer a dependency**. aloha-vue formats and parses dates itself (`Date` + `Intl`, the same format tokens). `filterDate`, `filterDateRelative`, `ADatepicker` and `ACalendar` work as before, with these differences: the names of the months and of the days follow the current language of the library (`setLanguage`, `AI18nPlugin`; all 11 languages) when no language is passed, a passed language wins (`filterDate` and `filterDateRelative`: option `locale`, `ADatepicker` and `ACalendar`: prop `locale`; a global `moment.locale()` no longer changes the output), an invalid date in `ADatepicker` is an empty text instead of "Invalid date". You can remove `moment` from your project if only aloha-vue needed it.
- build!: the dictionaries of the library are no longer part of the main bundle (before, `i18nAll` and `i18nDE` & co put all 11 languages into every build). Removed from `aloha-vue`: `i18nAll`, `i18nAR` … `i18nUK` and the exports of single components (`AAlertI18n`, `ATableI18n`, `Filters18n` …). Instead: `import de from "aloha-vue/i18n/de"` (one language, all components), `import i18nAll from "aloha-vue/i18n/all"` (all languages, as before) or `loadI18n`.

### Features

- feat(ABackToTop): new component, a button in the corner of the window that appears after scrolling down by `offset` pixels and scrolls back to the top. `scrollContainer`, `behavior`, `placement`, `buttonClass`, event `change`; reduced motion is respected. With docs page.
- feat(AGet): `filter` can be an array of filters that are applied one after another (`['upperCase', 'limitTo']`), the parameters in `filterParameters` as an array in the same order or as `{ name, parameters }` in the array. A single filter works as before. Docs page for AGet.
- feat(ABadge): new component, a label or a counter. `count` with `max` (`99+`) and `showZero`, `isDot`, `isPill`, `color`, `textScreenReader` for screen readers. With the default slot the badge sits on the corner of the content (`placement`).
- feat(AScrollMenu): new component, a table of contents for a page. It collects headings (`h2, h3` by default), highlights the visible section while scrolling, scrolls smoothly on click and updates the URL hash. Props: `items`, `selector`, `container`, `scrollContainer`, `offset`, `minItems`, `modelValue` and more; slots `item`, `title`. The docs show it on the right side of every page (`isScrollMenu` of `AlohaPage`).
- ASkeleton: prop **rowHeight** (number in px or CSS size) sets the height of the rows. The skeleton of ATable is one row of 160px by default: `:skeleton="{ rowHeight: 240 }"`.
- docs: the props tables get the columns **Allowed values**, **Plugin** (the default can be set with AComponentsPlugin), **Since** and **Example** (a button that scrolls to the first example with this prop). Plugin and allowed values are generated from the sources (`npm run build-props-meta`), a column is shown only if at least one row has a value.
- prop **skeleton** (`true` or an object with the props of ASkeleton) in ATable, ACloak, ALoading, AModal / AModalForm / AModalWizard (shows while `isLoadingContent`), ACalendar, AFilters, ATree, AList, AAccordion, ATabs, AWizard (these five show it while `loading`) and, over ACloak, in ASelect, ARadio, ACheckbox, ATablePreviewRight. The default is `false` (old behavior) and can be set per component with AComponentsPlugin.
- directives **AFocus** (focus on show, `selector`, `select`, `delay`), **AResize** (size of an element via `ResizeObserver`) and **AClickOutside** (`exclude`, `enabled`, mouse and touch), with docs pages. Also **AInView** (enter and leave of the visible area via `IntersectionObserver`, `once`, `threshold`, `rootMargin`), **AScrollIntoView** (scrolls an element into view when the value becomes `true`, `behavior`, `block`, `offset`, `delay`) and **ATrapFocus** (keeps Tab inside an element, `initialFocus`, `restoreFocus`, `delay`), with docs pages.
- docs: new section **Skills** (about skills, `client-aloha-vue`, `client-aloha-vue-modal`); the start page links to the GitHub repository and shows the current NPM version.
- `loadI18n(languages, { i18n })`: loads the dictionaries of the library lazily, one file per language (code splitting in Vite and webpack), merges own dictionaries (an object or `() => import("./i18n/de.json")`, they overwrite the library) and updates `ATranslation`.
- `aloha-vue/i18n/<language>` and `aloha-vue/i18n/all` with types. The files are generated from `src/<Component>/i18n/<language>.json` by `npm run build-i18n` (part of `npm run build`), a test checks that they are up to date.
- Popups close when their trigger scrolls out of view (`is-close-by-button-invisible-in-viewport`, enabled by default); opening them no longer scrolls the page, and suggestion lists scroll independently.

### Fixes

- docs(AButton): the German texts reviewed (neutral tone, "Sie können …" instead of "Die AButton-Komponente ermöglicht …", Ladevorgang, missing dots); the header and the description of the example with the HTML title and parameters were swapped (all languages); the example titles are "Lorem ipsum"; the example with `text-before`/`text-after` does not use `_A_SHOW_MORE_MORE_` anymore; the description of the basic example removed
- fix(AMenu): with `searchInDom` the text only for screen readers (`.a_sr_only`) is not searched anymore, so every found item has a visible highlight. Docs menu: the hidden search keywords are removed
- docs(filters): JSDoc of the filters corrected against the code and the documentation (filterDate formats, filterFileSize units, filterJson `replacer`/`space`, filterLimitTo `maxThreeDots`, filterLink, filterEmail, filterList `lastSeparator`/`itemIndex`, filterPropertyByValue, filterDefaultForEmpty). Docs texts: `locale` of filterDateRelative, `keyLabelCallback` of filterList, `<code>` instead of backticks in filterJson
- fix(ATable): the count in the title (`Translations (9)`) switched to `)9(` after changing the language (bidi, e.g. after Arabic). The label and the count are isolated now (`unicode-bidi: isolate`, count `direction: ltr`)
- fix(ATable): drag and drop of the columns threw `Cannot read properties of undefined (reading 'remove')` in `dragend` if the target of the event was not an element (e.g. a text node). `dragstart` and `dragend` use the element of the column then.
- fix(ATable): a missing slot `preview` (prop `preview` is set) no longer shows the key `_A_TABLE_PREVIEW_RIGHT_HAS_NOT_SLOT_` to the user. The preview is empty, the developer gets a hint in the console (only in development). The unused key `_A_TABLE_PREVIEW_HAS_NOT_SLOT_` is removed from the dictionaries. The skeleton in the preview on the right also has sensible defaults now.
- fix(AFilters): Enter in a filter form with one text input reloaded the page in the view `right` (the native submit of the form was not handled). The form of `AFiltersRight` prevents it, in the dropdown of `AFiltersHorizontal` Enter starts the search.
- fix(AColorPicker): a corrected HEX value was not saved by a mouse click on OK after a validation error (the blur of the field removed the error, the layout shifted and the click did not reach the button). The buttons OK, Clear and the format switch keep the focus in the field on mousedown.
- **ASelect**, **AColorPicker**: the menu did not close by a click outside on devices with touch and a mouse (e.g. a laptop with a touch screen), because only `touchstart` was observed there. `AEventOutsideAPI` observes `click` always and `touchstart` additionally; elements that are not rendered yet are ignored.
- fix(AFiltersAPI): `filterDate` and `filterDateRelative` pass the option `locale` to the filter (it was dropped).
- fix(AFiltersAPI): `filterList` passes all options (`defaultValue`, `lastSeparator`, `separatorHtml`) and no longer adds ", " to the items of an HTML list.
- fix(AHttpAPI): `getUrlParams` reads an array in the url with several values in the encoded form (`%5B%22a%22%2C%22b%22%5D`) instead of throwing.
- fix(ADateInput, ACombobox): clicking a time field no longer scrolls the page to the top; only the suggestion list scrolls.
- fix(ADatepickerRange, AInputNumberRange): a class passed to the component is applied to its root element.
- fix(ADatepicker): the clear button uses the library icon and no longer changes size or position on hover.
- fix(form fields): floating labels stay at the top of the field, and `ACombobox` / `AInputTags` translate their placeholders.
- fix(styles): clamp contrast color lightness for consistent antialiasing; restore outline icons to `currentColor` and correct the form control style order and focus ring in `ADateInput` / `AInputTags`.

## 3.0.0-alpha.5

- fix(AAlert, ANotification): the close button gets the padding of the alert again (the tokens are also on .a_alert__parent, the button is next to .a_alert), no gray box on hover in an alert; no horizontal scrollbar under the notifications (overflow-x hidden)

## 3.0.0-alpha.4

Changes since 3.0.0-alpha.3. Migration notes: docs page **Migration 2.x → 3.0**. Most breaking changes are accessibility fixes (WAI-ARIA roles, native buttons, keyboard): the props stay, the markup changes.

### Breaking

- `AAccordion`, `ATabs`, `ATooltip`, `ADisclosure` / `AShowMore`, `ADropdown` (WAI-ARIA menu for actions), `ASelect` (no `role="application"`, listbox only with options), `AWizard` / `AModalWizard`, `APaginationPages` (native buttons), `AErrors` / `AForm` (error summary without `role="alert"`, `AForm` cancels the native submit and emits `submit`): new roles, markup and keyboard.
- `AModal`: stack of open modals (Escape only for the top one), focus back to the opener, inert page.
- `AAlert`: `role` and `aria-atomic` without defaults, the new prop `announce` (default `"alert"`) sets them.
- `ACarousel`: rebuilt (autoplay, loop, animation, card, vertical); v-model in both directions, own texts merged with the defaults.
- css: `a_gap_x_*` is `column-gap`, `a_gap_y_*` is `row-gap` (swapped in 2.x).

### Features

- New components: `ANavbar` (horizontal navigation, submenus of any depth, "…" for items that do not fit, drawer on mobile), `APopover`, `ACombobox` (form type `"combobox"`), `AInputTags` (form type `"tags"`, suggestions, validator, sorting), `AJsonEditor`, `ADrawer`, `AEmptyState`, `ASkipLink`, `ABreadcrumb`.
- `AMenu`: an item with `to` and children is split: the link opens the page, the toggle opens the children.
- `ANotification`: placement, sizes, title, actions, progress, containers, pause on hover / focus, `removeNotification`, `clearNotifications`.
- `ADateInput`: time steps and limits, week and quarter modes, two months, inline calendar, `in-body`, `model-format`.
- `ATabs`: `activation` (auto / manual). `ATooltip`: `render-description`. `ADropdown`: action type `"header"`.
- `APaginationPages`: `show-edges`, `show-jumper`, `v-model:page`, mode `infinite`, slots. `APagination` / `ATable`: working "Load more".
- `AModal`: scrollbar compensation is measured (`AComponentsPlugin`: `AModal.scrollbarCompensation`).
- filters: `filterNewlines`. css: ratio, object-fit, stacks, stretched link, hover colors, sizing, `a_radius_*`, `a_border_style_*`, `a_divider_vertical`, `a_tile`.

### Fixes

- aria attributes as `aria-*` instead of camelCase (SSR, older browsers).
- `ASwitch`: `role="switch"`, name from the label. `AInputNumber` / `AInputCurrency`: keys by the typed character (Firefox, numpad). `AInfiniteScroll`: `disabled` was inverted. `AColorPicker`: a cleared model is `undefined`. `AInputCurrency`, `AMenu`: Cmd on Mac like Ctrl.
- `AMenu`: own `iconClass` of an item, no error when the panel of the closed menu is already gone.

## 3.0.0-alpha.3

### Features

- Skills for AI agents in the npm package (`skills/`), linked from the README:
  - `client-aloha-vue`: using components, plugins, translations, icons, HTTP helpers and styles;
  - `client-aloha-vue-modal`: modal forms and confirmations with `AModalForm`, `AModal` and `AConfirmAPI` (form model, fields, saving, validation errors, focus return).

## 3.0.0-alpha.2

Changes since 3.0.0-alpha.1. Migration notes: docs page **Migration 2.x → 3.0** (`PageMigrationsVersion2To3`).

### Breaking

- feat(plugins)!: new `AComponentsPlugin` holds the settings of all components, the key is the name of the component: `app.use(AComponentsPlugin, { AModal: { props: { useEscape: false } }, AAlert: { icons: { info } }, ATable: { props: { isStriped: true }, config: {} }, ASelectStyle: { cssClasses: [] }, ARouterLinkConfig: { routes, excludedPathRoutes } })`. `getPropDefault()` / `getComponentOption()` for own components. Prop defaults are inherited: `AModalForm`, `AModalWizard` → `AModal`; `ASelectIcon`, `ASelectStyle` → `ASelect` (`extends` for own components). `propsDefault` was removed. Removed plugins: `AAlertPlugin`, `ACarouselPlugin`, `ACloakPlugin`, `AFiltersPlugin` (its `config` was not used), `AGroupButtonDropdownPlugin`, `AInputCurrencyPlugin`, `AInputNumberPlugin`, `ALoadingPlugin`, `AModalPlugin`, `AMultiselectOrderedPlugin`, `ARouterLinkConfigPlugin`, `ASelectPlugin`, `ASelectStylesPlugin`, `ASpinnerPlugin`, `ATablePlugin` and the exports `AInputCurrencyPluginOptions`, `AInputNumberPluginOptions`, `AMultiselectOrderedPluginOptions`, `ARouterLinkConfigPluginOptions`, `ASelectStylePluginOptions`. The class `a_spinner` of `ASpinner` is fixed.
- feat(ui)!: `ARate` rebuilt as a form element (`src/ui/ARate`, the export is unchanged). A double click no longer clears the rating (use `clearable`). Classes renamed (`.a_rate_container` → `.a_rate`, `.a_rate_icon` → `.a_rate__item`…), `scss/components/ARate.scss` → `scss/components/ui/ARate.scss`, `--a_rate_empty_color` → `--a_rate_void_color`. Old props (`rating`, `halfIcon`, `icon`, `iconFill`, `color`, `hoveredColor`, `text`, size `"medium"` / `"big"`) still work.
- feat(AInputFile)!: classes renamed to `.a_file__label` / `.a_file__input`.
- build!: `vue` is a peer dependency (`^3.5.0`) instead of the dependency `3.5.43`. Projects with another version of Vue no longer get a second copy of Vue (two Vue runtimes, broken types).

### Features

- feat: `ACalendar`, a calendar like Outlook: views month, week, work week, day and agenda; events on several days as bars, all-day events, colors; drag and drop and resize of events (mouse, touch, keyboard with Alt + arrows); recurring events with the helpers `detachCalendarOccurrence`, `splitCalendarSeries`, `moveCalendarSeries`, `addCalendarException`; iCal export `getCalendarIcs` and import `parseCalendarIcs` (also Windows time zones of Outlook); range selection, popover with the details of an event, working hours, `minDate` / `maxDate` / `disabledDates`, week numbers, print styles; WAI-ARIA keyboard navigation, translations in 11 languages.
- feat: `ATree`: plain JSON data or any JSON value (json mode), selection, expanding, checkboxes with cascade and mixed state, search with highlight, lazy loading with retry, slots `node` and `empty`, methods `expandAll`, `collapseAll`, `focus`, `setSelected`, `getCheckedItems`…; WAI-ARIA tree pattern with full keyboard.
- feat: `AAvatar` (image, initials or icon, fallback to the initials, color by the name, sizes, shapes, status dot) and `AAvatarGroup` (overlapping avatars, `max` with "+N").
- feat: `ASkeleton` (default layout, `loading`, `count`, `animated`, `throttle`) and `ASkeletonItem` (text, heading, circle, rect, button, input, image).
- feat(ui): `AInputOtp`, one-time code input with a cell per character: `length`, `charType`, `validator`, `mask`, `separator`, variants, paste and `autocomplete="one-time-code"`, event `finish`; AForm / AGroup type `"otp"`.
- feat(ui): `ARate`: `max`, `allowHalf`, `clearable`, `size`, colors and icons per level, `showText`, `showScore`; one focusable `role="slider"` with full keyboard; AForm / AGroup type `"rate"`.
- feat(AInputFile): dropzone (`isDropzone`), checks of `accept`, `maxSize`, `maxFiles` with the event `reject`, file list with remove button and image preview (`isPreview`), upload status per file (progress, status, `errorText`), `isAppend`; translations in 11 languages (the button text was always German before).
- feat(ATable): modern styles (frame with rounded corners, muted header, more cell padding, tabular digits, selected and preview rows highlighted) and the new prop `isStriped` (global default: `AComponentsPlugin`, `ATable: { props: { isStriped: true } }`).
- feat(filters): `filterInitials`, `filterTruncateMiddle`, `filterDuration`, `filterNumberCompact`, `filterDateRelative`, `filterPercent`, `filterStripHtml`, `filterTitleCase` (also in `AFiltersAPI`).
- feat(css): utilities `a_text_monospace`, `a_text_tabular_nums`, `a_text_underline_offset`, `a_text_line_through_muted`, `a_cursor_*`, `a_pointer_events_none` / `_auto`, `a_text_select_all` / `_none`, `a_shadow_none` / `_sm` / `_md` / `_lg`, `a_visible`, `a_invisible`, `a_rounded_circle`; token `--a_text_underline_offset`.
- feat: TypeScript types of all components and their props and events (`types/aloha-vue.d.ts`, also `GlobalComponents` for Volar) and `web-types.json` for JetBrains IDEs, generated with `npm run build-types`.
- feat: docs for AI coding agents in the package: `AGENTS.md` (setup, translations, filters, styles, rules) and one markdown file per docs page in `llms/`, generated from the docs with `npm run build-llms`. On the docs site: `llms.txt`, `llms-full.txt` and `AGENTS.md`. `context7.json` for Context7.
- feat: starter template `starter/` (Vite, translations, icons, a form and a table, `AGENTS.md` / `CLAUDE.md` for AI agents): `npx degit ilia-brykin/aloha/starter my-app`.

### Fixes

- fix(exports): `import "aloha-vue/dist/aloha-vue.css"` (the path in the docs) resolved to `dist/dist/aloha-vue.css` and was not loaded. New entries `./dist/*`, `./scss/*` and `./package.json`, the old path `aloha-vue/aloha-vue.css` still works.
- fix(ASlider): register the form type `"slider"`, AForm, AFormElement, AFieldset, AGroup and the filters did not render it.

### Docs

- docs: pages for all new components and filters, the form types list links to the pages of `otp`, `rate` and `slider`, the filter pages show the right tests.
- docs: missing translations and broken examples fixed, props and slots of `ATooltip` (the page showed the props of `ADisclosure`), route `PageTitle` → `PageTooltip`.
- docs(migration): `cssClasses` of `ASelectStyle` are replaced on repeated install.
- docs: README with quick start, TypeScript and AI agents, shorter description and keywords in `package.json`.

## 3.0.0-alpha.1

Big style refactoring. The JavaScript API of the components stays compatible, only some defaults changed. Step-by-step guide: docs page **Migration 2.x → 3.0** (`PageMigrationsVersion2To3`). Includes all changes of 2.86.0 and 2.87.0.

### Breaking

- feat(scss)!: styles rebuilt on CSS design tokens (custom properties). The SCSS configuration is removed: `$aloha-prefix`, all `$a_*` / `$a-*` variables, `$dp-*` variables and the modules `utils/color_utils`, `utils/funktions`, `utils/vars_global`, `utils/global_variables`, `utils/aloha_prefix`, `utils/utils`.
- feat(scss)!: colors are configured as hue / saturation / lightness (`--a_primary_h`, `--a_primary_s`, `--a_primary_l`, same for `secondary`, `tertiary`, `success`, `info`, `warning`, `danger`; gray scale with `--a_gray_h`, `--a_gray_s`). All variants are derived (`color-mix()` with `hsl()` fallback). New default palette, all colors reach WCAG AA.
- feat(scss)!: one base radius token `--a_radius`; `--a_border_radius_small`, `_large`, `_xl`, `_2xl` are derived.
- feat(scss)!: breakpoints `$a_breakpoint_*` / `$a_breakpoints` are now `$mobile`, `$tablet`, `$desktop`, `$desktop_min`, `$all` in `aloha-vue/scss/utils/breakpoint` (no longer `!default`).
- feat(scss)!: all styles are in cascade layers `aloha.reset`, `aloha.tokens`, `aloha.base`, `aloha.components`, `aloha.utilities`. Application CSS without a layer always wins.
- refactor!: CSS variables removed or renamed: `--a_color_*_rgb`, button / menu / table / tabs / wizard focus variables (replaced by `--a_focus_ring`, `--a_focus_ring_inset`, `--a_table_row_focus_shadow`, `--a_menu_link_focus_box_shadow`), `--a__backdrop_*` → `--a_backdrop_*`, `--a_modal_zindex` → `--a_modal_z_index`, `--a_alert_border-radius` → `--a_alert_border_radius`, `--a_flegend_invalid_color` → `--a_legend_invalid_color` and more (full list in the migration guide). `--a_color_focus` is now the outer color of the focus ring.
- refactor!: unified class names: `.a_form_control_lg/_sm` → `_large/_small`, `.a_pagination__parent_lg/_sm` → `_large/_small`, `.switch_button*` → `.a_switch*`, `.aloha_btn*` → `.a_button*`, `.aloha_element*` → `.a_element*`, `.aloha_group_btn_dropdown` → `.a_group_btn_dropdown`, `.pux_datepicker*` → `.a_datepicker*`, `.floating` → `.a_floating`. Removed `.ui_select_menu` and `.a_menu__link_selected`.
- refactor!: renamed SCSS files `scss/utils/acordion.scss` → `accordion.scss`, `scss/components/AProgressCirle.scss` → `AProgressCircle.scss`.
- refactor!: remove the unused folder `src/PuxDatepicker` (it was not used by any component; breaking only for direct imports from it).
- feat(icons)!: new icon `AIconClose`, used by all close buttons. `.a_btn_close` no longer draws the cross as background image. Default close icon of `AFormElementBtnClear` (`icon`) and `AAlertPlugin` (`btnCloseIcon`) changed from `x-lg` to `AIconClose`.
- feat(ui)!: new prop `labelPosition` (`"float"` | `"inset"` | `"top"`) for `AInput`, `ATextarea`, `AInputNumber`, `AInputCurrency`, `ASelect`, `ASelectIcon`, `ASelectStyle`, `ADatepicker`, `AColorPicker` (`AMultiselectOrdered`: `selectLabelPosition`). Default is `"float"` for all form elements (in 2.x `AInputNumber`, `AInputCurrency`, `ADatepicker` had the label on top). Global default via `AFormPlugin` (`labelPosition`). `isLabelFloat` is deprecated and will be removed in 4.0.
- fix(a11y)!: accessible names and valid ARIA by default (`AElement` / `AButton` / `ALink` icon-only title as `a_sr_only` text, `ADropdown` and `ASelect` screen reader texts, `aria-label` for `AProgress` / `AProgressCircle`, `ATabs` items `role="presentation"`, `AWizard` steps without `role="navigation"`, `ADatepicker` `aria-haspopup="dialog"` + `aria-controls`, `ASlider` `aria-labelledby`). Check tests that depend on the markup.

### Features

- feat(scss): dark theme `data-a-theme="dark | light | auto"`, density `data-a-density="compact | comfortable"`, theme for a part of the page with class `a_theme`.
- feat(scss): two-colored focus ring for keyboard focus (`:focus-visible`), tokens `--a_focus_width_inside/_outside`, `--a_focus_color_inside/_outside`.
- feat(scss): token `--a_color_<name>_text` (theme color with enough contrast for text), used for error texts and wizard steps.
- feat(scss): global tokens `--a_color_surface_translucent`, `--a_z_index_popup`, `--a_shadow_edge_left/_right`.
- feat(scss): utility classes `a_focus_ring`, `a_focus_ring_inset`, `a_text_muted`, `a_text_emphasis`, `a_opacity_*`, `a_order_*`, `a_z_index_*`, `a_print_none`, `a_print_block`.
- feat(ACheckbox): select all / deselect all buttons (`isSelectAll`, `isDeselectAll`, `textSelectAll`, `textDeselectAll`).
- feat(ui): `AColorPicker` (see 2.86.0, 2.87.0), now on design tokens.
- style: modern look for all components: 40px form controls, stronger borders, buttons without shadow, dark tooltip, light table header, underline tabs, new shapes for checkbox, radio, switch, select, datepicker, dropdown and modal.

### Fixes

- fix(a11y): contrast fixes (wizard, form controls, progress bar text follows the background class).
- fix(AMenu): remove the resize listener on destroy.
- fix(AMenuButtonToggle): `aria-expanded` and `aria-controls`.
- fix(scss): remove unused CSS variables, wire `preview_down` right padding and list group item radius.

### Docs

- docs: page Theming with theme generator, theme switch in the docs, migration guide 2.x → 3.0, CSS variables table for every component, `AMenu` example with only-mobile.

## 2.87.3

- fix(ATableForm): show edit action before delete action

## 2.87.2

- fix(ATranslation): avoid rendering undefined HTML

## 2.87.1

- fix(color-picker): default cleared model to undefined

## 2.87.0

- feat(AColorPicker): prop `colorFormat` renamed to `colorFormats` (a format or an array of formats). With several formats the dialog has a switch that changes the format in the given order; on open the format of the model value is used if it is allowed, otherwise the first one. **Breaking:** replace `color-format` with `color-formats`.
- feat(AColorPicker): the text field in the dialog has a visible float label with the format (e.g. "Color value (RGB)"); the format switch has a title.
- fix(AColorPicker): no scroll jump to the top of the page when the dialog opens.
- fix(AColorPicker): the model text is kept as long as color and format are not changed (no rounding of e.g. hsl values).

## 2.86.0

- feat(ui): add `AColorPicker` (form type `colorPicker`): field filled with the selected color, dialog with saturation/brightness area, hue and opacity sliders, text field for hex, rgb, hsl and hsv, predefined colors. Accessible with keyboard and screen readers. `type: "color"` stays the native color input.
- fix(translation): computed values that use `getTranslatedText` before the translation is loaded are updated later (e.g. `ASelect` with `translateData`).
- fix(ACheckbox): add missing prop `errorsClass`.
- feat(translation): add Dutch (`nl`) and Polish (`pl`) translations for components and docs.
- test: fix `AFieldset` classColumn and `UiStyleHideAPI` tests.

## 2.85.0

- feat(translation): add hide-without-translation prop

## 2.84.0

- feat(ATable): filter rows via isRowHiddenCallback

## 2.83.0

- feat(ui): support reactive URL templates
- docs(ui): add URL template examples in all languages
- feat(modal-form): forward form column classes
- docs(modal-form): add column layout example and prop docs

## 2.82.0

-  feat(ui): add readonly value wrapper classes

## 2.81.0

- Add `search-in-dom` prop to `AMenu` with related tests, examples, and localization updates.
- Add `isInline` prop to `AMenu` with related tests, examples, documentation, and localization updates

## 2.80.1

- Fix required-field validation of nested `AValidatedJson` lists in `AForm` and parent item dialogs.

## 2.80.0

- Add `valueKey` to `AValidatedJson` list mode for editing primitive arrays directly, including integration with `AForm`.

## 2.79.1

- Migrate imports from `lodash` to `lodash-es` across multiple components for improved modularity and tree-shaking benefits.

## 2.79.0

- Add `showAddFilterButtonWhenEmpty` prop to `AFilters` and `AFiltersHorizontal` for better customization

## 2.78.0

- Add `resizeDebounce` prop to `ATable` for customizable debounce timing in table resize logic.

## 2.76.0

- Feature: Add `UiModelDependenciesProvideAPI` and `UiDependenciesMixinProps` for passing reactive model dependencies from `AForm`, `AFieldset`, and `AGroup` to child UI elements.
- Feature: Add Ukrainian (`uk`) translations for components.
- Docs: Add `PageFieldsetChildrenDependencies` examples and `EventsAPI` for `PageForm`.
- Chore: Update dependencies (`dompurify`, `vite`, `vue-router`, `@vitejs/plugin-vue`) and remove the unused `vue-eslint-parser` from docs.

## 2.75.1

- Fix: `ADatepicker` correct class prop

## 2.75.0

- Migrate tests to Vitest, update dependencies, and remove unused packages
- Refactor: Replace `tiny-emitter` with custom `EventBus` implementation and add comprehensive unit tests.
- Chore: Replace `aloha-svg` package with inline SVG strings, update related components and documentation.
- Standardize code formatting by removing extra spaces and aligning indentation across files.
- Refactor: Replace standard `if` syntax with `sass()` shorthand across SCSS utilities for improved readability.

## 2.74.0

- Feature: Add header slot support in `ATable` for customizable column headers.

## 2.73.0

- Feature: Add `classColumn` support in `AFieldset` to apply custom classes directly to child components without a wrapper element, improving layout customization options.
- Fix: Remove unnecessary `IS_CONTAINER` condition for `modelDependencies` in `AForm`, `AFieldset`, and `AGroup` components to simplify logic.

## 2.72.0

- Feature: Pass `id` to `updateRowData` and related callbacks in `ATableForm` for improved contextual data handling.

## 2.71.0

- Feature: Add support for `label`, `requiredPrepend`, and `requiredAppend` slots in `ATableForm` for enhanced content customization.

## 2.70.1

- Fix: Recognize plus and minus keys in `AInputCurrency` via `KeyboardEvent.key` to support negative input in Firefox

## 2.70.0

Feature: Add `fullWidthRowCallback` and `fullWidthRow` slot to `ATableForm` for rendering selected body and footer rows as a single full-width cell

## 2.69.0

- Feature: Add readonly `displayValueReadonly` to `AInputCurrency` for formatted display handling, update API, and add comprehensive tests
- Feature: Extend slotProps in `ATableFormCell` with additional context (`change`, `errorIcon`, `errors`, `id`, `isCreateMode`, `isEditMode`, `isFooter`, `modelValue`) for enhanced slot flexibility

## 2.68.0

- Feature: Add `mergeData` prop to `ASelect`, `ACheckbox`, `ARadio`, and `AMultiselectOrdered` for merging external and internal data sources by ID, update related API, localization, and add comprehensive tests.

## 2.67.0

- Feature: Add step change tracking to `AWizard` and `AModalWizard`, including `changeStep` event, `scrollToTopOnStepChange` prop, updated API docs, localization, and comprehensive tests
- Feature: Add the `mergeData` prop to `ASelect`, `ACheckbox`, `ARadio`, and `AMultiselectOrdered` for merging prop and internally loaded data by ID

## 2.66.2

- Fix: Add `rowIndexPath` prop to `ATable` components for improved handling of hierarchical row IDs, update implementation, and add comprehensive tests

## 2.66.1

- Fix: Add `extra` prop support to `ALabel` across multiple components (`AInputFile`, `AInputNumber`, `ASelect`, `ADatepicker`, etc.), enabling enhanced label customization

## 2.66.0

- Add `filterValueByCondition` function: Implement utility function to resolve values based on conditional logic. Add multilingual documentation, examples, and unit tests for comprehensive coverage.

## 2.65.0

- Feature: Add `showSelectedFirst` prop to `ASelect` for prioritizing selected options, update documentation, examples, localization, and add comprehensive tests

## 2.64.0

- Feature: Add `formElementEditPropsCallback` support to `ATableForm` for row-specific form element properties in edit mode, update examples, localization, and related tests

## 2.63.2

- Fix: Correct `AInputCurrency` formatting for decimal strings received from external models

## 2.63.1

- Fix: Swap "Save" and "Cancel" button attributes in `ATableFormCellAction` for consistent behavior and alignment with action logic

## 2.63.0

- Fix: Adjust `ATableForm` focus styles with inset box shadows for improved visual consistency
- Fix: Prevent delete button display in `ASelectValueCloseable` when disabled
- Feature: Add `isDndLockedForRow` to `ATableForm` for more granular drag-and-drop control, update related components and tests
- Feature: Add `hasActiveEditRow` and `isAddRowActive` support across `ATableForm` components, refine column visibility logic, and enhance related tests
- Fix: Simplify `ColumnsGrowAPI` grow logic, ensure equal column growth fallback when no grow values are set, and add corresponding test
- Fix: Update `actionsColumnSingle` width to 64px across `ATableForm` components for consistency, adjust related styles, and update tests

## 2.62.0

- Update UiClearButtonAPI: Enhance `isClearButtonLocal` logic to respect the `disabled` state.
- `ATableForm`: add isEditOnRowClick: Introduce `isEditOnRowClick` functionality to ATableForm, enabling row edit mode activation by click when configured.
- `ATableForm`: add focus-by-column-id: Introduce `focusEditableElementByColumnId` to support focusing specific columns during row edit mode, enhancing row click functionality.

## 2.61.0

- Feature: Add `rowView` prop to `ATableForm` for toggling between "list" and "table" view modes, implement `ATableFormCellList` for list view rendering, and update related components, tests, and documentation

## 2.60.1

- Refactor: Replace `dndDisabledCallback` with `actionsDisabledCallback` in `ATableForm` to support multiple action-specific callbacks and update related components and APIs

## 2.60.0

- Feature: Add `dndDisabledCallback` prop to `ATableForm` for disabling drag-and-drop on specific rows and update `DragAndDropAPI` to respect row-level drag-and-drop restrictions

## 2.59.0

- Feature: Add `translateGroup` prop support across multiple components and update APIs to handle translation of group labels

## 2.58.0

- Feature: Add `key-group` support in `data-extra` for grouped item configurations across multiple components and update translations accordingly

## 2.57.8

- Fix: Preserve programmatic focus and add visible focus styles for `ATableForm` rows and tables
- Fix: Exclude `ATableForm` columns with `isRender: false` from headers, cells, validation, colspan, and width calculations

## 2.57.7

- Fix: Respect `skipRequiredModelInit` on blur and validation in `AInputCurrency`

## 2.57.6

- Fix: Fix duplicate minus in currency `AInputCurrency` formatting

## 2.57.5

- Feature: Pass `rowId` and `btnDeleteId` in `onDeleteRow` emit and update `DeleteAPI` for enhanced deletion context in `ATableForm`
- Feature: Add `focusAfterMove` prop in `ATableForm` and update `DragAndDropAPI` to support focus management after row movements
- Add preventKeyboardRepeat: Introduce `preventKeyboardRepeat` prop to AElement-related components and enhance keydown handling logic to prevent repeated activations.
- Adjust ColumnsGrowAPI: Introduce TABLE_WIDTH_SAFE_DELTA to prevent subpixel overflow and avoid unnecessary scrollbar rendering.

## 2.57.4

- Prevent required currency init from resetting empty model
- Refactor: Rename `classesLocal` to `actionsClassesLocal` in `ClassesAPI` and update references for consistent naming
- Feature: Add `IdsAPI` for managing button IDs in `ATableFormCellAction` and update related logic for improved focus handling after edit actions

## 2.57.3

- Refactor: Reorder and add props (`extra`, `actions*`) in `ATableForm` and related components for improved clarity and consistency
- `UICurrency`: Fix input currency zero key handling

## 2.57.2

- Refactor: Simplify class names in `ClassesAPI` and update related components in `ATableForm` for consistency.
- Refactor: Replace `classes` with `actionsClasses` in `ATableFormCellAction` for consistent naming

## 2.57.1

- Feature: Add `ClassesAPI` to `ATableForm` and related components for customizable action button styling via `actionsClasses` prop.

## 2.57.0

- Add `ATableForm` component with drag-and-drop functionality, SCSS styles, and localized translations across supported languages
- UICurrency fixes (handle minus, validationOnChange, clearModel unnecessary comma)

## 2.56.1

- Fix: Refactor `modelArrayWithoutDataExtra` logic for better handling of empty arrays and improve efficiency of watch comparison in `UiDataFromServerAPI`.

## 2.56.0

- Feature: Replace icon-based approach in `AAccordion` with `AIcon` component for better flexibility. Add `ChevronUp` and `ChevronDown` icons, introduce `isCaretLocal` handling, and update class structure for open/close states.

## 2.55.0

- Feature: Add `isCloseByButtonInvisibleInViewport` prop to `ADropdown` and implement `onReferenceHidden` logic in `PopoverAPI`. Optimize `ToggleAPI` with `getDropdownButtonElement` abstraction and improve focus behavior.

## 2.54.0

- Feature: Introduce `oneItemAlwaysOpen` prop to `AAccordion` with logic updates in `ToggleAPI` and `AttributesAPI`.

## 2.53.0

- Feature: add `trigger` and `triggerDetails` to returned arguments for `AInputCurrency`

## 2.52.0

- Feature: Add `readonly` prop to `ADropdown` with i18n support and examples.

## 2.51.0

- Feature: Add `showMore` prop for toggle button control in `ADisclosure` with i18n updates for supported languages.

## 2.50.0

- Feature: `iconAppend` prop for `AInput`

## 2.49.3

- Fix: Update `group` values from `button` to `badge` in `ASelectStylesPlugin`.

## 2.49.2

- Feature: Add badge and border style options to `ASelectStylesPlugin` with i18n updates for supported languages.

## 2.49.1

- Fix: `AInput` focus for on close button click. 

## 2.49.0

- Feature: Add `teleportSelector` prop to `AModal` and `AModalForm` for customizable teleport target with default plugin option.

## 2.48.1

- Fix: Add `class` binding to `ASelect` for dynamic class support.

## 2.48.0

- Feature: Enhance `ADatepicker` placeholder logic with `isInputFocused` state and improved `PlaceholderAPI` integration. Adjust default `isLabelFloat` prop to `true`.
- Feature: Add `ADataRetrievePlugin` and examples demonstrating option retrieval with fallback for missing values. Include i18n support and UI updates for retrieve functionality.

## 2.47.3

- Fix: Correct model handling when min and max are not set, thousandDivider validator adjusted `AInputCurrency`
- Fix: Correct display value, when decimal part is not set in `AInputCurrency`
- Fix: validator for thousandDivider now accepts empty string in `AInputCurrency`

## 2.47.2

- Fix: Correct model handling when required and the model is empty in `AInputCurrency`

## 2.47.1

- Fix: Move cursor after the last decimal when focused on the last position in `AInputCurrency`

## 2.47.0

- Feature: Add `labelNotFound` and `showNotFound` props to `ASelect` for improved handling of missing options, with translations and documentation updates.

## 2.46.0

- Chore: Update dependencies to latest compatible versions.

## 2.45.2

- Fix: Ensure consistent height for `APagination` links by adding `height: 100%` to styles.

## 2.45.1

- Feature: Add `TextsAPI` for dynamic text handling in `APaginationCountPerPage`, enabling customizable text properties and translation support.
- Feature: Add `texts` prop to `APagination` and update `ComponentsAPI` to consume dynamic text settings.
- Refactor: Move mobile mode handling out of `APagination` into `PaginationModesAPI`, and integrate it into `ATable`.
- Docs: Update `APagination` props and i18n to include `texts` and clarify the `modes` description.

## 2.45.0

- Feature: Add `APaginationPages` component and export it, with new documentation pages, examples, and localized translations.
- Feature: Add `TextsAPI` to improve text customization and i18n support in `APaginationPages`.
- Refactor: Rename pagination props for clarity (`countAllRows` -> `totalCount`, `paginationMaxItems` -> `maxPages`), remove `totalRowsCount`, and update related logic, docs, and translations.
- Refactor: Align pagination markup/styles by sharing SCSS variables and simplifying rendering (including removal of `hasRows`).
- Doc/UX: Add `AlohaPaginationItems` helper and refresh pagination demo examples (basic, disabled, max pages, limits per page, short/mode).
- Refactor: Use `null` instead of empty strings in `ATabsContent` and `ATabsTab` render defaults.

## 2.44.0

- Feature: Add `class` and `classMenuSearch` props to `ASelect`, with default values in `ASelectPluginOptions`. Enhance menu class binding to support conditional styling for search functionality.

## 2.43.1

- Feature: `countAllRows` in ATableTopPanel multipleActionActiveSlot

## 2.43.0

-  Feature: Introduce `aSortBy` utility with extended sorting capabilities, including case-insensitive sorting and mixed iteratee support. Add comprehensive test coverage.
-  Feature: Add `aOrderBy` utility for extended ordering functionality with support for case-insensitive sorting, iteratee arrays, mixed orders, nested paths, and additional options. Include comprehensive test coverage.
-  Refactor: Replace `lodash-es` `sortBy` with internal `aSortBy` utility across multiple components for consistency and enhanced functionality
-  Refactor: Replace `lodash-es` `orderBy` with internal `aOrderBy` utility across composition APIs for consistency and extended functionality.

## 2.42.1

- Fixed bug when model is updated outside `AInputCurrency`

## 2.42.0

- Add `onlyMobile` prop to `AMenu` for enhanced mobile-specific behavior support.

## 2.41.5

- Wrap `textSelectAll` and `textDeselectAll` in `ATranslation` for improved localization support in `ASelect`.

## 2.41.4

- Fix `isActionColumnVisible` reference in `SimpleTableAPI` to ensure correct return logic.

## 2.41.3

- Fix `isActionIconVisible` initialization in `SimpleTableAPI` to correctly reference its prop.

## 2.41.2

- Revert to `dompurify` from `isomorphic-dompurify` for simplicity and update related imports and usage in `utils.js`.

## 2.41.1

- Export `DOMPurify` from `utils.js` for enhanced modularity and clarify `isomorphic-dompurify` usage.

## 2.41.0

- Replace `dompurify` with `isomorphic-dompurify` for improved isomorphic compatibility.

## 2.40.0

- Feature: Add `useHtmlIdAsKey` prop to support using `htmlId` instead of index as key for form elements across AForm, AGroup, AFieldset, AModalForm, and related components. Update i18n files with descriptions.

## 2.39.6

- Fix: Update modal responsive widths for large, XL, and XXL variants in SCSS.

## 2.39.5

- Fix: Add optional chaining for `inputRef.value` to safely access DOM properties in InputEventsAPI.
- Fix: Update `getLabelsFromChildren` call to use object destructuring for `children` parameter in LabelsAPI.

## 2.39.4

- Refactor `ATableTd`: simplify ternary expressions for readability and update `ATranslation` prop from `text` to `html`.

## 2.39.3

- CSS Replace `color-adjust` to `print-color-adjust`

## 2.39.2

- Minor fixes: ScrollAPI error, AMenu render

## 2.39.1

- SSR
  - Update `getRemPx` in `ARemPxAPI`: replace `defaultRemPx.value` with static `16` for non-browser environments. 

## 2.39.0

- SSR
  - Refactor mounting logic: introduce `isMounted` state and move `addPopperContainerInBody` calls into `onMounted` lifecycle hook across components for consistent initialization timing. Adjust render methods to account for `isMounted` state. 
  - Integrate `isBrowser` checks into `AMobileAPI`, `ANotification`, `AMenu`, `APageTabTitleAPI`, and `ARemPxAPI` to ensure compatibility with non-browser environments. Update lifecycle hooks for proper rendering and initialization timing.
  - Refactor popper initialization: move `addPopperContainerInBody` calls into `onMounted` lifecycle hook in `ATooltip`, `ADropdown`, and `ASelect` for proper mounting timing.
  - Integrate `isBrowser` checks into `AMobilePlugin` and `ARemPxPlugin` to ensure compatibility with non-browser environments.
  - Refactor browser environment checks: integrate `isBrowser` utility into `autosize`, `utils`, and `utilsDOM` to improve maintainability and consistency.
  - Add `isBrowser` utility function: detect browser environment and export through `index.js`.

## 2.38.1

- Feature: Add `a_fieldset_with_legend` class for fieldsets with labels, enhance collapsible functionality and update related SCSS styles for AFieldset and other components.

## 2.38.0

- Feature: Add `labelTitle` prop support and enhance title behavior in AMultiselectOrdered, ACheckboxLegend, and AFieldset. Update AFieldset styles for responsive legend text and improve collapsible fieldset functionality.

## 2.37.0

- Feature: Add `default` prop support to `ASwitch` and integrate `initDefaultModel` logic. Update documentation, examples, and translations with `PageSwitchDefault` component.

## 2.36.0

- Feature: Add "one_per_group" mode for ASelect component with grouped selection support and update associated documentation, examples, and translations.
- Feature: Enhance PageFilters with "one_per_group" mode support in multiselect, update translations, examples, and logic in ModelValuesAPI for grouped selection handling.

## 2.35.1

- Enhance `ASlider`'s `DataAPI`: refine step value handling with decimal precision and update computed data to ensure accurate values using `toFixed`.

## 2.35.0

- `ASlider`: added vertical slider support with updated styles, orientation logic, and a new example `PageSliderVertical` integrated into the documentation.
- `ASlider`: improved stop rendering logic using `lodash.forEach` and computed positions; added SCSS variables for customizing stops and included a new `PageSliderStops` example in the documentation.
- `ASlider`: implemented full ARIA attribute support via `AriaAttributesAPI` (`aria-valuemin`, `aria-valuemax`, `aria-valuenow`, `aria-valuetext`, `aria-orientation`) to improve accessibility.
- `ASlider`: modularized internal logic by extracting `StopsAPI`, `DataAPI`, `LabelAPI`, `AttributesAPI`, `StylesAPI`, `DragAndDropAPI`, and `TitleAPI` to improve maintainability and clarity.
- `ASlider`: enhanced dragging and keyboard accessibility, added support for `step`, and integrated proper focus management for accessible interactions.
- `Documentation`: added new usage examples to the documentation, including `PageSliderVertical`, `PageSliderStops`, `PageSliderRange`, `PageSliderMinMax`, `PageSliderErrors`, `PageSliderHelpText`, `PageSliderLabelDescription`, and `PageSliderChange`, with accompanying Pug templates, JavaScript content, and i18n keys.

## 2.34.0

- Add gap utilities for spacing, including `.a_gap_*`, `.a_gap_x_*`, and `.a_gap_y_*` classes based on `$a_spacing_values`.
- Migrate `ADatepicker` localization to JSON-based i18n files, remove hardcoded language definitions, and refactor related APIs for improved modularity and maintainability.
- Add `startDate` and `focusStartDate` props to `ADatepicker`
- Add `maxDate` and `minDate` props to `ADatepicker`

## 2.33.4

- Default RemPx value in Plugin

## 2.33.3

- Fixed: Add missing border radius to `.a_modal_footer_actions` for consistent styling

## 2.33.2

- Add `btnCloseIcon` prop to AAlert for configurable close button icon and update associated SCSS

## 2.33.1

- Add `alertParentClassLocal` to `AAlert` component

## 2.33.0

- Add customizable button class props to `AFilterCenter` and `AFilterCenterItem` components, refactor `AFilters` to use `filtersPluginOptions` defaults, and update plugin configuration for button styles.

## 2.32.5

-  Add `classExtra` prop to components for customizable additional classes, update related logic in `AModal`, `AWizard`, and `AModalWizard` components

## 2.32.4

- Refactor: Update AConfirmAPI to use named exports for improved modularity and adjust index.js for updated export structure

## 2.32.3

- Fixed: Add null checks for `aTableRef` and `_previewRef` in `PreviewRightResizeAPI` to improve stability

## 2.32.2

- Fixed: Add defensive checks for `getBoundingClientRect` across components to improve stability when handling DOM elements

## 2.32.1

- Feature: Add `aria-hidden` attribute to divider type in `ADropdownAction` for improved accessibility

## 2.32.0

- Feature: Add `selectRoute` and `multiselectRoute` types to `ARouterLinkConfig`

## 2.31.0

- Feature: Add `useRem` support and adjustments across `ATable` and `ADropdown` components for REM-based scaling

## 2.30.4

- Feature: Add error handling, improved validation, and extended `AValidatedJson` API functionality
- Feature: Extend `AValidatedJson` functionality with `parentHtmlId`, improved error labels, and IdAPI integration

## 2.30.3

- Style: Add support for `border-radius` in ATable preview down styles

## 2.30.2

- Feature: Add `changeFontSize` callback to ARemPxPlugin for dynamic font size updates

## 2.30.1

- Feature: Export `remPx` from ARemPxAPI for enhanced utility

## 2.30.0

- Feature: Add `mobileBreakpoint` ref for better breakpoint management in AMobilePlugin and AMobileAPI

## 2.29.0

- Add `labelDescription` prop across components and examples
- Feature: Add support for `init` and `change` events in `ACarousel` with related documentation and examples

## 2.28.6

- `AValidatedJson` code cleanup

## 2.28.5

- fixed `AValidatedJson`

## 2.28.4

- fixed `AValidatedJson`

## 2.28.3

- Refactor: Update component mappings to include `AValidatedJson` only in `AUiComponents`

## 2.28.2

- Add `AValidatedJson` to `AFieldset` and ´AUiContainerComponents´ for extended component support.

## 2.28.1

- Refactor `ACarousel`: Introduce `ArrowsAPI` to manage arrow visibility logic and update related components for improved reusability and maintainability.

## 2.28.0

- Add component `AValidatedJson`

## 2.27.1

- Fix casing in `ARemPxAPI` export path for consistency with compositionAPI folder structure.

## 2.27.0

- Refactor `SCSS`: Convert all pixel-based units to `rem`
- Refactor `ACarousel`: Introduce rem-based unit mapping for consistent scaling, integrate global `ARemPxAPI`, and update `ACarousel` `SCSS`, composition APIs, and plugins accordingly.

## 2.26.0

- Refactor `ACarousel` controls: introduce `ACarouselControlsIndicator` component, update related indicators handling logic, and add support for nested children and new margin property.

## 2.25.2

- Add `AValidatedJson` list mode functionality with composition API

## 2.25.1

- Added selector-close for AMenu, to set focus on a desired element after the menu close
- Added integerPartMaxLength prop for AInputCurrency to set custom length for integer part of the value
- Minor fixes to AInputCurrency

## 2.25.0

- Add button style groups and translations to `ASelectStyle`, update plugin and documentation

## 2.24.0

- Add new component `ASelectStyle` with docu

## 2.23.0

- Documentation `CSS`: `Text`
- Refactor `ACarousel` styles
- Add `text_line_through` and `text_decoration_none` utilities for text decoration styling
- Add `text_justify` utility for text alignment and responsive breakpoint support in text styles
- Add `text_clamp` utility to support multiline text truncation with CSS clamp technique

## 2.22.0

- Documentation `AElement`
- Add-ons for `ACarousel`
  - `indicators-type`: `squares`
  - `indicatorsAutoLimit`
  - `indicatorsLimit`
  - `indicatorWidth`

## 2.21.5

- Adjust padding-right in `ASelect` dropdown for improved spacing.

## 2.21.4

- Fix toggle behavior in `ASelect` to prevent premature closing when interacting with HTML elements

## 2.21.3

- Fix: ATable, Sorting for columns defect

## 2.21.2

- Refactor badge `SCSS` variables for `.a_badge` to use consistent naming convention

## 2.21.1

- Broken version

## 2.21.0

- Add badge styles, documentation, and localization

## 2.20.0

- Feature: Introduced `pagination.position` (`top`, `bottom`, `y`) for `ATable`

## 2.19.1

- Fix translation in `AErrors`

## 2.19.0

- Translations: `AErrors`, `AAlert`, `APagination`, `AFilters`, `AFormElementBtnClear`

## 2.18.0

- Add Props: `useFlatModel` for `AForm`, `AModalForm`, `AFieldset`, `AGroup`

## 2.17.0

- Add props: `useFlatErrors` for `AForm`, `AModalForm`, `AErrors`, `AFieldset`, `AGroup`

## 2.16.0

- New component: `ACarousel`

## 2.15.0

- Add a new function `getTranslatedAttributes`
- `AModal`: Fix Styles

## 2.14.1

- `ASelectValueCloseable`: Fix in close function

## 2.14.0

- Change Styles for `Errors`, `Legend` and `Fieldset`
- `ALabel`: Fix für `onClick`
- `AErrors`: extension `goTo` function

## 2.13.1

- Add `updateI18nForLanguage` function to `ATranslationAPI`

## 2.13.0

- Add `updateI18n` function to support dynamic `i18n` updates

## 2.12.1

- `ASelect` Fix

## 2.12.0

- Add `ASelectIcon` component

## 2.11.3

- Prioritize data from server for ASelect

## 2.11.2

- Refactor focus handling in `UiAPI`

## 2.11.1

- Add export for `AFilterCenter` component

## 2.11.0

- Add `focusin` and `focusout` event handling to `ARadio` component
- Add `focusin` and `focusout` event handling to `ACheckbox` component
- Add support for `type` prop and `minuteStep` in `ADatepicker`
- Refactor `ADatepicker` format handling with `TypeAPI` integration
- Refactor focus handling in `ADatepicker` components.
- Refactor `APanelYear` to composition API
- Refactor `APanelTime` to composition API

## 2.10.1 

- Fix model update in `AFilters`

## 2.10.0

- Add utility classes for vertical alignment

## 2.9.2

- `ATableTopPanel`: fix `currentMultipleActions`

## 2.9.1

- `AModal`: added "modal inside a modal" feature with proper `z-index` stacking support

## 2.9.0

- Added `.column_offset_right_*` classes to grid utilities for right column offsets with dynamic margin-right
  calculations

## 2.8.4

- `ADatePicker`: Added customizable class prop and fixed `SCSS` indentation

## 2.8.3

- Fix model update in `AFilters`

## 2.8.2

- Fix buttons ids in `ATableTdAction`

## 2.8.1

- Fix `//` in `AHttpAPI` 

## 2.8.0

- New component `AMultiselectOrdered`
- Props `attributesFieldset` for `ACheckbox`, `ARadio`, `AFieldset`, `AMultiselectOrdered`, `ARouterLinkConfig`

## 2.7.3

- `AFilters`: fix `changeModel` functions

## 2.7.2

- `ATemplate`: fix `type` for `modelValue`

## 2.7.1

- `ATemplate`: fix `props`

## 2.7.0

- New component `AFormElement`
- Props `keyDisabledCallback` for `ASelect`, `ACheckbox`, `ARadio`
- Fix in `keyDisabledCallback`

## 2.6.1

- Fix model in AModalForm

## 2.6.0

- Update logic model change in ui-components

## 2.5.0

- readonly for ui-components

## 2.4.1

- `ASelect`: fix `watch` for `url`, `apiSaveId`, `urlParams`

## 2.4.0

- New component `ARouterLinkConfig`
- `ARouterLinkConfig`: Improvements
-  Fix padding for `a_search_highlight`
- `filterJson`: new arguments `isHtml`, `jsonClass`, `tag`
- `filterJson`: fix for `jsonClass`

## 2.3.1

- Fix: import `APopupAPI` and functions

## 2.3.0

- `AModal`: don't close modal if popup opened
- `AAlert`: new props ariaAtomic and role
- `AHttpAPI`: ignoreErrorHandler as function
- `ASelect`: Fixed validator for isExclusiveOptionEnabled.

## 2.2.0

### Enhancements:
- Expanded `ASelect` component by adding three new props:
  - `exclusive-option-label`
  - `exclusive-option-value`
  - `is-exclusive-option-enabled`

### Description:
An exclusive option can be defined as a special choice that, when selected, prevents the selection of any other options or deselects all previously chosen options.

## 2.1.13

- Fix 2 import from moment.js

## 2.1.12

- Fix import from moment.js

## 2.1.11

- Test version

## 2.1.10

- **Fix:** Corrected SCSS import order.

## 2.1.9

- Fixed arguments for `filterSearchHighlight` in CompositionAPI.
- Added documentation for the `ATranslation` component.

## 2.1.8

- **New Exports Added**
  - `UiAPI`, `UIExcludeRenderAttributesAPI`, `UiStyleHideAPI`, `AErrorsText`

## 2.1.7

- **New Exports Added**
  - **ATranslationAPI**
    - `translation`
  - **AMenuButtonToggle**
    - `AMenuButtonToggle_ToggleAPI`

## 2.1.6

- **New Exports Added**
  - **Utils**
    - `dompurify`
    - `sanitize`

## 2.1.5

- **New Export Added**
  - **AFiltersAPI**
    - `AFiltersAPI_additionFilters`

## 2.1.4

- **New Exports Added**
  - **AHttpAPI**
    - `AHttpAPI_abortHttp`
    - `AHttpAPI_API_CONFIG`
    - `AHttpAPI_callHttpRequestAndCheckSavedApi`
    - `AHttpAPI_clearAllApiSaved`
    - `AHttpAPI_clearApiSaved`
    - `AHttpAPI_deleteHttp`
    - `AHttpAPI_getHttp`
    - `AHttpAPI_getListHttp`
    - `AHttpAPI_getOptionsHttp`
    - `AHttpAPI_getUrlParams`
    - `AHttpAPI_patchHttp`
    - `AHttpAPI_postHttp`
    - `AHttpAPI_putHttp`
    - `AHttpAPI_setBaseUrl`
    - `AHttpAPI_setErrorCallbacks`
    - `AHttpAPI_setHeaderParams`
    - `AHttpAPI_setUrlForArray`
    - `AHttpAPI_setUrlWithParams`
  - **AMobileAPI**
    - `AMobileAPI_isMobileWidth`
    - `AMobileAPI_setIsMobileWidth`
  - **ANotificationAPI**
    - `ANotificationAPI_addNotification`
    - `ANotificationAPI_setNotificationTimeout`
  - **APageTabTitleAPI**
    - `APageTabTitleAPI_setBaseTitle` 

## 2.1.3

- New Imports:
  - Added imports for the following components, functions, and constants:
    - Components: `AMenuButtonToggle`, `APlacements`.
    - Functions: `getTranslatedText`, `isPlaceholderTranslate`, `setI18n`, `setLanguage`, `toggleTranslate`, `updateTranslation`
    - Constants: `i18n`, `focusableList`, `focusableSelector`, `AKeyChildren`, `AKeyId`, `AKeyLabel`, `AKeyParent`, `AKeysCode`, `timeTranslationLastChanged`, `isTranslate`.
  - Renamed `i18n` to `i18nAll` for better clarity.

## 2.1.2

- Linting Enhancements:
  - Implemented linting for Vue.js components and codebase using ESLint
- Documentation Updates:
  - Updated configuration and import examples in the documentation.

## 2.1.1

- `AOneCheckbox`: Fixed warnings related to the slot usage.

## 2.1.0

- `AOneCheckbox`: Added new props:
  - `slotName` for customizing slots.
  - `labelAttributes` for configuring additional attributes on labels.

## 2.0.1

- Bug Fix: Added missing `CSS` file to the library.
- New Imports:
  - Functions:
    - `concatTwoStringsWithSpace`, `colorToHex`, `hexToRgb`, `mixBlack`, `mixColor`, `mixWhite`, `rgbToHex`, `sanitizeLocal`, `getUniqueSelector`, `scrollToElement`, `setFocusToElement`, `setFocusToPreviousFocusableElement`, `setFocusToNextFocusableElement`, `toPrecision`.
  - Constants:
    - `focusableList`, `focusableSelector`, `AKeyChildren`, `AKeyId`, `AKeyLabel`, `AKeyParent`, `AKeysCode`.

## 2.0.0

- Major refactoring and expanded documentation.
- Migration Guide:
  - `AMenu2` → `AMenu`: Component renamed, updated CSS classes, and variables.
  - `ATinymce` removed: License change to `GPL-2.0-or-later`.
- Style updates:
  - Fixed `.a_columns_gab_` typo to `.a_columns_gap_`.
  - Integrated `aloha-css` styles into `aloha-vue`.
- Improved import system: Direct import for all components, directives, and plugins.
- Dependency updates for compatibility.

***

## 1.12.2

- ASelect Fix

## 1.12.1

- Prioritize data from server for ASelect

## 1.11.1

- Fix in `keyDisabledCallback`

## 1.11.0

- Props `keyDisabledCallback` for `ASelect`, `ACheckbox`, `ARadio`

## 1.10.1

- `filterJson`: fix for `jsonClass`

## 1.10.0

- `filterJson`: new arguments `isHtml`, `jsonClass`, `tag`

## 1.9.2

- Fix padding for `a_search_highlight`

## 1.9.1

- `ARouterLinkConfig`: Improvements

## 1.9.0

- New component `ARouterLinkConfig`

## 1.8.0

- `AModal`: don't close modal if popup opened

## 1.7.0

- `AAlert`: new props ariaAtomic and role

## 1.6.0

- `AHttpAPI`: ignoreErrorHandler as function

## 1.5.1

- `ASelect`: Fixed validator for isExclusiveOptionEnabled.

## 1.5.0

### Enhancements:
- Expanded `ASelect` component by adding three new props:
  - `exclusive-option-label`
  - `exclusive-option-value`
  - `is-exclusive-option-enabled`

### Description:
An exclusive option can be defined as a special choice that, when selected, prevents the selection of any other options or deselects all previously chosen options.

## 1.4.0

### New Arguments for `filterSearchHighlight`
- `tag`
- `attributes`
- `caseSensitive`
- `isHtml`

## 1.3.1

- `AOneCheckbox`: Fixed warnings related to the slot usage.

## 1.3.0

- `AOneCheckbox`: Added new props:
  - `slotName` for customizing slots.
  - `labelAttributes` for configuring additional attributes on labels.

## 1.2.285

- Minor fix to the `focus` logic in the `AMenu2` component for improved usability and accessibility.

## 1.2.284

- Improved `focus` management for the `AMenu2` component, ensuring better accessibility when the menu is closed.

## 1.2.283

- Fixed the `HTML` structure of the  component to improve accessibility and ensure compliance with accessibility standards.

## 1.2.282

- Fixed the `ATable` component to ensure the `aria-labelledby` attribute is not used when the table has no header, improving accessibility compliance.

## 1.2.281

- Excluded `isConfirm` and `callbackLocal` attributes from the rendering of the `ADropdown` component to improve accessibility.

## 1.2.280

- Excluded `isConfirm` and `callbackLocal` attributes from the rendering of the `AGroupButtonDropdown` component to improve accessibility.

## 1.2.279

- Removed the `disabled` attribute from the `HTML` output of the `ASelect` component to improve accessibility.

## 1.2.278

- Fixed the `disabled` state handling for elements with `type="link"` in the `AElement` component.

## 1.2.277

- Removed the unnecessary `role="button"` attribute from buttons in`AInputCurrency` and `AInputNumber` components.
- Added `title` and `textScreenReader` props for buttons in `AInputCurrency` and `AInputNumber` to enhance accessibility and screen reader support.

## 1.2.276

- Fixed the `aria-describedby` attribute for UI components to ensure proper association with error messages, improving accessibility.

## 1.2.275

- Improved the `AModal` component by managing `z-index` for multiple modal windows, ensuring proper stacking order.

## 1.2.274

- Added translations for the `ARequired` component to support multiple languages.

## 1.2.273

- Added `text-break` `CSS` styling to the `AModal` component to improve text handling and prevent overflow issues.

## 1.2.272

- Fixed input behaviour in AInputCurrency for Mozilla Firefox (Firefox has slightly different event times than Webkit browsers).

## 1.2.271

- Documentation Build: Replaced `Webpack` with `Vite` for building the documentation. 
- Corrected styles for the `ATabs` component when the `isVertical` prop is set to ´true´.

## 1.2.270

- Fixed styling issues for the `ALoading` component when used in the footer of the `AModal` component.

## 1.2.269

- Fixed an issue with the `"select all"` button in the `ASelect` component to ensure it functions correctly.

## 1.2.268

- Enhanced the `AWizard` component to support icons in addition to numbers, providing more flexibility in step representation. Documentation has been updated to include details on this new feature.

## 1.2.267

- Removed the password reveal button for `Edge`

## 1.2.266

- Added support for the `disabled` prop in the `AFieldset` and `AGroup` components. When `disabled` is set to `true` for `AFieldset` or `AGroup`, all child form elements within these components are also `disabled`.

## 1.2.265

- Introduced the `searchInGroup` prop for the `ASelect`, `ARadio`, and `ACheckbox` components. When `searchInGroup` is set to `true`, the internal search functionality includes group names in addition to individual elements, allowing for a broader search scope.

## 1.2.264

- Fixed an issue with the `AMenu2` component where the menu did not close upon pressing the `'Esc'` key.

## 1.2.263

- Enhanced accessibility for the `AMenu2` component by adding the `aria-labelledby` attribute to improve screen reader support for menu reading.

## 1.2.262

- Improved `accessibility` for the `AMenu2` component on mobile devices, where the menu functions as a modal window. Relevant accessibility attributes have been added to support this functionality.
- Enhanced the `AMenu2` component's `accessibility` on mobile by implementing focus trapping within the menu when it is open. The menu now also closes upon pressing the `'Esc'` key.

## 1.2.261

- Added a new slot, `formPrependAfterRequired`, to the `AForm` component

## 1.2.260

- Added the `autocomplete` prop to form elements, enabling `autocomplete` functionality. Also included support for `placeholders` where applicable.

## 1.2.259

- Added a new field, `classHeaderParent`, for elements within the `columns` array prop in the `ATable` component, allowing for additional customization of header parent classes.

## 1.2.258

- Fixed an issue with `computePosition` when using the `floating-ui` library
- Resolved a bug in the `AInput` component for `type='color'`

## 1.2.257

- Implemented a `debounce` function for `ResizeObserver` in components to address intermittent errors related to resize events.

## 1.2.256

- Expanded accessibility attributes for the `AFieldset`, `ACheckbox` and `ARadio` components to improve screen reader support.
- Added translations for the documentation of the `AModal` component.

## 1.2.255

- Enhanced accessibility for the `APagination` component, improving its support for screen readers

## 1.2.254

- Made structural adjustments to the templates of `AInputCurrency` and `AInputNumber` components and added new CSS classes for improved styling and layout consistency

## 1.2.253

- Applied `font-weight: bolder` styling to labels in the `ALabel` component when `isLabelFloat` is set to `false`.

## 1.2.252

- Introduced new props and made changes to enhance accessibility for the `AModal` component, improving its usability with screen readers and assistive technologies.

## 1.2.251

- `ATooltip`: Added the `withoutAriaDescribedby` prop for more flexible ARIA descriptions.
- `FilterList`: Introduced a new `lastSeparator` parameter in the `filterList` function, with documentation updates.
- `AGroup`: Refactored the component and added the first part of its documentation.
- Menu Sorting: Adjusted the order of links in the documentation menu.
- `ATabs` Fixes: Applied CSS, HTML, and disabled state fixes to improve component styling and functionality.
- `AFieldset`: Renamed the ´classColumn´ prop to ´classColumnDefault´ for a consistent structure among form elements.
- Accessibility Extensions: Added ´inheritAttrs: false´ to form element components to enhance accessibility customization.
- ´ATabs´ Documentation: Added parts 3 and 4 of the ´ATabs´ component documentation.

## 1.2.250

- ´AHttpAPI´: Fixed the ´postHttp´ function by adding the ´urlBase´ argument.
- ´ATabs´ Documentation: Added parts 1 and 2 of the ´ATabs´ component documentation.
- ´ATabs´ Refactoring: Expanded the ´ATabs´ component with new props and additional functionality.
- ´ALoading´ Documentation and Refactoring: Refactored the ´ALoading´ component and provided full documentation.
- ´ASpinner´ Documentation: Documented the ´ASpinner´ component and added translations.
- ´ACloak´ Documentation: Added documentation and translations for the ´ACloak´ component.
- ´AFieldset´ Documentation and Refactoring: Documented the ´AFieldset´ component with structural improvements.
- ´ATemplate´ Documentation: Added complete documentation for the ´ATemplate´ component.
- ´label-screen-reader´ Fixes and Documentation: Introduced the ´label-screen-reader´ prop for form elements and added corresponding documentation.

## 1.2.249

- Added the ´modalStyle´ prop to the ´AModal` component, allowing for additional style customization. Documentation has been updated to include details on this new prop.

## 1.2.248

- Added support for custom HTML attributes to the `AModal` component

## 1.2.247

- Added the ´minHeightBody´ prop to set a minimum height for the ´ATinymce´ editor body
- Updated the context menu functionality within the ´ATinymce´ component for improved contextual behavior

## 1.2.246

- Enhanced the ´rowClass´ prop in the ´ATable´ component by adding a level argument for cases where ´rowClass´ is a function, allowing for more granular row styling based on hierarchy or depth

## 1.2.245

- Added the ´isTreeCollapsible´ and ´isTreeOpened´ props to the ´ATable´ component, enabling collapsible tree functionality and control over the initial open state of tree nodes.
