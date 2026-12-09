import {
  h,
  withDirectives,
} from "vue";

import AIcon from "../../../AIcon/AIcon";
import ATranslation from "../../../ATranslation/ATranslation";

import CheckedAPI from "./compositionAPI/CheckedAPI";
import EventsAPI from "./compositionAPI/EventsAPI";
import UiCheckboxRadioItemAPI from "../../compositionApi/UiCheckboxRadioItemAPI";
import UiDisabledElementAPI from "../../compositionApi/UiDisabledElementAPI";
import UiVisibleElementWithSearchAPI from "../../compositionApi/UiVisibleElementWithSearchAPI";

import ASafeHtml from "../../../directives/ASafeHtml";

const CheckLg = `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-check-lg" viewBox="0 0 16 16">
  <path d="M12.736 3.97a.733.733 0 0 1 1.047 0c.286.289.29.756.01 1.05L7.88 12.01a.733.733 0 0 1-1.065.02L3.217 8.384a.757.757 0 0 1 0-1.06.733.733 0 0 1 1.047 0l3.052 3.093 5.4-6.425z"/>
</svg>`;

export default {
  name: "ASelectElement",
  props: {
    alwaysTranslate: {
      type: Boolean,
      required: false,
    },
    dataItem: {
      type: Object,
      required: true,
    },
    disabled: {
      type: Boolean,
      required: false,
    },
    id: {
      type: String,
      required: true,
    },
    isHiddenWithSearch: {
      type: Boolean,
      required: false,
    },
    itemIndex: {
      type: Number,
      required: true,
    },
    keyDisabled: {
      type: String,
      required: false,
      default: undefined,
    },
    keyDisabledCallback: {
      type: Function,
      required: false,
      default: undefined,
    },
    modelSearch: {
      type: String,
      required: false,
      default: undefined,
    },
    modelValue: {
      type: [String, Number, Boolean, Array],
      required: false,
    },
    searching: {
      type: Boolean,
      required: false,
    },
    searchingElements: {
      type: Object,
      required: true,
    },
    searchTextInHtml: {
      type: Boolean,
      required: false,
    },
    showElementWennGroupFound: {
      type: Boolean,
      required: false,
    },
    slotName: {
      type: String,
      required: false,
      default: undefined,
    },
    type: {
      type: String,
      required: true,
    },
    virtualGroupLabels: {
      type: Array,
      required: false,
      default: undefined,
    },
    virtualIndex: {
      type: Number,
      required: false,
      default: undefined,
    },
    virtualItemSize: {
      type: Number,
      required: false,
      default: undefined,
    },
    virtualItemsCount: {
      type: Number,
      required: false,
      default: undefined,
    },
    virtualPosinset: {
      type: Number,
      required: false,
      default: undefined,
    },
    virtualStyle: {
      type: Object,
      required: false,
      default: undefined,
    },
  },
  emits: [
    "changeModelValue",
  ],
  setup(props, context) {
    const {
      idLocal,
      labelLocal,
      valueLocal,
    } = UiCheckboxRadioItemAPI(props);

    const {
      isChecked,
    } = CheckedAPI(props, {
      valueLocal,
    });

    const {
      disabledElement,
    } = UiDisabledElementAPI(props);

    const {
      onClick,
      onKeydown,
    } = EventsAPI(props, context, {
      disabledElement,
      isChecked,
      valueLocal,
    });

    const {
      currentLabelFiltered,
      dataHideWithSearch,
      styleWithSearch,
    } = UiVisibleElementWithSearchAPI(props, {
      labelLocal,
      valueLocal,
    });

    return {
      currentLabelFiltered,
      dataHideWithSearch,
      disabledElement,
      idLocal,
      isChecked,
      labelLocal,
      onClick,
      onKeydown,
      styleWithSearch,
    };
  },
  render() {
    return h("div", {
      "aria-selected": this.isChecked,
      "aria-posinset": this.virtualIndex === undefined ? undefined : (this.virtualPosinset ?? this.virtualIndex) + 1,
      "aria-setsize": this.virtualIndex === undefined ? undefined : this.virtualItemsCount,
      "data-virtual-index": this.virtualIndex,
      class: ["a_select__menu__link a_select__element_clickable", {
        a_select__menu__link_virtual: this.virtualIndex !== undefined,
        a_select__menu__link_invalid: this.dataItem.__invalidEntry__,
        a_select__menu__link_selected: this.isChecked,
        a_select__menu__link_disabled: this.disabledElement,
      }],
      "data-hide": this.dataHideWithSearch,
      disabled: this.disabledElement,
      role: "option",
      style: this.virtualIndex === undefined ?
        this.styleWithSearch :
        { height: `${ this.virtualItemSize }px`, ...this.virtualStyle },
      tabindex: "-1",
      onClick: this.onClick,
      onKeydown: this.onKeydown,
    }, [
      h("span", {
        class: "a_select__menu__link__icon_box",
      }, [
        this.isChecked && h(AIcon, {
          icon: CheckLg,
        }),
      ]),
      this.slotName && this.$slots[this.slotName] ?
        this.$slots[this.slotName]({
          id: this.id,
          item: this.dataItem,
          itemIndex: this.itemIndex,
          label: this.labelLocal,
          labelFiltered: this.currentLabelFiltered,
          inDropdown: true,
        }) :
        withDirectives(h("span"), [
          [ASafeHtml, this.currentLabelFiltered],
        ]),
      // virtual list with groups: the header can be not in the DOM, the option says its groups
      !!this.virtualGroupLabels?.length && h(ATranslation, {
        class: "a_sr_only",
        tag: "span",
        html: `, ${ this.virtualGroupLabels.join(", ") }`,
        alwaysTranslate: false,
      }),
    ]);
  },
};
