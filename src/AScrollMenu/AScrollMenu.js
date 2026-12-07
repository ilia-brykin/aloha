import {
  h,
  nextTick,
  onMounted,
  watch,
} from "vue";

import ATranslation from "../ATranslation/ATranslation";

import ActiveAPI from "./compositionAPI/ActiveAPI";
import ClickAPI from "./compositionAPI/ClickAPI";
import ItemsAPI from "./compositionAPI/ItemsAPI";
import {
  getTranslatedText,
} from "../ATranslation/compositionAPI/UtilsAPI";

import {
  getPropDefault,
} from "../plugins/AComponentsPlugin";
import {
  isBrowser,
} from "../utils/isBrowser";
import {
  find,
} from "lodash-es";

export default {
  name: "AScrollMenu",
  props: {
    ariaLabel: {
      type: String,
      required: false,
      default: () => getPropDefault({ componentName: "AScrollMenu", propName: "ariaLabel", defaultValue: "_A_SCROLL_MENU_ARIA_LABEL_" }),
    },
    container: {
      type: [String, Object],
      required: false,
      default: () => getPropDefault({ componentName: "AScrollMenu", propName: "container", defaultValue: "#main" }),
    },
    debounce: {
      type: Number,
      required: false,
      default: () => getPropDefault({ componentName: "AScrollMenu", propName: "debounce", defaultValue: 100 }),
    },
    isFocusAfterClick: {
      type: Boolean,
      required: false,
      default: () => getPropDefault({ componentName: "AScrollMenu", propName: "isFocusAfterClick", defaultValue: true }),
    },
    isHashUpdate: {
      type: Boolean,
      required: false,
      default: () => getPropDefault({ componentName: "AScrollMenu", propName: "isHashUpdate", defaultValue: true }),
    },
    items: {
      type: Array,
      required: false,
      default: () => getPropDefault({ componentName: "AScrollMenu", propName: "items" }),
    },
    minItems: {
      type: Number,
      required: false,
      default: () => getPropDefault({ componentName: "AScrollMenu", propName: "minItems", defaultValue: 2 }),
    },
    modelValue: {
      type: String,
      required: false,
      default: undefined,
    },
    offset: {
      type: Number,
      required: false,
      default: () => getPropDefault({ componentName: "AScrollMenu", propName: "offset", defaultValue: 0 }),
    },
    scrollBehavior: {
      type: String,
      required: false,
      default: () => getPropDefault({ componentName: "AScrollMenu", propName: "scrollBehavior", defaultValue: "smooth" }),
      validator: value => ["smooth", "auto"].indexOf(value) !== -1,
    },
    scrollContainer: {
      type: [String, Object],
      required: false,
      default: () => getPropDefault({ componentName: "AScrollMenu", propName: "scrollContainer" }),
    },
    selector: {
      type: String,
      required: false,
      default: () => getPropDefault({ componentName: "AScrollMenu", propName: "selector", defaultValue: "h2, h3" }),
    },
    // Elements in the container that become a divider in the menu, e.g. "hr" or "[data-scroll-menu-divider]"
    selectorDivider: {
      type: String,
      required: false,
      default: () => getPropDefault({ componentName: "AScrollMenu", propName: "selectorDivider" }),
    },
    title: {
      type: String,
      required: false,
      default: () => getPropDefault({ componentName: "AScrollMenu", propName: "title", defaultValue: "_A_SCROLL_MENU_TITLE_" }),
    },
  },
  emits: [
    "click",
    "itemsChange",
    "update:modelValue",
  ],
  setup(props, context) {
    const {
      getElementByItemId,
      itemsLinks,
      itemsLocal,
      refresh,
    } = ItemsAPI(props, context);

    const {
      activeId,
      lock,
    } = ActiveAPI(props, context, {
      getElementByItemId,
      itemsLocal: itemsLinks,
    });

    const {
      onClick,
      scrollTo,
    } = ClickAPI(props, context, {
      getElementByItemId,
      lock,
    });

    // The address has #id: the page scrolls to the heading once, when the items are known.
    let isHashHandled = false;
    const scrollToHash = () => {
      if (isHashHandled || !isBrowser() || !itemsLocal.value.length) {
        return;
      }
      const HASH = globalThis.location.hash;
      if (!HASH || HASH.startsWith("#/")) {
        isHashHandled = true;
        return;
      }
      let id = HASH.slice(1);
      try {
        id = decodeURIComponent(id);
      } catch {
        // The hash stays as it is.
      }
      isHashHandled = true;
      if (find(itemsLinks.value, { id })) {
        nextTick(() => scrollTo(id, { isInstant: true }));
      }
    };
    onMounted(scrollToHash);
    watch(itemsLocal, scrollToHash);

    context.expose({
      activeId,
      refresh,
      scrollTo,
    });

    return {
      activeId,
      itemsLinks,
      itemsLocal,
      onClick,
    };
  },
  render() {
    if (this.itemsLinks.length < this.minItems) {
      return null;
    }
    return h("nav", {
      class: "a_scroll_menu",
      "aria-label": this.ariaLabel ? getTranslatedText({ placeholder: this.ariaLabel }) : undefined,
    }, [
      this.renderTitle(),
      h("ul", {
        class: "a_scroll_menu__list",
      }, this.itemsLocal.map(item => this.renderItem(item))),
    ]);
  },
  methods: {
    renderTitle() {
      if (this.$slots.title) {
        return h("div", {
          class: "a_scroll_menu__title",
        }, this.$slots.title({ title: this.title }));
      }
      if (!this.title) {
        return "";
      }
      return h(ATranslation, {
        class: "a_scroll_menu__title",
        tag: "p",
        text: this.title,
        "aria-hidden": true,
      });
    },
    renderItem(item) {
      if (item.divider) {
        return h("li", {
          key: item.id,
          class: "a_scroll_menu__divider",
          role: "separator",
        });
      }
      const IS_ACTIVE = item.id === this.activeId;
      return h("li", {
        key: item.id,
        class: [
          "a_scroll_menu__item",
          `a_scroll_menu__item_level_${ item.level }`,
        ],
      }, this.$slots.item ?
        this.$slots.item({
          item,
          isActive: IS_ACTIVE,
          onClick: event => this.onClick({ item, event }),
        }) :
        h("a", {
          class: [
            "a_scroll_menu__link",
            { a_scroll_menu__link_active: IS_ACTIVE },
          ],
          href: `#${ encodeURIComponent(item.id) }`,
          "aria-current": IS_ACTIVE ? "location" : undefined,
          onClick: event => this.onClick({ item, event }),
        }, item.label));
    },
  },
};
