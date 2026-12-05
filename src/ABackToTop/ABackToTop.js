import {
  h,
} from "vue";

import AButton from "../AButton/AButton";

import VisibleAPI from "./compositionAPI/VisibleAPI";

import {
  getPropDefault,
} from "../plugins/AComponentsPlugin";

const ArrowUp = `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16"><path fill-rule="evenodd" d="M8 15a.5.5 0 0 0 .5-.5V2.707l3.146 3.147a.5.5 0 0 0 .708-.708l-4-4a.5.5 0 0 0-.708 0l-4 4a.5.5 0 1 0 .708.708L7.5 2.707V14.5a.5.5 0 0 0 .5.5"/></svg>`;
const PLACEMENTS = ["bottom-end", "bottom-start"];

// @vue/component
export default {
  name: "ABackToTop",
  props: {
    behavior: {
      type: String,
      required: false,
      default: () => getPropDefault({ componentName: "ABackToTop", propName: "behavior", defaultValue: "smooth" }),
      validator: value => ["smooth", "auto"].includes(value),
    },
    buttonClass: {
      type: [String, Object, Array],
      required: false,
      default: () => getPropDefault({ componentName: "ABackToTop", propName: "buttonClass", defaultValue: "a_btn a_btn_secondary" }),
    },
    offset: {
      type: Number,
      required: false,
      default: () => getPropDefault({ componentName: "ABackToTop", propName: "offset", defaultValue: 300 }),
    },
    placement: {
      type: String,
      required: false,
      default: () => getPropDefault({ componentName: "ABackToTop", propName: "placement", defaultValue: "bottom-end" }),
      validator: value => PLACEMENTS.includes(value),
    },
    scrollContainer: {
      type: [String, Object],
      required: false,
      default: undefined,
    },
    title: {
      type: String,
      required: false,
      default: () => getPropDefault({ componentName: "ABackToTop", propName: "title", defaultValue: "_A_BACK_TO_TOP_TITLE_" }),
    },
  },
  emits: [
    "change",
    "click",
  ],
  setup(props, context) {
    const {
      getTarget,
      isVisible,
    } = VisibleAPI(props, context);

    const scrollToTop = () => {
      const TARGET = getTarget();
      const IS_REDUCED = typeof globalThis.matchMedia === "function" &&
        globalThis.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const OPTIONS = {
        top: 0,
        behavior: IS_REDUCED ? "auto" : props.behavior,
      };
      if (!TARGET || TARGET === globalThis.window) {
        globalThis.scrollTo(OPTIONS);
      } else if (typeof TARGET.scrollTo === "function") {
        TARGET.scrollTo(OPTIONS);
      } else {
        TARGET.scrollTop = 0;
      }
    };

    const onClick = event => {
      context.emit("click", event);
      if (event?.defaultPrevented) {
        return;
      }
      scrollToTop();
    };

    context.expose({
      isVisible,
      scrollToTop,
    });

    return {
      isVisible,
      onClick,
      scrollToTop,
    };
  },
  render() {
    if (!this.isVisible) {
      return null;
    }
    return h("div", {
      class: ["a_back_to_top", `a_back_to_top_${ this.placement }`],
    }, [
      h(AButton, {
        class: this.buttonClass,
        iconLeft: ArrowUp,
        textScreenReader: this.title,
        title: this.title,
        onClick: this.onClick,
      }),
    ]);
  },
};
