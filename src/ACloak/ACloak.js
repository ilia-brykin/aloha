import {
  h,
} from "vue";

import ASpinner from "../ASpinner/ASpinner";
import ATranslation from "../ATranslation/ATranslation";

import ClassAPI from "./compositionAPI/ClassAPI";

import {
  getPropDefault,
} from "../plugins/AComponentsPlugin";
import {
  isSkeleton,
  renderSkeleton,
} from "../ASkeleton/utils/renderSkeleton";

export default {
  name: "ACloak",
  props: {
    align: {
      type: String,
      required: false,
      default: () => getPropDefault({ componentName: "ACloak", propName: "align", defaultValue: "center" }),
      validator: value => ["left", "center", "right"].indexOf(value) !== -1,
    },
    alwaysTranslate: {
      type: Boolean,
      required: false,
    },
    extra: {
      type: Object,
      required: false,
      default: () => getPropDefault({ componentName: "ACloak", propName: "extra" }),
    },
    size: {
      type: [String, Number],
      required: false,
      default: () => getPropDefault({ componentName: "ACloak", propName: "size", defaultValue: 6 }),
      validator: size => ["1", "2", "3", "4", "5", "6", "7"].indexOf(`${ size }`) !== -1,
    },
    skeleton: {
      type: [Boolean, Object],
      required: false,
      default: () => getPropDefault({ componentName: "ACloak", propName: "skeleton", defaultValue: false }),
    },
    spinnerClass: {
      type: [String, Object],
      required: false,
      default: () => getPropDefault({ componentName: "ACloak", propName: "spinnerClass", defaultValue: "a_spinner" }),
    },
    spinnerSafeHtml: {
      type: String,
      required: false,
      default: () => getPropDefault({
        componentName: "ACloak",
        propName: "spinnerSafeHtml",
        defaultValue: getPropDefault({ componentName: "ASpinner", propName: "safeHtml", defaultValue: "" }),
      }),
    },
    spinnerTag: {
      type: String,
      required: false,
      default: () => getPropDefault({
        componentName: "ACloak",
        propName: "spinnerTag",
        defaultValue: getPropDefault({ componentName: "ASpinner", propName: "tag", defaultValue: "span" }),
      }),
    },
    tag: {
      type: String,
      required: false,
      default: () => getPropDefault({ componentName: "ACloak", propName: "tag", defaultValue: "div" }),
    },
    text: {
      type: String,
      required: false,
      default: () => getPropDefault({ componentName: "ACloak", propName: "text", defaultValue: "_A_CLOAK_LOADING_" }),
    },
    textAlign: {
      type: String,
      required: false,
      default: () => getPropDefault({ componentName: "ACloak", propName: "textAlign", defaultValue: "right" }),
      validator: value => ["left", "right"].indexOf(value) !== -1,
    },
  },
  setup(props) {
    const {
      classAlign,
      classForBox,
      classTextSize,
    } = ClassAPI(props);

    return {
      classAlign,
      classForBox,
      classTextSize,
    };
  },
  render() {
    if (isSkeleton(this.skeleton)) {
      return renderSkeleton(this.skeleton, { title: false, rows: 1, text: this.text, extra: this.extra });
    }

    const IS_TEXT_LEFT = this.textAlign === "left";

    const BOX_TEXT = h(ATranslation, {
      alwaysTranslate: this.alwaysTranslate,
      tag: "span",
      class: [
        "a_cloak__text",
        IS_TEXT_LEFT ?
          "a_cloak__text_left" :
          "a_cloak__text_right",
        this.classTextSize,
      ],
      text: this.text,
      extra: this.extra,
    });

    return h(
      this.tag,
      {
        role: "status",
        class: this.classAlign,
      },
      [
        h("div", {
          class: ["a_cloak__box", this.classForBox],
        }, [
          IS_TEXT_LEFT ?
            BOX_TEXT :
            "",
          h(ASpinner, {
            alwaysTranslate: this.alwaysTranslate,
            class: [
              "a_cloak__spinner",
              this.spinnerClass,
            ],
            "aria-hidden": "true",
            safeHtml: this.spinnerSafeHtml,
            size: this.size,
            tag: this.spinnerTag,
          }),
          !IS_TEXT_LEFT ?
            BOX_TEXT :
            "",
        ]),
      ],
    );
  },
};
