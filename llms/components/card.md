# ACard

ACard groups a title and content in a card, with optional header actions and a footer. Its styles use the current theme colors, including dark themes.

## Title and content

```html
<a-card header-text="Portfolio" header-tag="h2">
  <p class="a_mb_0">Applications selected for the next round.</p>
</a-card>
```

## Actions and footer

```html
<a-card header-text="Decision draft" header-tag="h2">
  <template #actions>
    <button class="a_btn a_btn_secondary" type="button">Edit</button>
  </template>
  <p class="a_mb_0">Funding of 18,000 € for the project.</p>
  <template #footer>Review by a second person is required.</template>
</a-card>
```

## Custom header and styles

```html
<a-card class="a_shadow_md">
  <template #header>
    <h2 class="a_fs_5 a_m_0">Budget <small>2026</small></h2>
  </template>
  <p class="a_mb_0">1.33 of 2.0 million € allocated.</p>
</a-card>
```

## Root tag and section classes

```html
<a-card
  tag="section"
  aria-label="Applications"
  header-text="Applications"
  header-tag="h2"
  header-class="a_bg_primary_subtle"
  body-class="a_p_0"
  footer-class="a_text_right"
  actions-class="a_ml_auto"
>
  <template #actions>
    <button class="a_btn a_btn_secondary" type="button">Add</button>
  </template>
  <ul class="a_my_3"><li>Project Aloha</li><li>Community garden</li></ul>
  <template #footer>2 applications</template>
</a-card>
```

## Without separator lines

```html
<a-card :is-divided="false" header-text="Portfolio" header-tag="h2">
  <p class="a_mb_0">Content without separator lines.</p>
  <template #footer>Updated today</template>
</a-card>
```

## Optional sections

Each section is optional. Only populated sections are rendered; the first and last sections keep their rounded corners. A header next to a footer gets one separator. Empty conditional slots do not leave padding behind.

```html
<a-card header-text="Header only" header-tag="h2" />

<a-card>Body only</a-card>

<a-card>
  <template #footer>Footer only</template>
</a-card>

<a-card header-text="Header and footer" header-tag="h2">
  <template #footer>No empty body or double separator.</template>
</a-card>
```

## Loading and skeleton settings

is-loading controls loading. Configure skeleton with the props of ASkeleton or set it to false for a spinner. The body is replaced during loading; header and footer remain visible with their actions blocked.

```html
<button type="button" @click="loading = !loading">Toggle loading</button>
<a-card
  header-text="Projects"
  header-tag="h2"
  :is-loading="loading"
  :skeleton="{ rows: 4, avatar: true, animated: false }"
  loading-text="Fetching projects"
>
  Projects have loaded.
</a-card>

<!-- Use a spinner instead -->
<a-card :is-loading="true" :skeleton="false" loading-text="Fetching projects" />
```

```js
import { ref } from "vue";
const loading = ref(true);
```

## Custom skeleton layout

```html
<a-card :is-loading="true" :skeleton="{ count: 2 }">
  <template #skeleton="{ index }">
    <a-skeleton-item variant="heading" :width="index ? '50%' : '70%'" />
    <a-skeleton-item class="a_mt_2" />
  </template>
</a-card>
```

## Whole-card links

href and to make the entire card clickable, including its padding. The link supports Tab, Enter, modified clicks and opening in a new tab. Buttons, fields and other links inside remain independent. With both props, to wins. Custom header slots and body-only or footer-only cards also support navigation; use link-text for an accessible label.

```html
<a-card header-text="Projects" header-tag="h2" href="https://example.com/projects" target="_blank">
  Click anywhere on this card to open the external link.
</a-card>
<a-card header-text="Buttons documentation" :to="{ name: 'PageButton' }">
  The whole card is a Vue Router link.
</a-card>
<a-card href="/projects" link-text="Open projects">
  Body-only card: no title is needed.
</a-card>
<a-card href="/projects" link-text="Open projects">
  <template #header><h2 class="a_m_0 a_fs_5">Custom header</h2></template>
  The custom header also belongs to the clickable card.
</a-card>
```

## Click event and keyboard actions

For a card without href/to, add tabindex=0 and handle click. The card gets role=button and supports Enter and Space; repeated keydown does not repeat the action. Nested controls keep their own click behavior. For linked cards, tabindex is passed to the covering link, keeping a single tab stop.

```html
<a-card
  tabindex="0"
  header-text="Project actions"
  header-tag="h2"
  @click="cardClickCount++"
>
  Click the card, or focus it and press Enter or Space.
  <template #actions>
    <button type="button" @click="editClickCount++">Edit</button>
  </template>
</a-card>
<p>Card activations: {{ cardClickCount }}; Edit clicks: {{ editClickCount }}</p>
```

```js
import { ref } from "vue";
const cardClickCount = ref(0);
const editClickCount = ref(0);

// For links, the click event can also cancel navigation:
const onCardClick = ({ $event }) => {
  $event.preventDefault();
};
```

Linked cards and cards with a numeric tabindex have hover and keyboard-focus styling. Static informational cards have no hover treatment. Loading and disabled cards do not activate or show interactive hover styling. Customize --a_card_hover_bg, --a_card_hover_header_bg and --a_card_hover_border_color to match your theme. Native button cards keep native keyboard behavior.

## Disabled card

The disabled card is inert: card navigation, slotted buttons and form controls cannot be activated or focused.

```html
<button type="button" @click="disabled = !disabled">Toggle disabled</button>
<a-card :is-disabled="disabled" header-text="Project" href="/projects">
  <template #actions><button type="button">Edit</button></template>
  <label>Project name <input type="text" /></label>
</a-card>
```

```js
import { ref } from "vue";
const disabled = ref(true);
```

Use utility classes for shadows, border colors and height (a_shadow_md, a_border_primary_subtle, a_height_100). Set is-divided to false to remove internal lines; the outer border stays visible. For a seamless dashboard card, also set --a_card_header_bg: transparent. All a_card CSS variables apply to ACard. Native attributes, classes and listeners are passed to the root element. Configure default appearance with AComponentsPlugin.

## Props

| name | type | default | required | description |
| --- | --- | --- | --- | --- |
| is-loading | Boolean | false |  | Replace the body with a loading indicator and set aria-busy. Navigation and header/footer actions are blocked while loading. |
| skeleton | Boolean / Object | true |  | Loading appearance: true shows a skeleton (title: false, rows: 3), false shows a spinner. An object configures ASkeleton: rows, title, avatar, count, animated, rowHeight, throttle and text. is-loading controls loading even if the object sets loading: false. Has no effect when is-loading is false. |
| loading-text | String | "_A_LOADING_LOADING_" |  | Translated loading announcement for the skeleton or spinner. skeleton.text can override it for the skeleton. |
| is-disabled | Boolean | false |  | Set aria-disabled and inert on the whole card. Slotted fields and actions cannot receive focus or user interaction; navigation is blocked. The card keeps its content. |
| href | String |  |  | Makes the whole card clickable as a native link, including the header, body, footer and padding. Uses a covering link so slotted buttons, fields and other links stay independent. |
| to | String / Object |  |  | Vue Router destination for the whole card; requires RouterLink registration. Takes precedence over href. |
| target | String |  |  | Target of the card link. _blank adds rel=noopener noreferrer. |
| link-text | String |  |  | Accessible label of the whole-card link (translated). Falls back to header-text, aria-label, then the URL or route path/name. Set a meaningful link-text for body-only cards or custom header slots; it does not create a visible title. |
| is-divided | Boolean | true |  | Show separator lines between adjacent sections. Set to false to hide the lines while keeping the outer border, backgrounds and padding. |
| tag | String | "div" |  | Root HTML tag, e.g. div, section or article. Give a section an accessible name with aria-label or aria-labelledby. |
| header-text | String |  |  | Visible title text or translation key. The header slot takes precedence over the visible title; whole-card navigation remains active. |
| header-tag | String | "p" |  | Tag of the title. Choose h2–h6 to match the page heading hierarchy. |
| always-translate | Boolean |  |  | Always translate the title, even when it does not follow the translation key format. |
| extra | Object |  |  | Values for placeholders in the translated title. |
| header-class | String / Array / Object |  |  | Additional classes on the header container. Preserves the built-in layout classes; accepts Vue class binding syntax. |
| body-class | String / Array / Object |  |  | Additional classes on the body. Use a_p_0 for content such as a table that supplies its own spacing. |
| footer-class | String / Array / Object |  |  | Additional classes on the optional footer. Does not create a footer without the footer slot. |
| actions-class | String / Array / Object |  |  | Additional classes on the actions container. Does not create actions without the actions slot. |

## Slots

| name | description |
| --- | --- |
| default | Optional card body: text, forms, lists or other components. Omitted when the slot is empty (including v-if comments and whitespace). |
| header | Custom header content replacing header-text. Supply your own heading. |
| actions | Buttons or links beside the header. Also works without a title. |
| footer | Optional footer below the body. |
| skeleton | Custom skeleton layout inside ASkeleton while is-loading is true and skeleton is enabled. Receives { index } for each repetition. Use ASkeletonItem for placeholder shapes. |

## Events

| name | description |
| --- | --- |
| click | Payload: { props, $event }, matching AButton/ALink. Emitted once when the card surface or covering link is activated, including keyboard activation. Nested controls and nested cards do not activate the outer card. Loading and disabled cards do not emit. Call $event.preventDefault() from the payload to cancel link navigation. |

## CSS variables (`scss/components/ACard.scss`)

| name | value | description |
| --- | --- | --- |
| `--a_card_padding_x` |  | Horizontal padding of all parts. |
| `--a_card_padding_y` |  | Vertical padding of the body. |
| `--a_card_header_padding_y` |  | Vertical padding of the header and the footer. |
| `--a_card_color` |  | Text color. |
| `--a_card_bg` |  | Background. |
| `--a_card_border_width` |  | Width of the outer border and default width of the section separators. |
| `--a_card_separator_width` |  | Width of the lines between adjacent sections, independent of the outer border. Set to 0px to hide the lines. |
| `--a_card_border_color` |  | Border color. The classes .a_border_{color} and .a_border_{color}_subtle also work. |
| `--a_card_border_radius` |  | Corner radius. |
| `--a_card_shadow` |  | Shadow. The classes .a_shadow_sm / _md / _lg also work. |
| `--a_card_header_bg` |  | Background of the header and the footer. |
| `--a_card_header_font_weight` |  | Font weight of the header. |
| `--a_card_title_font_size` |  | Font size of the generated title. |
| `--a_card_disabled_opacity` |  | Opacity of a disabled card. |
| `--a_card_loading_min_height` |  | Minimum height of the spinner area when skeleton is false. |
| `--a_card_hover_bg` |  | Body background on hover and keyboard focus for interactive cards. |
| `--a_card_hover_header_bg` |  | Header and footer background on hover and keyboard focus for interactive cards. |
| `--a_card_hover_border_color` |  | Border color on hover and keyboard focus for interactive cards. |
