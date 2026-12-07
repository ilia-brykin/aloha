export default function PropsAPI() {
  const dataProps = [
    {
      name: "aria-label",
      description: "_A_SCROLL_MENU_PROPS_ARIA_LABEL_DESCRIPTION_",
      type: "String",
      default: "_A_SCROLL_MENU_ARIA_LABEL_",
      required: false,
    },
    {
      name: "container",
      description: "_A_SCROLL_MENU_PROPS_CONTAINER_DESCRIPTION_",
      type: "String / Object",
      default: "#main",
      required: false,
    },
    {
      name: "debounce",
      description: "_A_SCROLL_MENU_PROPS_DEBOUNCE_DESCRIPTION_",
      type: "Number",
      default: "100",
      required: false,
    },
    {
      name: "is-focus-after-click",
      description: "_A_SCROLL_MENU_PROPS_IS_FOCUS_AFTER_CLICK_DESCRIPTION_",
      type: "Boolean",
      default: "true",
      required: false,
    },
    {
      name: "is-hash-update",
      description: "_A_SCROLL_MENU_PROPS_IS_HASH_UPDATE_DESCRIPTION_",
      type: "Boolean",
      default: "true",
      required: false,
    },
    {
      name: "items",
      description: "_A_SCROLL_MENU_PROPS_ITEMS_DESCRIPTION_",
      type: "Array",
      default: undefined,
      required: false,
    },
    {
      name: "min-items",
      description: "_A_SCROLL_MENU_PROPS_MIN_ITEMS_DESCRIPTION_",
      type: "Number",
      default: "2",
      required: false,
    },
    {
      name: "model-value",
      description: "_A_SCROLL_MENU_PROPS_MODEL_VALUE_DESCRIPTION_",
      type: "String",
      default: undefined,
      required: false,
    },
    {
      name: "offset",
      description: "_A_SCROLL_MENU_PROPS_OFFSET_DESCRIPTION_",
      type: "Number",
      default: "0",
      required: false,
    },
    {
      name: "scroll-behavior",
      description: "_A_SCROLL_MENU_PROPS_SCROLL_BEHAVIOR_DESCRIPTION_",
      type: "String",
      default: "smooth",
      required: false,
    },
    {
      name: "scroll-container",
      description: "_A_SCROLL_MENU_PROPS_SCROLL_CONTAINER_DESCRIPTION_",
      type: "String / Object",
      default: undefined,
      required: false,
    },
    {
      name: "selector",
      description: "_A_SCROLL_MENU_PROPS_SELECTOR_DESCRIPTION_",
      type: "String",
      default: "h2, h3",
      required: false,
    },
    {
      name: "selector-divider",
      description: "_A_SCROLL_MENU_PROPS_SELECTOR_DIVIDER_DESCRIPTION_",
      type: "String",
      default: undefined,
      required: false,
      since: "3.0.0",
    },
    {
      name: "title",
      description: "_A_SCROLL_MENU_PROPS_TITLE_DESCRIPTION_",
      type: "String",
      default: "_A_SCROLL_MENU_TITLE_",
      required: false,
    },
  ];

  return {
    dataProps,
  };
}
