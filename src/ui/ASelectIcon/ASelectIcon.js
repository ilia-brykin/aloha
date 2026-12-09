import {
  h,
} from "vue";

import ASelect from "../ASelect/ASelect";
import ASelectIconSlot from "./ASelectIconSlot/ASelectIconSlot";

import EventsAPI from "./compositionAPI/EventsAPI";
import IconsAPI from "./compositionAPI/IconsAPI";
import TypeAPI from "./compositionAPI/TypeAPI";
import {
  getVirtualProps,
} from "../../compositionAPI/VirtualListAPI";

import APlacements from "../../const/placements";
import ChevronDown from "../../AIcon/Icons/ChevronDown";
import {
  getPropDefault,
} from "../../plugins/AComponentsPlugin";
import {
  uniqueId,
} from "lodash-es";

export default {
  name: "ASelectIcon",
  inheritAttrs: false,
  props: {
    alwaysTranslate: {
      type: Boolean,
      required: false,
    },
    buttonClass: {
      type: String,
      required: false,
      default: () => getPropDefault({ componentName: "ASelectIcon", propName: "buttonClass" }),
    },
    buttonClassDefault: {
      type: [String, Object],
      required: false,
      default: "a_form_control a_select_toggle",
    },
    caretIcon: {
      type: [String, Object],
      required: false,
      default: () => getPropDefault({ componentName: "ASelectIcon", propName: "caretIcon", defaultValue: ChevronDown }),
    },
    change: {
      type: Function,
      required: false,
      default: () => {},
    },
    class: {
      type: [String, Object],
      required: false,
    },
    countMultiselect: {
      type: Number,
      required: false,
      default: () => getPropDefault({ componentName: "ASelectIcon", propName: "countMultiselect", defaultValue: 4 }),
    },
    data: {
      type: Array,
      required: false,
      default: undefined,
    },
    dependencies: {
      type: [Array, Object],
      required: false,
      default: undefined,
    },
    deselectable: {
      type: Boolean,
      required: false,
      default: () => getPropDefault({ componentName: "ASelectIcon", propName: "deselectable", defaultValue: true }),
    },
    disabled: {
      type: Boolean,
      required: false,
    },
    errors: {
      type: [String, Array],
      required: false,
      default: undefined,
    },
    errorsAll: {
      type: Object,
      required: false,
      default: () => ({}),
    },
    exceededItemsDeletable: {
      type: Boolean,
      required: false,
      default: () => getPropDefault({
        componentName: "ASelectIcon",
        propName: "exceededItemsDeletable",
        defaultValue: true,
      }),
    },
    excludeRenderAttributes: {
      type: Array,
      required: false,
      default: () => [],
    },
    extra: {
      type: Object,
      required: false,
      default: undefined,
    },
    hasCaret: {
      type: Boolean,
      required: false,
      default: true,
    },
    hideHelpTextWithoutTranslation: {
      type: Boolean,
      required: false,
      default: false,
    },
    helpText: {
      type: String,
      required: false,
    },
    htmlId: {
      type: String,
      required: false,
      default: undefined,
    },
    id: {
      type: [String, Number],
      required: false,
      default: () => uniqueId("a_select_icon_"),
    },
    idPrefix: {
      type: String,
      required: false,
      default: undefined,
    },
    inBody: {
      type: Boolean,
      required: false,
      default: () => getPropDefault({ componentName: "ASelectIcon", propName: "inBody", defaultValue: true }),
    },
    isCloseByClick: {
      type: Boolean,
      required: false,
      default: () => getPropDefault({ componentName: "ASelectIcon", propName: "isCloseByClick" }),
    },
    isDeselectAll: {
      type: Boolean,
      required: false,
      default: () => getPropDefault({ componentName: "ASelectIcon", propName: "isDeselectAll", defaultValue: false }),
    },
    isHide: {
      type: Boolean,
      required: false,
    },
    isLabelFloat: {
      type: Boolean,
      required: false,
      default: undefined,
    },
    labelPosition: {
      type: String,
      required: false,
      default: undefined,
      validator: value => ["float", "inset", "top"].indexOf(value) !== -1,
    },
    isRender: {
      type: Boolean,
      required: false,
      default: true,
    },
    isSelectAll: {
      type: Boolean,
      required: false,
      default: () => getPropDefault({ componentName: "ASelectIcon", propName: "isSelectAll", defaultValue: false }),
    },
    isSelectionCloseable: {
      type: Boolean,
      required: false,
      default: () => getPropDefault({
        componentName: "ASelectIcon",
        propName: "isSelectionCloseable",
        defaultValue: true,
      }),
    },
    keyDisabled: {
      type: String,
      required: false,
      default: () => getPropDefault({ componentName: "ASelectIcon", propName: "keyDisabled" }),
    },
    keyDisabledCallback: {
      type: Function,
      required: false,
      default: undefined,
    },
    keyGroup: {
      type: [String, Number, Array],
      required: false,
      default: () => getPropDefault({ componentName: "ASelectIcon", propName: "keyGroup" }),
    },
    keyGroupLabelCallback: {
      type: Function,
      required: false,
      default: undefined,
    },
    keyId: {
      type: String,
      required: false,
      default: "value",
    },
    keyLabel: {
      type: String,
      required: false,
      default: "label",
    },
    keyLabelCallback: {
      type: Function,
      required: false,
      default: undefined,
    },
    keyTitle: {
      type: String,
      required: false,
      default: () => getPropDefault({ componentName: "ASelectIcon", propName: "keyTitle" }),
    },
    keyTitleCallback: {
      type: Function,
      required: false,
      default: undefined,
    },
    label: {
      type: [String, Number],
      required: false,
      default: undefined,
    },
    labelClass: {
      type: [String, Object],
      required: false,
      default: undefined,
    },
    hideLabelDescriptionWithoutTranslation: {
      type: Boolean,
      required: false,
      default: false,
    },
    labelDescription: {
      type: String,
      required: false,
      default: undefined,
    },
    labelScreenReader: {
      type: String,
      required: false,
      default: undefined,
    },
    maxCountMultiselect: {
      type: Number,
      required: false,
      default: () => getPropDefault({ componentName: "ASelectIcon", propName: "maxCountMultiselect" }),
      validator: value => value > 0,
    },
    menuWidthType: {
      type: String,
      required: false,
      default: () => getPropDefault({
        componentName: "ASelectIcon",
        propName: "menuWidthType",
        defaultValue: "as_button",
      }),
      validator: value => ["as_button", "by_content"].indexOf(value) !== -1,
    },
    modelDependencies: {
      type: Object,
      required: false,
      default: () => ({}),
    },
    modelUndefined: {
      required: false,
      default: null,
    },
    modelValue: {
      type: [String, Array],
      required: false,
      default: () => getPropDefault({ componentName: "ASelectIcon", propName: "modelValue" }),
    },
    options: {
      type: Object,
      required: false,
      default: () => ({}),
    },
    placeholder: {
      type: String,
      required: false,
      default: undefined,
    },
    placement: {
      type: String,
      required: false,
      default: () => getPropDefault({
        componentName: "ASelectIcon",
        propName: "placement",
        defaultValue: "bottom-end",
      }),
      validator: placement => APlacements.indexOf(placement) !== -1,
    },
    popperContainerId: {
      type: String,
      required: false,
      default: () => getPropDefault({
        componentName: "ASelectIcon",
        propName: "popperContainerId",
        defaultValue: "a_select_container",
      }),
    },
    readonly: {
      type: Boolean,
      required: false,
    },
    readonlyValueParentClass: {
      type: [String, Object, Array],
      required: false,
      default: undefined,
    },
    readonlyDefault: {
      type: String,
      required: false,
      default: () => getPropDefault({ componentName: "ASelectIcon", propName: "readonlyDefault", defaultValue: "" }),
    },
    required: {
      type: Boolean,
      required: false,
      default: false,
    },
    search: {
      type: Boolean,
      required: false,
      default: true,
    },
    searchTextInHtml: {
      type: Boolean,
      required: false,
      default: () => getPropDefault({
        componentName: "ASelectIcon",
        propName: "searchTextInHtml",
        defaultValue: false,
      }),
    },
    searchTimeout: {
      type: Number,
      required: false,
      default: () => getPropDefault({ componentName: "ASelectIcon", propName: "searchTimeout", defaultValue: 0 }),
    },
    selectMenuClass: {
      type: [String, Object],
      required: false,
      default: undefined,
    },
    slotName: {
      type: String,
      required: false,
      default: "icon",
    },
    sortOrder: {
      type: String,
      required: false,
      default: () => getPropDefault({ componentName: "ASelectIcon", propName: "sortOrder" }),
      validator: value => ["asc", "desc"].indexOf(value) !== -1,
    },
    textDeselectAll: {
      type: String,
      required: false,
      default: () => getPropDefault({
        componentName: "ASelectIcon",
        propName: "textDeselectAll",
        defaultValue: "_A_SELECT_DESELECT_ALL_",
      }),
    },
    textSelectAll: {
      type: String,
      required: false,
      default: () => getPropDefault({
        componentName: "ASelectIcon",
        propName: "textSelectAll",
        defaultValue: "_A_SELECT_SELECT_ALL_",
      }),
    },
    translateGroup: {
      type: Boolean,
      required: false,
      default: () => getPropDefault({ componentName: "ASelectIcon", propName: "translateGroup", defaultValue: false }),
    },
    type: {
      type: String,
      required: false,
      default: () => getPropDefault({ componentName: "ASelectIcon", propName: "type", defaultValue: "select" }),
      validator: value => ["select", "selectIcon", "multiselect", "multiselectIcon"].indexOf(value) !== -1,
    },
    ...getVirtualProps({ componentName: "ASelectIcon" }),
  },
  emits: [
    "blur",
    "focus",
    "open",
    "update:modelValue",
  ],
  setup(props, context) {
    const {
      iconsLocal,
    } = IconsAPI(props);

    const {
      blur,
      focus,
      open,
      updateModelValue,
    } = EventsAPI(context);

    const {
      typeLocal,
    } = TypeAPI(props);

    return {
      blur,
      focus,
      iconsLocal,
      open,
      typeLocal,
      updateModelValue,
    };
  },
  render() {
    return h(ASelect, {
      ...this.$props,
      type: this.typeLocal,
      data: this.iconsLocal,
      onBlur: this.blur,
      onFocus: this.focus,
      onOpen: this.open,
      "onUpdate:modelValue": this.updateModelValue,
    }, {
      icon: ({ item, label, labelFiltered, inDropdown }) => {
        return h(ASelectIconSlot, {
          icon: item.value,
          label: label,
          labelFiltered: labelFiltered,
          inDropdown: inDropdown,
        });
      },
      ...this.$slots,
    });
  },
};
