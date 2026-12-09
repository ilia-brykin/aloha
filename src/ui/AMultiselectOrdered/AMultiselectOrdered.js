import {
  computed,
  h,
  provide,
  watch,
} from "vue";

import AElement from "../../AElement/AElement";
import AErrorsText from "../AErrorsText/AErrorsText";
import AFormHelpText from "../AFormHelpText/AFormHelpText";
import AFormLabelDescription from "../AFormLabelDescription/AFormLabelDescription";
import AFormReadonly from "../AFormReadonly/AFormReadonly";
import AMultiselectOrderedItem from "./AMultiselectOrderedItem/AMultiselectOrderedItem";
import ASelect from "../ASelect/ASelect";
import ASelectLabelElement from "../ASelect/ASelectLabelElement/ASelectLabelElement";
import ATranslation from "../../ATranslation/ATranslation";

import AllAPI from "./compositionAPI/AllAPI";
import AttributesAPI from "./compositionAPI/AttributesAPI";
import DataAPI from "./compositionAPI/DataAPI";
import ModelAPI from "./compositionAPI/ModelAPI";
import TextsAPI from "./compositionAPI/TextsAPI";
import UIExcludeRenderAttributesAPI from "../compositionApi/UIExcludeRenderAttributesAPI";
import UiAPI from "../compositionApi/UiAPI";
import UiDataFromServerAPI from "../compositionApi/UiDataFromServerAPI";
import UiDataSortAPI from "../compositionApi/UiDataSortAPI";
import UiDataWatchEmitAPI from "../compositionApi/UiDataWatchEmitAPI";
import UiDataWithKeyIdAndLabelAPI from "../compositionApi/UiDataWithKeyIdAndLabelAPI";
import UiLoadingAPI from "../compositionApi/UiLoadingAPI";
import UiStyleHideAPI from "../compositionApi/UiStyleHideAPI";
import UiTextAfterLabelAPI from "../compositionApi/UiTextAfterLabelAPI";
import {
  getVirtualProps,
} from "../../compositionAPI/VirtualListAPI";

import APlacements from "../../const/placements";
import ChevronDown from "../../AIcon/Icons/ChevronDown";
import ChevronUp from "../../AIcon/Icons/ChevronUp";
import Trash from "../../AIcon/Icons/Trash";
import {
  AIsDataPreparedInjection,
} from "../const/UiInjectionKeys";
import {
  AMultiselectOrderedTexts,
} from "./utils/texts";
import {
  getPropDefault,
} from "../../plugins/AComponentsPlugin";
import {
  uniqueId,
} from "lodash-es";

export default {
  name: "AMultiselectOrdered",
  inheritAttrs: false,
  props: {
    alwaysTranslate: {
      type: Boolean,
      required: false,
    },
    apiSaveId: {
      type: String,
      required: false,
      default: undefined,
    },
    attributesBtnDeselectAll: {
      type: Object,
      required: false,
      default: () => getPropDefault({
        componentName: "AMultiselectOrdered",
        propName: "attributesBtnDeselectAll",
        defaultValue: {},
      }),
    },
    attributesBtnSelectAll: {
      type: Object,
      required: false,
      default: () => getPropDefault({
        componentName: "AMultiselectOrdered",
        propName: "attributesBtnSelectAll",
        defaultValue: {},
      }),
    },
    attributesFieldset: {
      type: Object,
      required: false,
      default: () => getPropDefault({
        componentName: "AMultiselectOrdered",
        propName: "attributesFieldset",
        defaultValue: {},
      }),
    },
    btnDeleteClass: {
      type: [String, Object],
      required: false,
      default: () => getPropDefault({
        componentName: "AMultiselectOrdered",
        propName: "btnDeleteClass",
        defaultValue: "a_btn a_btn_primary",
      }),
    },
    btnDeleteIcon: {
      type: String,
      required: false,
      default: () => getPropDefault({
        componentName: "AMultiselectOrdered",
        propName: "btnDeleteIcon",
        defaultValue: Trash,
      }),
    },
    btnDownClass: {
      type: [String, Object],
      required: false,
      default: () => getPropDefault({
        componentName: "AMultiselectOrdered",
        propName: "btnDownClass",
        defaultValue: "a_btn a_btn_outline_secondary",
      }),
    },
    btnDownIcon: {
      type: String,
      required: false,
      default: () => getPropDefault({
        componentName: "AMultiselectOrdered",
        propName: "btnDownIcon",
        defaultValue: ChevronDown,
      }),
    },
    btnGroupClass: {
      type: [String, Object, Array],
      required: false,
      default: () => getPropDefault({
        componentName: "AMultiselectOrdered",
        propName: "btnGroupClass",
        defaultValue: "a_btn_group",
      }),
    },
    btnUpClass: {
      type: [String, Object],
      required: false,
      default: () => getPropDefault({
        componentName: "AMultiselectOrdered",
        propName: "btnUpClass",
        defaultValue: "a_btn a_btn_outline_secondary",
      }),
    },
    btnUpIcon: {
      type: String,
      required: false,
      default: () => getPropDefault({
        componentName: "AMultiselectOrdered",
        propName: "btnUpIcon",
        defaultValue: ChevronUp,
      }),
    },
    change: {
      type: Function,
      required: false,
      default: () => {},
    },
    classFieldset: {
      type: [String, Object],
      required: false,
      default: () => getPropDefault({ componentName: "AMultiselectOrdered", propName: "classFieldset" }),
    },
    data: {
      type: Array,
      required: false,
      default: undefined,
    },
    dataExtra: {
      type: Array,
      required: false,
      default: () => [],
    },
    mergeData: {
      type: Boolean,
      required: false,
      default: false,
    },
    dependencies: {
      type: [Array, Object],
      required: false,
      default: undefined,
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
    errorsClass: {
      type: [String, Object],
      required: false,
      default: undefined,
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
    hasBorder: {
      type: Boolean,
      required: false,
      default: () => getPropDefault({
        componentName: "AMultiselectOrdered",
        propName: "hasBorder",
        defaultValue: true,
      }),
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
      default: () => uniqueId("a_m_select_ordered_"),
    },
    idPrefix: {
      type: String,
      required: false,
      default: undefined,
    },
    isDataSimpleArray: {
      type: Boolean,
      required: false,
      default: undefined,
    },
    isDeselectAll: {
      type: Boolean,
      required: false,
      default: () => getPropDefault({
        componentName: "AMultiselectOrdered",
        propName: "isDeselectAll",
        defaultValue: false,
      }),
    },
    isHide: {
      type: Boolean,
      required: false,
    },
    isRender: {
      type: Boolean,
      required: false,
      default: true,
    },
    isSelectAll: {
      type: Boolean,
      required: false,
      default: () => getPropDefault({
        componentName: "AMultiselectOrdered",
        propName: "isSelectAll",
        defaultValue: false,
      }),
    },
    keyDisabled: {
      type: String,
      required: false,
      default: () => getPropDefault({ componentName: "AMultiselectOrdered", propName: "keyDisabled" }),
    },
    keyDisabledCallback: {
      type: Function,
      required: false,
      default: undefined,
    },
    keyGroup: {
      type: [String, Number, Array],
      required: false,
      default: () => getPropDefault({ componentName: "AMultiselectOrdered", propName: "keyGroup" }),
    },
    keyGroupLabelCallback: {
      type: Function,
      required: false,
      default: undefined,
    },
    keyId: {
      type: String,
      required: false,
      default: () => getPropDefault({ componentName: "AMultiselectOrdered", propName: "keyId", defaultValue: "value" }),
    },
    keyLabel: {
      type: String,
      required: false,
      default: () => getPropDefault({
        componentName: "AMultiselectOrdered",
        propName: "keyLabel",
        defaultValue: "label",
      }),
    },
    keyLabelCallback: {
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
      required: false,
      default: () => getPropDefault({ componentName: "AMultiselectOrdered", propName: "labelClass" }),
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
    labelTitle: {
      type: [String, Number],
      required: false,
      default: undefined,
    },
    listItemClass: {
      type: [String, Object, Array],
      required: false,
      default: () => getPropDefault({
        componentName: "AMultiselectOrdered",
        propName: "listItemClass",
        defaultValue: "a_list_group__item",
      }),
    },
    loading: {
      type: Boolean,
      required: false,
      default: false,
    },
    modelDependencies: {
      type: Object,
      required: false,
      default: () => ({}),
    },
    modelValue: {
      type: Array,
      required: false,
      default: () => [],
    },
    options: {
      type: Object,
      required: false,
      default: () => ({}),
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
      default: () => getPropDefault({
        componentName: "AMultiselectOrdered",
        propName: "readonlyDefault",
        defaultValue: "",
      }),
    },
    required: {
      type: Boolean,
      required: false,
      default: false,
    },
    search: {
      type: Boolean,
      required: false,
      default: () => getPropDefault({ componentName: "AMultiselectOrdered", propName: "search", defaultValue: false }),
    },
    searchApi: {
      type: Boolean,
      required: false,
      default: () => getPropDefault({
        componentName: "AMultiselectOrdered",
        propName: "searchApi",
        defaultValue: false,
      }),
    },
    searchApiKey: {
      type: String,
      required: false,
      default: () => getPropDefault({ componentName: "AMultiselectOrdered", propName: "searchApiKey" }),
    },
    searchInGroup: {
      type: Boolean,
      required: false,
      default: () => getPropDefault({
        componentName: "AMultiselectOrdered",
        propName: "searchInGroup",
        defaultValue: false,
      }),
    },
    searchOutside: {
      type: Boolean,
      required: false,
      default: () => getPropDefault({
        componentName: "AMultiselectOrdered",
        propName: "searchOutside",
        defaultValue: false,
      }),
    },
    searchTextInHtml: {
      type: Boolean,
      required: false,
      default: () => getPropDefault({
        componentName: "AMultiselectOrdered",
        propName: "searchTextInHtml",
        defaultValue: false,
      }),
    },
    searchTimeout: {
      type: Number,
      required: false,
      default: () => getPropDefault({
        componentName: "AMultiselectOrdered",
        propName: "searchTimeout",
        defaultValue: 0,
      }),
    },
    selectButtonClass: {
      type: String,
      required: false,
      default: () => getPropDefault({ componentName: "AMultiselectOrdered", propName: "selectButtonClass" }),
    },
    selectButtonClassDefault: {
      type: [String, Object],
      required: false,
      default: () => getPropDefault({
        componentName: "AMultiselectOrdered",
        propName: "selectButtonClassDefault",
        defaultValue: "a_form_control a_select_toggle",
      }),
    },
    selectCaretIcon: {
      type: [String, Object],
      required: false,
      default: () => getPropDefault({
        componentName: "AMultiselectOrdered",
        propName: "selectCaretIcon",
        defaultValue: ChevronDown,
      }),
    },
    selectHasCaret: {
      type: Boolean,
      required: false,
      default: () => getPropDefault({
        componentName: "AMultiselectOrdered",
        propName: "selectHasCaret",
        defaultValue: true,
      }),
    },
    selectInBody: {
      type: Boolean,
      required: false,
      default: () => getPropDefault({
        componentName: "AMultiselectOrdered",
        propName: "selectInBody",
        defaultValue: true,
      }),
    },
    selectIsCloseByClick: {
      type: Boolean,
      required: false,
      default: () => getPropDefault({
        componentName: "AMultiselectOrdered",
        propName: "selectIsCloseByClick",
        defaultValue: false,
      }),
    },
    selectIsLabelFloat: {
      type: Boolean,
      required: false,
      default: () => getPropDefault({
        componentName: "AMultiselectOrdered",
        propName: "selectIsLabelFloat",
        defaultValue: true,
      }),
    },
    selectLabelPosition: {
      type: String,
      required: false,
      default: () => getPropDefault({ componentName: "AMultiselectOrdered", propName: "selectLabelPosition" }),
      validator: value => ["float", "inset", "top"].indexOf(value) !== -1,
    },
    selectIsSelectionCloseable: {
      type: Boolean,
      required: false,
      default: () => getPropDefault({
        componentName: "AMultiselectOrdered",
        propName: "selectIsSelectionCloseable",
        defaultValue: true,
      }),
    },
    selectLabel: {
      type: [String, Number],
      required: false,
      default: () => getPropDefault({
        componentName: "AMultiselectOrdered",
        propName: "selectLabel",
        defaultValue: "_A_MULTISELECT_ORDERED_LABEL_SELECT_",
      }),
    },
    selectLabelClass: {
      type: [String, Object],
      required: false,
      default: () => getPropDefault({ componentName: "AMultiselectOrdered", propName: "selectLabelClass" }),
    },
    selectLabelScreenReader: {
      type: String,
      required: false,
      default: undefined,
    },
    selectMenuClass: {
      type: [String, Object],
      required: false,
      default: () => getPropDefault({ componentName: "AMultiselectOrdered", propName: "selectMenuClass" }),
    },
    selectMenuWidthType: {
      type: String,
      required: false,
      default: () => getPropDefault({
        componentName: "AMultiselectOrdered",
        propName: "selectMenuWidthType",
        defaultValue: "as_button",
      }),
      validator: value => ["as_button", "by_content"].indexOf(value) !== -1,
    },
    selectPlaceholder: {
      type: String,
      required: false,
      default: undefined,
    },
    selectPlacement: {
      type: String,
      required: false,
      default: () => getPropDefault({
        componentName: "AMultiselectOrdered",
        propName: "selectPlacement",
        defaultValue: "bottom-end",
      }),
      validator: placement => APlacements.indexOf(placement) !== -1,
    },
    selectPopperContainerId: {
      type: String,
      required: false,
      default: () => getPropDefault({
        componentName: "AMultiselectOrdered",
        propName: "selectPopperContainerId",
        defaultValue: "a_select_container",
      }),
    },
    slotName: {
      type: String,
      required: false,
      default: () => getPropDefault({ componentName: "AMultiselectOrdered", propName: "slotName" }),
    },
    sortOrder: {
      type: String,
      required: false,
      default: () => getPropDefault({
        componentName: "AMultiselectOrdered",
        propName: "sortOrder",
        defaultValue: "asc",
      }),
      validator: value => ["asc", "desc"].indexOf(value) !== -1,
    },
    sortOrderGroup: {
      type: String,
      required: false,
      default: () => getPropDefault({
        componentName: "AMultiselectOrdered",
        propName: "sortOrderGroup",
        defaultValue: "asc",
      }),
      validator: value => ["asc", "desc"].indexOf(value) !== -1,
    },
    texts: {
      type: Object,
      required: false,
      default: () => getPropDefault({
        componentName: "AMultiselectOrdered",
        propName: "texts",
        defaultValue: {
          ...AMultiselectOrderedTexts,
        },
      }),
    },
    translateData: {
      type: Boolean,
      required: false,
      default: () => getPropDefault({
        componentName: "AMultiselectOrdered",
        propName: "translateData",
        defaultValue: false,
      }),
    },
    translateGroup: {
      type: Boolean,
      required: false,
      default: () => getPropDefault({
        componentName: "AMultiselectOrdered",
        propName: "translateGroup",
        defaultValue: false,
      }),
    },
    url: {
      type: String,
      required: false,
      default: undefined,
    },
    urlRetrieve: {
      type: String,
      required: false,
      default: undefined,
    },
    urlParams: {
      type: Object,
      required: false,
      default: undefined,
    },
    urlRetrieveParams: {
      type: Object,
      required: false,
      default: undefined,
    },
    urlTemplateData: {
      type: Object,
      required: false,
      default: undefined,
    },
    ...getVirtualProps({ componentName: "AMultiselectOrdered" }),
  },
  emits: [
    "blur",
    "focus",
    "onSearchOutside",
    "open",
    "update:modelValue",
    "updateData",
  ],
  setup(props, context) {
    const {
      attributesToExcludeFromRender,
    } = UIExcludeRenderAttributesAPI(props);

    const {
      componentStyleHide,
    } = UiStyleHideAPI(props);

    const {
      textAfterLabel,
    } = UiTextAfterLabelAPI(props);

    const {
      textBtnDeleteTitle,
      textBtnDownTitle,
      textBtnGroupAriaLabel,
      textBtnUpTitle,
      textDeselectAll,
      textGroupAllAriaLabel,
      textModelEmpty,
      textSelectAll,
    } = TextsAPI(props);

    const {
      ariaDescribedbyLocal,
      changeModel,
      clearModel,
      errorsId,
      helpTextId,
      htmlIdLocal,
      isErrors,
      labelDescriptionId,
      onBlur,
      onFocus,
    } = UiAPI(props, context);

    const {
      idForSelect,
    } = AttributesAPI(props, {
      htmlIdLocal,
    });

    const {
      dataFromRetrieve,
      dataFromServer,
      dataExtraLocal,
      dataKeyByKeyIdLocal,
      dataLocal,
      hasDataExtra,
    } = UiDataWithKeyIdAndLabelAPI(props);

    const {
      loadDataFromServer,
      loadDataFromServerForRetrieve,
      loadDataFromServerForSearchAPI,
      loadingDataFromServer,
      loadingSearchApi,
      updateUrlPropsComputed,
      urlPropsComputed,
    } = UiDataFromServerAPI(props, {
      changeModel,
      dataExtraLocal,
      dataFromRetrieve,
      dataFromServer,
    });

    const {
      loadingLocal,
    } = UiLoadingAPI(props, {
      loadingDataFromServer,
    });

    UiDataWatchEmitAPI(context, {
      dataKeyByKeyIdLocal,
      dataLocal,
    });

    const {
      changeModelFromSelect,
      deleteItem,
      modelValueFiltered,
      onDownItem,
      onUpItem,
    } = ModelAPI(props, {
      changeModel,
      dataKeyByKeyIdLocal,
    });

    const {
      dataSort,
    } = UiDataSortAPI(props, {
      data: dataLocal,
    });

    const {
      dataExtraLocalFiltered,
      dataSortFiltered,
    } = DataAPI(props, {
      dataExtraLocal,
      dataSort,
      modelValueFiltered,
    });

    const orderedItems = computed(() => {
      return modelValueFiltered.value.map((item, index) => {
        const data = dataKeyByKeyIdLocal.value[item] || {};

        return {
          data,
          index,
          isInvalid: !!data.__invalidEntry__,
          modelValue: item,
        };
      });
    });

    const validOrderedItems = computed(() => {
      return orderedItems.value.filter(item => !item.isInvalid);
    });

    const invalidOrderedItems = computed(() => {
      return orderedItems.value.filter(item => item.isInvalid);
    });

    const {
      deselectAll,
      disabledDeselectAll,
      disabledSelectAll,
      selectAll,
    } = AllAPI(props, {
      changeModel,
      dataExtraLocalFiltered,
      dataSortFiltered,
      modelValueFiltered,
    });

    watch(urlPropsComputed, updateUrlPropsComputed);
    provide(AIsDataPreparedInjection, true);

    loadDataFromServer();
    loadDataFromServerForSearchAPI();
    if (!props.url || props.searchApi) {
      loadDataFromServerForRetrieve();
    }

    return {
      ariaDescribedbyLocal,
      attributesToExcludeFromRender,
      changeModelFromSelect,
      clearModel,
      componentStyleHide,
      dataExtraLocalFiltered,
      dataKeyByKeyIdLocal,
      dataLocal,
      dataSortFiltered,
      deleteItem,
      deselectAll,
      disabledDeselectAll,
      disabledSelectAll,
      errorsId,
      hasDataExtra,
      helpTextId,
      htmlIdLocal,
      idForSelect,
      invalidOrderedItems,
      isErrors,
      labelDescriptionId,
      loadingLocal,
      loadingSearchApi,
      modelValueFiltered,
      onBlur,
      onDownItem,
      onFocus,
      onUpItem,
      selectAll,
      textAfterLabel,
      textBtnDeleteTitle,
      textBtnDownTitle,
      textBtnGroupAriaLabel,
      textBtnUpTitle,
      textDeselectAll,
      textGroupAllAriaLabel,
      textModelEmpty,
      textSelectAll,
      validOrderedItems,
    };
  },
  render() {
    if (!this.isRender) {
      return null;
    }

    if (this.readonly) {
      return h(AFormReadonly, {
        ...this.$attrs,
        valueParentClass: this.readonlyValueParentClass,
        id: this.htmlIdLocal,
        alwaysTranslate: this.alwaysTranslate,
        excludeRenderAttributes: this.excludeRenderAttributes,
        extra: this.extra,
        helpText: this.helpText,
        hideHelpTextWithoutTranslation: this.hideHelpTextWithoutTranslation,
        label: this.label,
        labelClass: this.labelClass,
        labelScreenReader: this.labelScreenReader,
        modelValue: undefined,
        readonlyDefault: this.readonlyDefault,
        required: this.required,
        style: this.componentStyleHide,
        type: "multiselectOrdered",
      }, this.modelValueFiltered.length ?
        () => [
          h("ul", {}, [
            this.modelValueFiltered.map(item => {
              return h(ASelectLabelElement, {
                key: item,
                alwaysTranslate: this.alwaysTranslate,
                data: this.dataKeyByKeyIdLocal[item] || {},
                slotName: this.slotName,
                tag: "li",
              }, this.$slots);
            }),
          ]),
        ] :
        "");
    }

    return h("div", {
      ...this.$attrs,
      style: this.componentStyleHide,
      type: undefined,
      ...this.attributesToExcludeFromRender,
    }, [
      h("div", {
        class: "a_form_element__parent",
      }, [
        h("fieldset", {
          id: this.htmlIdLocal,
          tabindex: -1,
          class: ["a_fieldset", this.classFieldset, {
            a_fieldset_invalid: this.isErrors,
            a_fieldset_no_border: !this.hasBorder,
            a_fieldset_with_legend: this.label,
          }],
          "aria-describedby": this.ariaDescribedbyLocal,
          ...this.attributesFieldset,
        }, [
          (this.label || this.labelScreenReader) ?
            h(AElement, {
              type: "text",
              alwaysTranslate: this.alwaysTranslate,
              tag: "legend",
              class: [
                "a_legend",
                {
                  a_legend_invalid: this.isErrors,
                },
                this.labelClass,
              ],
              extra: this.extra,
              html: this.label,
              title: this.labelTitle || this.label,
              textScreenReader: this.labelScreenReader,
              textAfter: this.textAfterLabel,
            }) :
            "",
          h(AFormLabelDescription, {
            hideWithoutTranslation: this.hideLabelDescriptionWithoutTranslation,
            id: this.labelDescriptionId,
            alwaysTranslate: this.alwaysTranslate,
            html: this.labelDescription,
            extra: this.extra,
            isLabelFloat: false,
          }),
          h("div", {
            class: [
              "a_fieldset__content",
            ],
          }, [
            this.validOrderedItems.length ?
              h("ul", {
                class: "a_list_group a_m_select_ordered__ul",
              }, this.validOrderedItems.map(item => {
                return h(AMultiselectOrderedItem, {
                  id: this.htmlIdLocal,
                  key: `${ item.modelValue }_${ item.index }`,
                  alwaysTranslate: this.alwaysTranslate,
                  btnDeleteClass: this.btnDeleteClass,
                  btnDeleteIcon: this.btnDeleteIcon,
                  btnDeleteTitle: this.textBtnDeleteTitle,
                  btnDownClass: this.btnDownClass,
                  btnDownIcon: this.btnDownIcon,
                  btnDownTitle: this.textBtnDownTitle,
                  btnGroupAriaLabel: this.textBtnGroupAriaLabel,
                  btnGroupClass: this.btnGroupClass,
                  btnUpClass: this.btnUpClass,
                  btnUpIcon: this.btnUpIcon,
                  btnUpTitle: this.textBtnUpTitle,
                  listItemClass: this.listItemClass,
                  data: item.data,
                  disabled: this.disabled,
                  index: item.index,
                  isLastItem: item.index === this.modelValueFiltered.length - 1,
                  modelValue: item.modelValue,
                  slotName: this.slotName,
                  onDeleteItem: this.deleteItem,
                  onUpItem: this.onUpItem,
                  onDownItem: this.onDownItem,
                }, this.$slots);
              })) :
              "",
            this.invalidOrderedItems.length ?
              h("div", {
                class: "a_m_select_ordered__invalid_entries",
              }, [
                this.validOrderedItems.length ?
                  h("div", {
                    class: "a_divider",
                    "aria-hidden": true,
                  }) :
                  "",
                h(ATranslation, {
                  alwaysTranslate: this.alwaysTranslate,
                  class: "text-muted",
                  tag: "strong",
                  text: "_A_MULTISELECT_ORDERED_GROUP_INVALID_ENTRIES_",
                }),
                h("ul", {
                  class: "a_list_group a_m_select_ordered__ul text-muted",
                }, this.invalidOrderedItems.map(item => {
                  return h(AMultiselectOrderedItem, {
                    id: this.htmlIdLocal,
                    key: `${ item.modelValue }_${ item.index }_invalid`,
                    alwaysTranslate: this.alwaysTranslate,
                    btnDeleteClass: this.btnDeleteClass,
                    btnDeleteIcon: this.btnDeleteIcon,
                    btnDeleteTitle: this.textBtnDeleteTitle,
                    btnDownClass: this.btnDownClass,
                    btnDownIcon: this.btnDownIcon,
                    btnDownTitle: this.textBtnDownTitle,
                    btnGroupAriaLabel: this.textBtnGroupAriaLabel,
                    btnGroupClass: this.btnGroupClass,
                    btnUpClass: this.btnUpClass,
                    btnUpIcon: this.btnUpIcon,
                    btnUpTitle: this.textBtnUpTitle,
                    listItemClass: this.listItemClass,
                    data: item.data,
                    disabled: this.disabled,
                    index: item.index,
                    isLastItem: item.index === this.modelValueFiltered.length - 1,
                    modelValue: item.modelValue,
                    slotName: this.slotName,
                    onDeleteItem: this.deleteItem,
                    onUpItem: this.onUpItem,
                    onDownItem: this.onDownItem,
                  }, this.$slots);
                })),
              ]) :
              "",
            this.isDeselectAll || this.isSelectAll || !this.modelValueFiltered.length ?
              h("div", {
                class: "a_m_select_ordered__panel",
              }, [
                !this.modelValueFiltered.length ?
                  h(ATranslation, {
                    class: "a_m_select_ordered__empty",
                    tag: "div",
                    html: this.textModelEmpty,
                  }) :
                  "",

                h(ATranslation, {
                  "aria-label": this.textGroupAllAriaLabel,
                  role: "group",
                  class: "a_btn_group",
                  tag: "div",
                }, () => [
                  this.isSelectAll ?
                    h(AElement, {
                      "aria-disabled": this.disabledSelectAll,
                      type: "button",
                      text: this.textSelectAll,
                      onClick: this.selectAll,
                      ...this.attributesBtnSelectAll,
                      class: [
                        this.attributesBtnDeselectAll.class || "a_btn a_btn_outline_secondary",
                        {
                          disabled: this.disabledSelectAll,
                        },
                      ],
                    }) :
                    "",
                  this.isDeselectAll ?
                    h(AElement, {
                      "aria-disabled": this.disabledDeselectAll,
                      type: "button",
                      text: this.textDeselectAll,
                      onClick: this.deselectAll,
                      ...this.attributesBtnDeselectAll,
                      class: [
                        this.attributesBtnDeselectAll.class || "a_btn a_btn_outline_secondary",
                        {
                          disabled: this.disabledDeselectAll,
                        },
                      ],
                    }) :
                    "",
                ]),
              ]) :
              "",
            h(ASelect, {
              alwaysTranslate: this.alwaysTranslate,
              buttonClass: this.selectButtonClass,
              buttonClassDefault: this.selectButtonClassDefault,
              caretIcon: this.selectCaretIcon,
              change: this.changeModelFromSelect,
              data: this.dataSortFiltered,
              dataExtra: this.dataExtraLocalFiltered,
              disabled: this.disabled,
              extra: this.extra,
              hasCaret: this.selectHasCaret,
              id: this.idForSelect,
              inBody: this.selectInBody,
              isCloseByClick: this.selectIsCloseByClick,
              isLabelFloat: this.selectIsLabelFloat,
              labelPosition: this.selectLabelPosition,
              isSelectionCloseable: this.selectIsSelectionCloseable,
              keyDisabled: this.keyDisabled,
              keyDisabledCallback: this.keyDisabledCallback,
              keyGroup: this.keyGroup,
              keyGroupLabelCallback: this.keyGroupLabelCallback,
              keyId: this.keyId,
              keyLabel: this.keyLabel,
              keyLabelCallback: this.keyLabelCallback,
              label: this.selectLabel,
              labelClass: this.selectLabelClass,
              labelScreenReader: this.selectLabelScreenReader,
              loading: this.loading,
              menuWidthType: this.selectMenuWidthType,
              options: this.options,
              placeholder: this.selectPlaceholder,
              placement: this.selectPlacement,
              popperContainerId: this.selectPopperContainerId,
              search: this.search,
              searchInGroup: this.searchInGroup,
              searchTimeout: this.searchTimeout,
              searchTextInHtml: this.searchTextInHtml,
              selectMenuClass: this.selectMenuClass,
              slotName: this.slotName,
              translateGroup: this.translateGroup,
              type: "multiselect",
              isVirtual: this.isVirtual,
              virtualItemSize: this.virtualItemSize,
              virtualMinItems: this.virtualMinItems,
              virtualOverscan: this.virtualOverscan,
            }, this.$slots),
          ]),
        ]),
        h(AFormHelpText, {
          hideWithoutTranslation: this.hideHelpTextWithoutTranslation,
          id: this.helpTextId,
          alwaysTranslate: this.alwaysTranslate,
          html: this.helpText,
          extra: this.extra,
        }),
        this.isErrors && h(AErrorsText, {
          id: this.errorsId,
          alwaysTranslate: this.alwaysTranslate,
          errors: this.errors,
          errorsClass: this.errorsClass,
        }),
      ]),
    ]);
  },
};
