import {
  h,
} from "vue";

import ATranslation from "../ATranslation/ATranslation";

import {
  getPropDefault,
} from "../plugins/AComponentsPlugin";
import {
  isNil,
} from "lodash-es";

const PLACEMENTS = ["top-end", "top-start", "bottom-end", "bottom-start"];

// @vue/component
export default {
  name: "ABadge",
  props: {
    alwaysTranslate: {
      type: Boolean,
      required: false,
    },
    color: {
      type: String,
      required: false,
      default: () => getPropDefault({ componentName: "ABadge", propName: "color" }),
    },
    count: {
      type: [Number, String],
      required: false,
      default: undefined,
    },
    extra: {
      type: Object,
      required: false,
      default: undefined,
    },
    isDot: {
      type: Boolean,
      required: false,
      default: () => getPropDefault({ componentName: "ABadge", propName: "isDot", defaultValue: false }),
    },
    isPill: {
      type: Boolean,
      required: false,
      default: () => getPropDefault({ componentName: "ABadge", propName: "isPill", defaultValue: false }),
    },
    max: {
      type: Number,
      required: false,
      default: () => getPropDefault({ componentName: "ABadge", propName: "max", defaultValue: 99 }),
    },
    placement: {
      type: String,
      required: false,
      default: () => getPropDefault({ componentName: "ABadge", propName: "placement", defaultValue: "top-end" }),
      validator: value => PLACEMENTS.includes(value),
    },
    showZero: {
      type: Boolean,
      required: false,
      default: () => getPropDefault({ componentName: "ABadge", propName: "showZero", defaultValue: false }),
    },
    tag: {
      type: String,
      required: false,
      default: () => getPropDefault({ componentName: "ABadge", propName: "tag", defaultValue: "span" }),
    },
    text: {
      type: String,
      required: false,
      default: undefined,
    },
    textScreenReader: {
      type: String,
      required: false,
      default: undefined,
    },
  },
  computed: {
    countNumber() {
      if (isNil(this.count) || this.count === "") {
        return undefined;
      }
      const NUMBER = Number(this.count);
      return Number.isNaN(NUMBER) ? undefined : NUMBER;
    },

    label() {
      if (this.isDot) {
        return undefined;
      }
      if (!isNil(this.text) && this.text !== "") {
        return this.text;
      }
      if (this.countNumber === undefined) {
        return isNil(this.count) || this.count === "" ? undefined : `${ this.count }`;
      }
      return this.countNumber > this.max ? `${ this.max }+` : `${ this.countNumber }`;
    },

    isVisible() {
      if (this.isDot) {
        return true;
      }
      if (this.countNumber === 0 && isNil(this.text) && !this.showZero) {
        return false;
      }
      return this.label !== undefined;
    },

    extraLocal() {
      return {
        count: this.countNumber ?? this.count,
        ...this.extra,
      };
    },
  },
  render() {
    const CONTENT = this.$slots.default?.();
    const BADGE = this.isVisible ?
      h(this.tag, {
        class: [
          "a_badge",
          {
            [`a_badge_${ this.color }`]: this.color,
            a_badge_dot: this.isDot,
            a_pill_rounded: this.isPill || this.isDot,
            a_badge_floating: !!CONTENT,
            [`a_badge_floating_${ this.placement }`]: !!CONTENT,
          },
        ],
      }, this.$slots.badge ?
        this.$slots.badge({ label: this.label, count: this.countNumber }) :
        [
          this.label !== undefined && h(ATranslation, {
            alwaysTranslate: this.alwaysTranslate,
            "aria-hidden": this.textScreenReader ? "true" : undefined,
            extra: this.extraLocal,
            tag: "span",
            text: this.label,
          }),
          this.textScreenReader && h(ATranslation, {
            alwaysTranslate: this.alwaysTranslate,
            class: "a_sr_only",
            extra: this.extraLocal,
            tag: "span",
            text: this.textScreenReader,
          }),
        ]) :
      undefined;

    if (CONTENT) {
      return h("span", {
        class: "a_badge_wrapper",
      }, [
        CONTENT,
        BADGE,
      ]);
    }
    return BADGE || null;
  },
};
