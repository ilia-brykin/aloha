import {
  ref,
} from "vue";

import AlohaExample from "../../../global/components/AlohaExample/AlohaExample.vue";
import AlohaPage from "../../../global/components/AlohaPage/AlohaPage.vue";
import AlohaTableProps from "../../../global/components/AlohaTableProps/AlohaTableProps.vue";
import {
  ACard,
  ASkeletonItem,
} from "aloha-vue";

export default {
  name: "PageCard",
  components: {
    ACard,
    AlohaExample,
    AlohaPage,
    AlohaTableProps,
    ASkeletonItem,
  },
  setup() {
    const loading = ref(true);
    const disabled = ref(true);
    const actionCount = ref(0);
    const cardClickCount = ref(0);
    const editClickCount = ref(0);
    const codeClick = `<a-card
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
<p>Card activations: {{ cardClickCount }}; Edit clicks: {{ editClickCount }}</p>`;
    const codeClickJs = `import { ref } from "vue";
const cardClickCount = ref(0);
const editClickCount = ref(0);

// For links, the click event can also cancel navigation:
const onCardClick = ({ $event }) => {
  $event.preventDefault();
};`;
    const codeLoading = `<button type="button" @click="loading = !loading">Toggle loading</button>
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
<a-card :is-loading="true" :skeleton="false" loading-text="Fetching projects" />`;
    const codeLoadingJs = `import { ref } from "vue";
const loading = ref(true);`;
    const codeSkeleton = `<a-card :is-loading="true" :skeleton="{ count: 2 }">
  <template #skeleton="{ index }">
    <a-skeleton-item variant="heading" :width="index ? '50%' : '70%'" />
    <a-skeleton-item class="a_mt_2" />
  </template>
</a-card>`;
    const codeLinks = `<a-card header-text="Projects" header-tag="h2" href="https://example.com/projects" target="_blank">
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
</a-card>`;
    const codeDisabled = `<button type="button" @click="disabled = !disabled">Toggle disabled</button>
<a-card :is-disabled="disabled" header-text="Project" href="/projects">
  <template #actions><button type="button">Edit</button></template>
  <label>Project name <input type="text" /></label>
</a-card>`;
    const codeDisabledJs = `import { ref } from "vue";
const disabled = ref(true);`;
    const codeUndivided = `<a-card :is-divided="false" header-text="Portfolio" header-tag="h2">
  <p class="a_mb_0">Content without separator lines.</p>
  <template #footer>Updated today</template>
</a-card>`;
    const codeSections = `<a-card header-text="Header only" header-tag="h2" />

<a-card>Body only</a-card>

<a-card>
  <template #footer>Footer only</template>
</a-card>

<a-card header-text="Header and footer" header-tag="h2">
  <template #footer>No empty body or double separator.</template>
</a-card>`;
    const codeBasic = `<a-card header-text="Portfolio" header-tag="h2">
  <p class="a_mb_0">Applications selected for the next round.</p>
</a-card>`;
    const codeClasses = `<a-card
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
</a-card>`;
    const codeSlots = `<a-card header-text="Decision draft" header-tag="h2">
  <template #actions>
    <button class="a_btn a_btn_secondary" type="button">Edit</button>
  </template>
  <p class="a_mb_0">Funding of 18,000 € for the project.</p>
  <template #footer>Review by a second person is required.</template>
</a-card>`;
    const codeHeader = `<a-card class="a_shadow_md">
  <template #header>
    <h2 class="a_fs_5 a_m_0">Budget <small>2026</small></h2>
  </template>
  <p class="a_mb_0">1.33 of 2.0 million € allocated.</p>
</a-card>`;
    const dataProps = [
      { name: "is-loading", type: "Boolean", default: "false", description: "Replace the body with a loading indicator and set aria-busy. Navigation and header/footer actions are blocked while loading." },
      { name: "skeleton", type: "Boolean / Object", default: "true", plugin: true, description: "Loading appearance: true shows a skeleton (title: false, rows: 3), false shows a spinner. An object configures ASkeleton: rows, title, avatar, count, animated, rowHeight, throttle and text. is-loading controls loading even if the object sets loading: false. Has no effect when is-loading is false." },
      { name: "loading-text", type: "String", default: "\"_A_LOADING_LOADING_\"", plugin: true, description: "Translated loading announcement for the skeleton or spinner. skeleton.text can override it for the skeleton." },
      { name: "is-disabled", type: "Boolean", default: "false", description: "Set aria-disabled and inert on the whole card. Slotted fields and actions cannot receive focus or user interaction; navigation is blocked. The card keeps its content." },
      { name: "href", type: "String", description: "Makes the whole card clickable as a native link, including the header, body, footer and padding. Uses a covering link so slotted buttons, fields and other links stay independent." },
      { name: "to", type: "String / Object", description: "Vue Router destination for the whole card; requires RouterLink registration. Takes precedence over href." },
      { name: "target", type: "String", description: "Target of the card link. _blank adds rel=noopener noreferrer." },
      { name: "link-text", type: "String", description: "Accessible label of the whole-card link (translated). Falls back to header-text, aria-label, then the URL or route path/name. Set a meaningful link-text for body-only cards or custom header slots; it does not create a visible title." },
      { name: "is-divided", type: "Boolean", default: "true", plugin: true, description: "Show separator lines between adjacent sections. Set to false to hide the lines while keeping the outer border, backgrounds and padding." },
      { name: "tag", type: "String", default: "\"div\"", plugin: true, description: "Root HTML tag, e.g. div, section or article. Give a section an accessible name with aria-label or aria-labelledby." },
      { name: "header-text", type: "String", description: "Visible title text or translation key. The header slot takes precedence over the visible title; whole-card navigation remains active." },
      { name: "header-tag", type: "String", default: "\"p\"", plugin: true, description: "Tag of the title. Choose h2–h6 to match the page heading hierarchy." },
      { name: "always-translate", type: "Boolean", description: "Always translate the title, even when it does not follow the translation key format." },
      { name: "extra", type: "Object", description: "Values for placeholders in the translated title." },
      { name: "header-class", type: "String / Array / Object", plugin: true, description: "Additional classes on the header container. Preserves the built-in layout classes; accepts Vue class binding syntax." },
      { name: "body-class", type: "String / Array / Object", plugin: true, description: "Additional classes on the body. Use a_p_0 for content such as a table that supplies its own spacing." },
      { name: "footer-class", type: "String / Array / Object", plugin: true, description: "Additional classes on the optional footer. Does not create a footer without the footer slot." },
      { name: "actions-class", type: "String / Array / Object", plugin: true, description: "Additional classes on the actions container. Does not create actions without the actions slot." },
    ];
    const dataSlots = [
      { name: "default", description: "Optional card body: text, forms, lists or other components. Omitted when the slot is empty (including v-if comments and whitespace)." },
      { name: "header", description: "Custom header content replacing header-text. Supply your own heading." },
      { name: "actions", description: "Buttons or links beside the header. Also works without a title." },
      { name: "footer", description: "Optional footer below the body." },
      { name: "skeleton", description: "Custom skeleton layout inside ASkeleton while is-loading is true and skeleton is enabled. Receives { index } for each repetition. Use ASkeletonItem for placeholder shapes." },
    ];
    const dataEvents = [
      { name: "click", description: "Payload: { props, $event }, matching AButton/ALink. Emitted once when the card surface or covering link is activated, including keyboard activation. Nested controls and nested cards do not activate the outer card. Loading and disabled cards do not emit. Call $event.preventDefault() from the payload to cancel link navigation." },
    ];
    return {
      actionCount,
      cardClickCount,
      codeBasic,
      codeClasses,
      codeClick,
      codeClickJs,
      codeDisabled,
      codeDisabledJs,
      codeHeader,
      codeLinks,
      codeLoading,
      codeLoadingJs,
      codeSections,
      codeSkeleton,
      codeSlots,
      codeUndivided,
      dataEvents,
      dataProps,
      dataSlots,
      disabled,
      editClickCount,
      loading,
    };
  },
};
