import {
  h,
  mergeProps,
} from "vue";

import ALink from "../ALink/ALink";
import ASkeleton from "../ASkeleton/ASkeleton";
import ASpinner from "../ASpinner/ASpinner";
import ATranslation from "../ATranslation/ATranslation";

import ClickAPI from "./compositionAPI/ClickAPI";
import InteractionAPI from "./compositionAPI/InteractionAPI";
import KeyboardAPI from "./compositionAPI/KeyboardAPI";

import {
  getPropDefault,
} from "../plugins/AComponentsPlugin";
import {
  getSkeletonProps,
} from "../ASkeleton/utils/renderSkeleton";
import {
  hasContent,
} from "../utils/utilsVNode";

// @vue/component
export default {
  name: "ACard",
  inheritAttrs: false,
  props: {
    actionsClass: {
      type: [String, Array, Object],
      required: false,
      default: () => getPropDefault({ componentName: "ACard", propName: "actionsClass" }),
    },
    alwaysTranslate: {
      type: Boolean,
      required: false,
    },
    bodyClass: {
      type: [String, Array, Object],
      required: false,
      default: () => getPropDefault({ componentName: "ACard", propName: "bodyClass" }),
    },
    extra: {
      type: Object,
      required: false,
      default: undefined,
    },
    footerClass: {
      type: [String, Array, Object],
      required: false,
      default: () => getPropDefault({ componentName: "ACard", propName: "footerClass" }),
    },
    headerClass: {
      type: [String, Array, Object],
      required: false,
      default: () => getPropDefault({ componentName: "ACard", propName: "headerClass" }),
    },
    headerTag: {
      type: String,
      required: false,
      default: () => getPropDefault({ componentName: "ACard", propName: "headerTag", defaultValue: "p" }),
    },
    headerText: {
      type: String,
      required: false,
      default: undefined,
    },
    href: {
      type: String,
      required: false,
      default: undefined,
    },
    isDisabled: {
      type: Boolean,
      required: false,
      default: false,
    },
    isDivided: {
      type: Boolean,
      required: false,
      default: () => getPropDefault({ componentName: "ACard", propName: "isDivided", defaultValue: true }),
    },
    isLoading: {
      type: Boolean,
      required: false,
      default: false,
    },
    linkText: {
      type: String,
      required: false,
      default: undefined,
    },
    loadingText: {
      type: String,
      required: false,
      default: () => getPropDefault({ componentName: "ACard", propName: "loadingText", defaultValue: "_A_LOADING_LOADING_" }),
    },
    skeleton: {
      type: [Boolean, Object],
      required: false,
      default: () => getPropDefault({ componentName: "ACard", propName: "skeleton", defaultValue: true }),
    },
    tag: {
      type: String,
      required: false,
      default: () => getPropDefault({ componentName: "ACard", propName: "tag", defaultValue: "div" }),
    },
    target: {
      type: String,
      required: false,
      default: undefined,
    },
    to: {
      type: [String, Object],
      required: false,
      default: undefined,
    },
  },
  emits: ["click"],
  setup(props, context) {
    const {
      blockInteraction,
      isBlocked,
    } = InteractionAPI(props);

    const {
      onClick,
      onClickCapture,
    } = ClickAPI(props, context, {
      blockInteraction,
      isBlocked,
    });

    const {
      onBlur,
      onKeydown,
      onKeyup,
    } = KeyboardAPI(props, {
      isBlocked,
    });

    return {
      blockInteraction,
      isBlocked,
      onBlur,
      onClick,
      onClickCapture,
      onKeydown,
      onKeyup,
    };
  },
  render() {
    const HEADER = this.$slots.header?.();
    const ACTIONS = this.$slots.actions?.();
    const BODY = this.$slots.default?.();
    const FOOTER = this.$slots.footer?.();
    const HAS_HEADER = hasContent(HEADER);
    const HAS_ACTIONS = hasContent(ACTIONS);
    const HAS_BODY = hasContent(BODY) || this.isLoading;
    const HAS_FOOTER = hasContent(FOOTER);
    const HAS_LINK = !!(this.to || this.href);
    const LINK_TEXT = this.linkText || this.headerText || this.$attrs["aria-label"] || this.href || (typeof this.to === "string" ?
      this.to :
      this.to?.path || this.to?.name);
    const IS_BLOCKED = this.isBlocked;
    const ROOT_ATTRS = { ...this.$attrs };
    const HAS_TABINDEX = ROOT_ATTRS.tabindex !== undefined && ROOT_ATTRS.tabindex !== null && Number.isFinite(Number(ROOT_ATTRS.tabindex));
    const IS_FOCUSABLE = HAS_TABINDEX || this.tag === "button";
    if (HAS_LINK) {
      delete ROOT_ATTRS.tabindex;
    }
    const renderLoading = () => this.skeleton ?
      h(ASkeleton, {
        title: false,
        rows: 3,
        text: this.loadingText,
        extra: this.extra,
        ...getSkeletonProps(this.skeleton),
        loading: true,
      }, this.$slots.skeleton ?
        { template: this.$slots.skeleton } :
        undefined) :
      h("div", { class: "a_card__loading" }, [h(ASpinner, {
        "aria-label": this.loadingText,
        alwaysTranslate: this.alwaysTranslate,
        extra: this.extra,
      })]);

    return h(this.tag, {
      ...mergeProps({
        class: ["a_card", {
          a_card_no_dividers: !this.isDivided,
          a_card_linked: HAS_LINK,
          a_card_interactive: (HAS_LINK || IS_FOCUSABLE) && !IS_BLOCKED,
        }],
        role: !HAS_LINK && HAS_TABINDEX && this.tag !== "button" ? "button" : undefined,
        type: this.tag === "button" ? "button" : undefined,
        onClickCapture: this.onClickCapture,
        onAuxclickCapture: this.blockInteraction,
        onClick: this.onClick,
        onKeydown: this.onKeydown,
        onKeyup: this.onKeyup,
        onBlur: this.onBlur,
      }, ROOT_ATTRS),
      tabindex: !HAS_LINK && IS_BLOCKED && IS_FOCUSABLE ? -1 : ROOT_ATTRS.tabindex,
      disabled: this.tag === "button" && IS_BLOCKED ? true : undefined,
      "aria-busy": this.isLoading ? "true" : undefined,
      "aria-disabled": this.isDisabled ? "true" : undefined,
      inert: this.isDisabled || undefined,
    }, [
      HAS_LINK && h(ALink, {
        classDefault: "a_card__link a_focus_ring",
        textClass: "a_sr_only",
        to: IS_BLOCKED ? undefined : this.to,
        href: IS_BLOCKED || this.to ? undefined : this.href,
        target: this.target,
        rel: this.target === "_blank" ? "noopener noreferrer" : undefined,
        disabled: IS_BLOCKED,
        tabindex: IS_BLOCKED ? -1 : this.$attrs.tabindex,
        text: LINK_TEXT,
        alwaysTranslate: this.alwaysTranslate,
        extra: this.extra,
      }),
      (HAS_HEADER || this.headerText || HAS_ACTIONS) && h("div", {
        class: ["a_card__header a_d_flex a_align_items_center a_justify_content_between a_gap_3 a_flex_wrap", this.headerClass],
      }, [
        HAS_HEADER ?
          h("div", { inert: this.isLoading || undefined }, HEADER) :
          this.headerText && h(ATranslation, {
            class: "a_card__title",
            alwaysTranslate: this.alwaysTranslate,
            extra: this.extra,
            tag: this.headerTag,
            text: this.headerText,
          }),
        HAS_ACTIONS && h("div", {
          class: ["a_card__actions a_d_flex a_align_items_center a_gap_2 a_flex_wrap", this.actionsClass],
          inert: IS_BLOCKED || undefined,
        }, ACTIONS),
      ]),
      HAS_BODY && h("div", {
        class: ["a_card__body", this.bodyClass],
      }, this.isLoading ?
        renderLoading() :
        BODY),
      HAS_FOOTER && h("div", {
        class: ["a_card__footer", this.footerClass],
        inert: IS_BLOCKED || undefined,
      }, FOOTER),
    ]);
  },
};
