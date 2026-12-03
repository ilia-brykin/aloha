import {
  h,
} from "vue";

import AElement from "../../../AElement/AElement";
import ATranslation from "../../../ATranslation/ATranslation";

import CloseAPI from "./compositionAPI/CloseAPI";
import GroupAPI from "./compositionAPI/GroupAPI";
import LabelAPI from "./compositionAPI/LabelAPI";
import {
  getTranslatedText,
} from "../../../ATranslation/compositionAPI/UtilsAPI";

import Close from "../../../AIcon/Icons/Close";
import filterStripHtml from "../../../filters/filterStripHtml";


export default {
  name: "ASelectValueCloseable",
  props: {
    alwaysTranslate: {
      type: Boolean,
      required: false,
    },
    data: {
      type: Object,
      required: true,
    },
    disabled: {
      type: Boolean,
      required: false,
    },
    hideDeleteButton: {
      type: Boolean,
      required: false,
      default: false,
    },
    keyGroup: {
      type: [String, Number, Array],
      required: false,
      default: undefined,
    },
    keyGroupLabelCallback: {
      type: Function,
      required: false,
      default: undefined,
    },
    labelNotFound: {
      type: String,
      required: false,
      default: undefined,
    },
    mode: {
      type: String,
      default: "default",
      validator: value => ["default", "one_per_group"].includes(value),
    },
    showNotFound: {
      type: Boolean,
      required: false,
      default: false,
    },
    slotName: {
      type: String,
      required: false,
      default: undefined,
    },
    translateGroup: {
      type: Boolean,
      required: false,
      default: false,
    },
  },
  emits: [
    "changeModelValue",
  ],
  setup(props, context) {
    const {
      currentLabel,
    } = LabelAPI(props);

    const {
      closeModel,
    } = CloseAPI(props, context);

    const {
      groupLabel,
    } = GroupAPI(props);

    return {
      closeModel,
      currentLabel,
      groupLabel,
    };
  },
  render() {
    return h("li", {
      class: [
        "a_select__ul_closeable__item",
        {
          a_select__ul_closeable__item_invalid: this.data.__invalidEntry__,
        },
      ],
    }, [
      this.slotName && this.$slots[this.slotName] ?
        this.$slots[this.slotName]({
          item: this.data,
          label: this.currentLabel,
          inDropdown: false,
        }) :
        h("span", [
          this.groupLabel ?
            h(ATranslation, {
              alwaysTranslate: this.alwaysTranslate,
              tag: "span",
              html: this.groupLabel,
              extra: this.data.extra,
              textAfter: ":&nbsp;",
            }) :
            "",
          h(ATranslation, {
            alwaysTranslate: this.alwaysTranslate,
            tag: "span",
            html: this.currentLabel,
            extra: this.data.extra,
          }),
        ]),

      !this.hideDeleteButton && !this.disabled ?
        h(AElement, {
          class: "a_btn a_btn_link a_select__ul_closeable__item__btn",
          disabled: this.disabled,
          iconLeft: Close,
          prevent: true,
          stop: true,
          // reachable with Tab (the values are next to the combobox), the name says which value is removed
          textScreenReader: "_A_SELECT_REMOVE_{{label}}_",
          extra: {
            label: filterStripHtml(getTranslatedText({ placeholder: this.currentLabel, extra: this.data.extra }) || ""),
          },
          type: "button",
          onClick: this.closeModel,
        }) :
        "",
    ]);
  },
};
