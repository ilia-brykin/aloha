# AModal (Modal Window)

AModal is a component that enables the implementation of modal windows. It provides a multitude of customization options, including various parameters for content, button behavior, visibility controls, and size adjustments. With customizable slots for header, body, and footer, it allows for flexible styling of modal windows for various use cases.

The modal has `role="dialog"` and `aria-modal="true"`, its name is the header. When it opens, the focus goes to the first element (or to `focus-start-id`), Tab stays in the modal and the rest of the page is `inert`: not reachable with the mouse or the virtual cursor of a screen reader. Escape closes the top modal. After closing, the focus goes back to the element that opened the modal (or to `selector-close-ids`).

## Basic usage

*props: `close`, `header-text`*

```html
<a-button
  id="btn_modal_basic"
  class="a_btn a_btn_primary"
  text="_A_MODAL_PAGE_BTN_OPEN_MODAL_"
  @click="openModal"
></a-button>

<a-modal
  v-if="isModalVisible"
  selector-close-ids="btn_modal_basic"
  header-text="Aloha"
  :close="closeModal"
></a-modal>
```

```js
import {
  ref,
} from "vue";

import { 
  AButton,
  AModal,
} from "aloha-vue";
    
export default {
  name: "PageModalBasic",
  components: {
    AButton,
    AModal,
  },
  setup() {
    const isModalVisible = ref(undefined);

    const openModal = () => {
      isModalVisible.value = true;
    };

    const closeModal = () => {
      isModalVisible.value = false;
    };

    return {
      closeModal,
      isModalVisible,
      openModal,
    };
  },
};
```

## Using **body-html**

The **body-html** prop is used to display custom HTML content in the modal window.

*props: `body-html`*

```html
<a-button
  id="btn_modal_body_html"
  class="a_btn a_btn_primary"
  text="_A_MODAL_PAGE_BTN_OPEN_MODAL_"
  @click="openModal"
></a-button>

<a-modal
  v-if="isModalVisible"
  selector-close-ids="btn_modal_body_html"
  header-text="Aloha"
  :body-html="bodyHtml"
  :close="closeModal"
></a-modal>
```

```js
import {
  ref,
} from "vue";

import { 
  AButton,
  AModal,
} from "aloha-vue";
    
export default {
  name: "PageModalBodyHtml",
  components: {
    AButton,
    AModal,
  },
  setup() {
    const isModalVisible = ref(undefined);
    const bodyHtml = `<ul>
      <li>Lorem ipsum dolor sit amet, consectetuer adipiscing elit.</li>
      <li>Aliquam tincidunt mauris eu risus.</li>
      <li>Vestibulum auctor dapibus neque.</li>
    </ul>`;

    const openModal = () => {
      isModalVisible.value = true;
    };

    const closeModal = () => {
      isModalVisible.value = false;
    };

    return {
      bodyHtml,
      closeModal,
      isModalVisible,
      openModal,
    };
  },
};
```

## Customizing the Close Button

This example demonstrates various options for customizing the close button.

Here, the props **close-button-attributes**, **close-button-class**, **close-button-id**, and **close-button-text** are used to customize the close button. The close button is given a custom text tag, custom classes, and a custom ID, and the button text is loaded from a translation file.

*props: `close-button-attributes`, `close-button-class`, `close-button-id`, `close-button-text`*

```html
<a-button
  id="btn_modal_close_button"
  class="a_btn a_btn_primary"
  text="_A_MODAL_PAGE_BTN_OPEN_MODAL_"
  @click="openModal"
></a-button>

<a-modal
  v-if="isModalVisible"
  selector-close-ids="btn_modal_close_button"
  header-text="Aloha"
  :close="closeModal"
  :close-button-attributes="{ textTag: 'strong' }"
  close-button-class="a_btn a_btn_danger"
  close-button-id="btn_close"
  close-button-text="_A_MODAL_PAGE_BTN_CLOSE_"
></a-modal>
```

```js
import {
  ref,
} from "vue";

import { 
  AButton,
  AModal,
} from "aloha-vue";
    
export default {
  name: "PageModalCloseButton",
  components: {
    AButton,
    AModal,
  },
  setup() {
    const isModalVisible = ref(undefined);
    
    const openModal = () => {
      isModalVisible.value = true;
    };

    const closeModal = () => {
      isModalVisible.value = false;
    };

    return {
      closeModal,
      isModalVisible,
      openModal,
    };
  },
};
```

## Modal Window with Sticky Footer

Example of a modal window with a footer fixed at the bottom that remains in place as the content scrolls.

*props: `is-footer-sticky`*

```html
<a-button
  id="btn_modal_footer_sticky"
  class="a_btn a_btn_primary"
  text="_A_MODAL_PAGE_BTN_OPEN_MODAL_"
  @click="openModal"
></a-button>

<a-modal
  v-if="isModalVisible"
  selector-close-ids="btn_modal_footer_sticky"
  :body-html="bodyHtml"
  :close="closeModal"
  :is-footer-sticky="true"
  header-text="Aloha"
></a-modal>
```

```js
import {
  ref,
} from "vue";

import { 
  AButton,
  AModal,
} from "aloha-vue";
    
export default {
  name: "PageModalFooterSticky",
  components: {
    AButton,
    AModal,
  },
  setup() {
    const isModalVisible = ref(undefined);
    const bodyHtml = `<ul>
      <li>1</li>
      <li>2</li>
      <li>3</li>
      <li>4</li>
      <li>5</li>
      <li>6</li>
      <li>7</li>
      <li>8</li>
      <li>9</li>
      <li>10</li>
      <li>11</li>
      <li>12</li>
      <li>13</li>
      <li>14</li>
      <li>15</li>
      <li>16</li>
      <li>17</li>
      <li>18</li>
      <li>19</li>
      <li>20</li>
      <li>21</li>
      <li>22</li>
      <li>23</li>
      <li>24</li>
      <li>25</li>
      <li>26</li>
      <li>27</li>
      <li>28</li>
      <li>29</li>
      <li>30</li>
      <li>31</li>
      <li>32</li>
      <li>33</li>
      <li>34</li>
      <li>35</li>
      <li>36</li>
      <li>37</li>
      <li>38</li>
      <li>39</li>
      <li>40</li>
    </ul>`;

    const openModal = () => {
      isModalVisible.value = true;
    };

    const closeModal = () => {
      isModalVisible.value = false;
    };

    return {
      bodyHtml,
      closeModal,
      isModalVisible,
      openModal,
    };
  },
};
```

## Customizing the Save Button

This example demonstrates various options for customizing the save button.

Here, the props **save**, **save-button-attributes**, **save-button-class**, and **save-button-id** are used to customize the save button. The save button is given a custom text tag, custom classes, and a custom ID.

*props: `save`, `save-button-attributes`, `save-button-class`, `save-button-id`, `save-button-text`*

```html
<a-button
  id="btn_modal_save_button"
  class="a_btn a_btn_primary"
  text="_A_MODAL_PAGE_BTN_OPEN_MODAL_"
  @click="openModal"
></a-button>

<a-modal
  v-if="isModalVisible"
  selector-close-ids="btn_modal_save_button"
  header-text="Aloha"
  :close="closeModal"
  :save="saveModal"
  :save-button-attributes="{ textTag: 'strong' }"
  save-button-class="a_btn a_btn_success"
  save-button-id="btn_save"
></a-modal>
```

```js
import {
  ref,
} from "vue";

import { 
  AButton,
  AModal,
} from "aloha-vue";
    
export default {
  name: "PageModalSaveButton",
  components: {
    AButton,
    AModal,
  },
  setup() {
    const isModalVisible = ref(undefined);
    
    const openModal = () => {
      isModalVisible.value = true;
    };

    const closeModal = () => {
      isModalVisible.value = false;
    };
    
    const saveModal = () => {
      console.log("saveModal");
      closeModal();
    };

    return {
      closeModal,
      isModalVisible,
      openModal,
      saveModal,
    };
  },
};
```

## Focus after closing

Without `selector-close-ids` the focus goes back to the button that opened the modal. `selector-close-ids` is only needed when the focus should go to another element, e.g. because the button is gone after the action.

*props: `selector-close-ids`*

```html
<a-button
  id="btn_modal_focus_return"
  class="a_btn a_btn_primary"
  text="_A_MODAL_PAGE_BTN_OPEN_MODAL_"
  @click="openModal"
/>

<a-modal
  v-if="isModalVisible"
  :close="closeModal"
  header-text="Aloha"
  body-html="_A_MODAL_EXAMPLE_FOCUS_RETURN_BODY_"
/>
```

```js
import {
  ref,
} from "vue";

import {
  AButton,
  AModal,
} from "aloha-vue";

export default {
  components: {
    AButton,
    AModal,
  },
  setup() {
    const isModalVisible = ref(false);

    const openModal = () => {
      isModalVisible.value = true;
    };

    const closeModal = () => {
      isModalVisible.value = false;
    };

    return {
      closeModal,
      isModalVisible,
      openModal,
    };
  },
};
```

## Focus at the start

`focus-start-id` puts the focus on an element of the modal when it opens, here on "Continue". `use-focus-on-start` false does not move the focus.

*props: `focus-start-id`, `use-focus-on-start`*

```html
<a-button
  id="btn_modal_focus_start"
  class="a_btn a_btn_primary"
  text="_A_MODAL_PAGE_BTN_OPEN_MODAL_"
  @click="openModal"
/>

<a-modal
  v-if="isModalVisible"
  :close="closeModal"
  header-text="Aloha"
  focus-start-id="btn_modal_focus_start_continue"
>
  <template v-slot:modalBody>
    <a-translation
      tag="p"
      text="_A_MODAL_EXAMPLE_FOCUS_START_BODY_"
    />
    <a-button
      class="a_btn a_btn_secondary a_mr_2"
      text="_A_MODAL_EXAMPLE_BACK_"
    />
    <a-button
      id="btn_modal_focus_start_continue"
      class="a_btn a_btn_primary"
      text="_A_MODAL_EXAMPLE_CONTINUE_"
    />
  </template>
</a-modal>
```

```js
import {
  ref,
} from "vue";

import {
  AButton,
  AModal,
  ATranslation,
} from "aloha-vue";

export default {
  components: {
    AButton,
    AModal,
    ATranslation,
  },
  setup() {
    const isModalVisible = ref(false);

    const openModal = () => {
      isModalVisible.value = true;
    };

    const closeModal = () => {
      isModalVisible.value = false;
    };

    return {
      closeModal,
      isModalVisible,
      openModal,
    };
  },
};
```

## Using **selector-close** for Focus

This example demonstrates the use of **selector-close** to set focus on specific elements after closing the modal.

Focus is set to the elements with IDs 'btn_aloha' and 'btn_open_modal' after closing the modal. This helps to maintain focus in the browser.

*props: `selector-close`*

```html
<a-button
  id="btn_open_modal"
  class="a_btn a_btn_primary"
  text="_A_MODAL_PAGE_BTN_OPEN_MODAL_"
  @click="openModal"
></a-button>

<a-modal
  v-if="isModalVisible"
  header-text="Aloha"
  :close="closeModal"
  :selector-close="['#btn_aloha', '#btn_open_modal']"
></a-modal>
```

```js
import {
  ref,
} from "vue";

import { 
  AButton,
  AModal,
} from "aloha-vue";
    
export default {
  name: "PageModalSelectorClose",
  components: {
    AButton,
    AModal,
  },
  setup() {
    const isModalVisible = ref(undefined);
    
    const openModal = () => {
      isModalVisible.value = true;
    };

    const closeModal = () => {
      isModalVisible.value = false;
    };

    return {
      closeModal,
      isModalVisible,
      openModal,
    };
  },
};
```

## Using **selector-close-ids** for Focus

This example demonstrates the use of **selector-close-ids** to set focus on specific elements with IDs after closing the modal.

Focus is set to the elements with IDs 'btn_aloha' and 'btn_open_modal_id' after closing the modal. This helps to maintain focus in the browser.

*props: `selector-close-ids`*

```html
<a-button
  id="btn_open_modal_id"
  class="a_btn a_btn_primary"
  text="_A_MODAL_PAGE_BTN_OPEN_MODAL_"
  @click="openModal"
></a-button>

<a-modal
  v-if="isModalVisible"
  header-text="Aloha"
  :close="closeModal"
  :selector-close-ids="['btn_aloha', 'btn_open_modal_id']"
></a-modal>
```

```js
import {
  ref,
} from "vue";

import { 
  AButton,
  AModal,
} from "aloha-vue";
    
export default {
  name: "PageModalSelectorCloseIds",
  components: {
    AButton,
    AModal,
  },
  setup() {
    const isModalVisible = ref(undefined);
    
    const openModal = () => {
      isModalVisible.value = true;
    };

    const closeModal = () => {
      isModalVisible.value = false;
    };

    return {
      closeModal,
      isModalVisible,
      openModal,
    };
  },
};
```

## Using the **size** prop to control modal size

This example demonstrates the use of the **size** prop to adjust the size of the modal as needed.

The modal size is based on options such as 'small', 'large', 'xl', 'xxl', and 'fullscreen'.

*props: `size`*

```html
<div 
  class="a_btn_group"
  role="group"
>
  <a-button
    id="btn_modal_size_small"
    class="a_btn a_btn_outline_secondary"
    text="_A_MODAL_PAGE_BTN_OPEN_MODAL_"
    text-after=" (small)"
    @click="openModal('small')"
  ></a-button>
  <a-button
    id="btn_modal_size_large"
    class="a_btn a_btn_outline_secondary"
    text="_A_MODAL_PAGE_BTN_OPEN_MODAL_"
    text-after=" (large)"
    @click="openModal('large')"
  ></a-button>
  <a-button
    id="btn_modal_size_xl"
    class="a_btn a_btn_outline_secondary"
    text="_A_MODAL_PAGE_BTN_OPEN_MODAL_"
    text-after=" (xl)"
    @click="openModal('xl')"
  ></a-button>
  <a-button
    id="btn_modal_size_xxl"
    class="a_btn a_btn_outline_secondary"
    text="_A_MODAL_PAGE_BTN_OPEN_MODAL_"
    text-after=" (xxl)"
    @click="openModal('xxl')"
  ></a-button>
  <a-button
    id="btn_modal_size_fullscreen"
    class="a_btn a_btn_outline_secondary"
    text="_A_MODAL_PAGE_BTN_OPEN_MODAL_"
    text-after=" (fullscreen)"
    @click="openModal('fullscreen')"
  ></a-button>
</div>

<a-modal
  v-if="isModalVisible"
  :selector-close-ids="`btn_modal_size_${ sizeModal }`"
  header-text="Aloha"
  :close="closeModal"
  :size="sizeModal"
></a-modal>
```

```js
import {
  ref,
} from "vue";

import { 
  AButton,
  AModal,
} from "aloha-vue";
    
export default {
  name: "PageModalSize",
  components: {
    AButton,
    AModal,
  },
  setup() {
    const isModalVisible = ref(undefined);
    const sizeModal = ref(undefined);

    const openModal = size => {
      sizeModal.value = size;
      isModalVisible.value = true;
    };

    const closeModal = () => {
      isModalVisible.value = false;
    };

    return {
      closeModal,
      isModalVisible,
      openModal,
      sizeModal,
    };
  },
};
```

## Using slots for modal content

This example demonstrates the use of various slots for customizing the content in the modal.

*slots: `modalHeader`, `modalBody`, `modalFooterPrepend`, `modalFooterAppend`*

```html
<a-button
  id="btn_modal_slots"
  class="a_btn a_btn_primary"
  text="_A_MODAL_PAGE_BTN_OPEN_MODAL_"
  @click="openModal"
></a-button>

<a-modal
  v-if="isModalVisible"
  selector-close-ids="btn_modal_slots"
  :close="closeModal"
>
  <template
    v-slot:modalHeader
  >
    <span>Aloha</span>
  </template>
  
  <template
    v-slot:modalBody
  >
    <div>Lorem ipsum dolor sit amet consectetur adipisicing elit.</div>
  </template>
  
  <template
    v-slot:modalFooterPrepend
  >
    <a-button
      class="a_btn a_btn_primary"
      icon-left="ChevronLeft"
    ></a-button>
  </template>
  
  <template
    v-slot:modalFooterAppend
  >
    <a-button
      class="a_btn a_btn_primary"
      text="Aloha"
    ></a-button>
  </template>
</a-modal>
```

```js
import {
  ref,
} from "vue";

import { 
  AButton,
  AModal,
} from "aloha-vue";
    
export default {
  name: "PageModalSlots",
  components: {
    AButton,
    AModal,
  },
  setup() {
    const isModalVisible = ref(undefined);
    
    const openModal = () => {
      isModalVisible.value = true;
    };

    const closeModal = () => {
      isModalVisible.value = false;
    };

    return {
      closeModal,
      isModalVisible,
      openModal,
    };
  },
};
```

## Modal inside a modal

A modal can open another modal. The second one is on top, Escape closes only it and the first one is `inert` until it is closed. The class of the page and the z-index follow the stack of the open modals.

```html
<a-button
  id="btn_modal_in_modal"
  class="a_btn a_btn_primary"
  text="_A_MODAL_PAGE_BTN_OPEN_MODAL_"
  @click="openModal"
></a-button>

<a-modal
  v-if="isModalVisible"
  selector-close-ids="btn_modal_in_modal"
  :close="closeModal"
  header-text="Modal 1"
  size="xl"
>
  <template
    v-slot:modalBody
  >
    <a-button
      id="btn_modal_in_modal_2"
      class="a_btn a_btn_primary"
      text="_A_MODAL_PAGE_BTN_OPEN_MODAL_"
      @click="openModal2"
    ></a-button>
  </template>
</a-modal>

<a-modal
  v-if="isModal2Visible"
  selector-close-ids="btn_modal_in_modal_2"
  :close="closeModal2"
  header-text="Modal 2"
></a-modal>
```

```js
import {
  ref,
} from "vue";

import {
  AButton,
  AModal,
} from "aloha-vue";

export default {
  components: {
    AButton,
    AModal,
  },
  setup() {
    const isModalVisible = ref(undefined);
    const isModal2Visible = ref(undefined);

    const openModal = () => {
      isModalVisible.value = true;
    };

    const openModal2 = () => {
      isModal2Visible.value = true;
    };

    const closeModal = () => {
      isModalVisible.value = false;
    };

    const closeModal2 = () => {
      isModal2Visible.value = false;
    };

    return {
      closeModal,
      closeModal2,
      isModal2Visible,
      isModalVisible,
      openModal,
      openModal2,
    };
  },
};
```

## Modal without header

With `hide-header` the modal has no visible title. `aria-label` gives it a name, so a screen reader still announces what the modal is about.

*props: `hide-header`, `aria-label`*

```html
<a-button
  id="btn_modal_aria_label"
  class="a_btn a_btn_primary"
  text="_A_MODAL_PAGE_BTN_OPEN_MODAL_"
  @click="openModal"
/>

<a-modal
  v-if="isModalVisible"
  :close="closeModal"
  :hide-header="true"
  aria-label="_A_MODAL_EXAMPLE_ARIA_LABEL_"
  body-html="_A_MODAL_EXAMPLE_ARIA_LABEL_BODY_"
/>
```

```js
import {
  ref,
} from "vue";

import {
  AButton,
  AModal,
} from "aloha-vue";

export default {
  components: {
    AButton,
    AModal,
  },
  setup() {
    const isModalVisible = ref(false);

    const openModal = () => {
      isModalVisible.value = true;
    };

    const closeModal = () => {
      isModalVisible.value = false;
    };

    return {
      closeModal,
      isModalVisible,
      openModal,
    };
  },
};
```

## Close with a click outside

With `close-on-backdrop` a click outside of the dialog closes the modal. Selecting text in the modal and releasing the mouse outside does not close it. The modal can still be closed with Escape and the buttons.

*props: `close-on-backdrop`*

```html
<a-button
  id="btn_modal_close_on_backdrop"
  class="a_btn a_btn_primary"
  text="_A_MODAL_PAGE_BTN_OPEN_MODAL_"
  @click="openModal"
/>

<a-modal
  v-if="isModalVisible"
  :close="closeModal"
  header-text="Aloha"
  :close-on-backdrop="true"
  body-html="_A_MODAL_EXAMPLE_CLOSE_ON_BACKDROP_BODY_"
/>
```

```js
import {
  ref,
} from "vue";

import {
  AButton,
  AModal,
} from "aloha-vue";

export default {
  components: {
    AButton,
    AModal,
  },
  setup() {
    const isModalVisible = ref(false);

    const openModal = () => {
      isModalVisible.value = true;
    };

    const closeModal = () => {
      isModalVisible.value = false;
    };

    return {
      closeModal,
      isModalVisible,
      openModal,
    };
  },
};
```

## Skeleton while loading

Click the button: for 5 seconds the component shows a skeleton (`skeleton`) instead of the spinner.

*props: `skeleton`, `is-loading-content`*

```html
<a-button class="a_btn a_btn_secondary a_mb_3" id="btn_skeleton_modal" text="_A_SKELETON_EXAMPLE_BTN_LOAD_" :disabled="loading" @click="open"></a-button>
<a-modal v-if="isModalVisible" selector-close-ids="btn_skeleton_modal" header-text="Aloha" :close="close" :is-loading-content="loading" :skeleton="{ rows: 4 }">
  <template v-slot:modalBody>
    <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
  </template>
</a-modal>
```

```js
import {
  onBeforeUnmount,
  ref,
} from "vue";
import {
  AButton,
  AModal,
} from "aloha-vue";

export default {
  name: "PageModalSkeleton",
  components: {
    AButton,
    AModal,
  },
  setup() {
    const loading = ref(false);
    let timer;

    const load = () => {
      loading.value = true;
      clearTimeout(timer);
      timer = setTimeout(() => {
        loading.value = false;
      }, 5000);
    };

    onBeforeUnmount(() => {
      clearTimeout(timer);
    });
    const isModalVisible = ref(false);

    const open = () => {
      isModalVisible.value = true;
      load();
    };

    const close = () => {
      isModalVisible.value = false;
    };

    return {
      close,
      isModalVisible,
      load,
      loading,
      open,
    };
  },
};
```

## Props

| name | type | default | required | description |
| --- | --- | --- | --- | --- |
| aria-label | String |  |  | Name of the modal for screen readers, e.g. with `hide-header`. Accepts a translation key. |
| always-translate | Boolean |  |  | Forces translation regardless of the `is-translate` flag. |
| backdrop-z-index | Number |  |  | If set, this prop specifies the CSS z-index for the modal window's backdrop. |
| body-html | Object | "" |  | The HTML content of the modal window. |
| body-html-class | String / Array / Object |  |  | Adds a **CSS** class to the **HTML** that can be used in the modal window. **body-html** |
| class-extra | String / Object | a_modal_class_extra |  | Additional **CSS** class for the modal window, which can be used for automated tests or as an additional selector. |
| close | Function |  | yes | The function that enables closing the modal. |
| close-on-backdrop | Boolean | false |  | A click outside of the dialog closes the modal. |
| close-button-attributes | Object | () => ({}) |  | Attributes for the modal's close button. [(AButton)](button.md) |
| close-button-class | String / Array / Object | a_btn a_btn_secondary |  | The class or classes of the close button. [(AButton)](button.md) |
| close-button-id | String |  |  | The ID of the close button. |
| close-button-text | String | _A_MODAL_BTN_CANCEL_ |  | The text on the close button. |
| close-button-text-screen-reader-footer | String |  |  | Name of the close button in the footer for screen readers, only when set; without it the visible text is the name (WCAG 2.5.3). |
| close-button-text-screen-reader-header | String | _A_MODAL_BTN_TEXT_SCREEN_READER_CLOSE_HEADER_ |  | Name of the close button with the icon in the header for screen readers. |
| disabled | Boolean | false |  | Specifies whether the modal is disabled. |
| disabled-save | Boolean | false |  | Specifies whether the save button in the modal is disabled. |
| extra | Object |  |  | An object with parameters for translations. [(ATranslation)](translation.md) |
| focus-start-id | String |  |  | If an **ID** is set, the focus is placed on the element with this **ID** when the modal window opens (if **use-focus-on-start** is set to **true**). |
| header-tag | String | h2 |  | The HTML tag for the modal header. |
| header-text | String |  |  | The text in the modal header. |
| hide-footer | Boolean |  |  | Specifies whether to hide the footer in the modal window. |
| hide-header | Boolean |  |  | Hides the header of the modal window. |
| id | String | uniqueId("a_modal_") |  | The ID of the modal. |
| is-close-button-hide | Boolean | false |  | Determines whether the close button is visible. |
| is-confirm | Boolean |  |  | Specifies whether the modal requires confirmation. (Only for [AConfirm](confirm.md)) |
| is-footer-sticky | Boolean | false |  | Determines if the footer is fixed to the bottom of the modal window. |
| is-loading-content | Boolean | false |  | The content is loading: shows the skeleton in the body (needs `skeleton`). `loading` stays the state of saving. |
| is-modal-hidden | Boolean | false |  | Determines whether the modal is hidden. (Only for [AConfirm](confirm.md)) |
| is-save-button-hide | Boolean | false |  | Determines whether the save button is visible. |
| loading | Boolean |  |  | Specifies whether the modal is in a loading state. |
| modal-class | String / Object |  |  | The class or classes of the modal. |
| modal-style | String / Object |  |  | The style or styles of the modal window. |
| save | Function |  |  | The function that enables saving in the modal. |
| save-button-attributes | Object | () => ({}) |  | Attributes for the save button in the modal. [(AButton)](button.md) |
| save-button-class | String / Array / Object | a_btn a_btn_primary |  | The class or classes of the save button. [(AButton)](button.md) |
| save-button-id | String |  |  | The ID of the save button. |
| save-button-text | String | _A_MODAL_BTN_SAVE_ |  | The text on the save button. |
| save-button-text-screen-reader | String |  |  | Name of the save button for screen readers, only when set; without it the visible text is the name (WCAG 2.5.3). |
| selector-close | String / Array |  |  | Focus selector after closing the modal. If no element is found, the focus goes back to the element that opened the modal. |
| selector-close-ids | String / Array |  |  | ID or IDs for the focus after closing the modal. If no element is found, the focus goes back to the element that opened the modal. |
| show-close-button-header | Boolean | true |  | Determines whether to display the close button ("x") in the header of the modal window. |
| size | String |  |  | The size of the modal (small, large, xl, xxl, fullscreen). |
| skeleton | Boolean / Object | false |  | Shows **ASkeleton** instead of the spinner while loading. `true` for the default skeleton or an object with the props of ASkeleton, e.g. `{ rows: 5 }`. |
| stop | Boolean |  |  | Adds a click event with stopPropagation to the modal window's parent element to prevent the event from propagating further. |
| teleport-selector | String | body |  | CSS selector of the element the modal window is moved to (Vue `Teleport`). Default: `body`. |
| use-escape | Boolean | true |  | Specifies whether the Escape key can close the modal. |
| use-focus-on-start | Boolean | true |  | If set to **true** and no **focus-start-id** is set, focus is placed on the first focusable element in the modal window. |
| use-inert | Boolean | true |  | While the modal is open, the rest of the page gets `inert`. Popups (dropdowns, tooltips, datepicker), notifications, live regions and elements with `data-a-not-inert` stay usable. |
| z-index | Number |  |  | Specifies the CSS z-index for the modal window itself. |

## Slots

| name | description |
| --- | --- |
| modalHeader | A slot containing the content of the modal header. |
| modalBody | A slot containing the main content of the modal window. |
| modalFooterPrepend | A slot displayed before the save and close buttons in the modal footer. |
| modalFooterAppend | A slot displayed after the save and close buttons in the modal footer. |

## Translations

| key | en |
| --- | --- |
| `_A_MODAL_BTN_CANCEL_` | cancel |
| `_A_MODAL_BTN_SAVE_` | save |
| `_A_MODAL_BTN_TEXT_SCREEN_READER_CLOSE_HEADER_` | Close modal window (located in the header) |
| `_A_MODAL_BTN_TEXT_SCREEN_READER_CLOSE_FOOTER_` | Close modal window (located in the footer) |
| `_A_MODAL_BTN_TEXT_SCREEN_READER_SAVE_` | Save data in the modal window |

## CSS variables (`scss/utils/modal.scss`, `scss/components/AModal.scss`, `scss/utils/backdrop.scss`)

| name | value | description |
| --- | --- | --- |
| `--a_modal_z_index` |  | Stacking order of the modal. Confirm dialogs use a higher value. |
| `--a_modal_width` |  | Width of the dialog. Changed by the size classes (small, large, xl, xxl). |
| `--a_modal_padding` |  | Padding of the body and the footer. |
| `--a_modal_margin` |  | Space between the dialog and the window edge. 1.75rem from the mobile breakpoint. |
| `--a_modal_color` |  | Text color of the dialog. |
| `--a_modal_bg` |  | Background of the dialog. |
| `--a_modal_border_color` |  | Border color of the dialog. |
| `--a_modal_border_width` |  | Border width of the dialog. |
| `--a_modal_border_radius` |  | Corner radius of the dialog. |
| `--a_modal_box_shadow` |  | Shadow of the dialog. |
| `--a_modal_inner_border_radius` |  | Corner radius of the header and the footer, so they fit inside the border. |
| `--a_modal_header_padding_x` |  | Horizontal padding of the header. |
| `--a_modal_header_padding_y` |  | Vertical padding of the header. |
| `--a_modal_header_padding` |  | Padding of the header. Built from the two values above. |
| `--a_modal_header_border_color` |  | Color of the line under the header. |
| `--a_modal_header_border_width` |  | Width of the line under the header. |
| `--a_modal_title_line_height` |  | Line height of the title. |
| `--a_modal_footer_gap` |  | Space between the buttons in the footer. |
| `--a_modal_footer_bg` |  | Background of the footer. |
| `--a_modal_footer_border_color` |  | Color of the line above the footer. |
| `--a_modal_footer_border_width` |  | Width of the line above the footer. |
| `--a_modal_footer_sticky_gap` |  | Space around the buttons in the sticky footer. |
| `--a_modal_footer_sticky_bg` |  | Background of the sticky footer. Translucent, so the content shows through. |
| `--a_modal_footer_sticky_blur` |  | Blur of the content behind the sticky footer. |
| `--a_modal_footer_sticky_actions_bg` |  | Background of the button area in the sticky footer. |
| `--a_backdrop_z_index` |  | Stacking order of the backdrop. Confirm dialogs use a higher value. |
| `--a_backdrop_bg` |  | Color of the backdrop. |
| `--a_backdrop_opacity` |  | Opacity of the visible backdrop. |
