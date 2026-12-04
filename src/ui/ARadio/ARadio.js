import {
  computed,
  h,
  watch,
} from "vue";

import ACheckboxRadioGroups from "../ACheckboxRadioGroups/ACheckboxRadioGroups";
import ACloak from "../../ACloak/ACloak";
import AElement from "../../AElement/AElement";
import AErrorsText from "../AErrorsText/AErrorsText";
import AFormHelpText from "../AFormHelpText/AFormHelpText";
import AFormLabelDescription from "../AFormLabelDescription/AFormLabelDescription";
import AFormReadonly from "../AFormReadonly/AFormReadonly";
import AInput from "../AInput/AInput";
import ARadioItem from "./ARadioItem/ARadioItem";
import ATranslation from "../../ATranslation/ATranslation";

import AttributesAPI from "../ACheckbox/compositionAPI/AttributesAPI";
import ChangeAPI from "./compositionAPI/ChangeAPI";
import ReadonlyAPI from "./compositionAPI/ReadonlyAPI";
import UIDataGroupAPI from "../compositionApi/UIDataGroupAPI";
import UIExcludeRenderAttributesAPI from "../compositionApi/UIExcludeRenderAttributesAPI";
import UiAPI from "../compositionApi/UiAPI";
import UiCollapseAPI from "../compositionApi/UiCollapseAPI";
import UiDataFromServerAPI from "../compositionApi/UiDataFromServerAPI";
import UiDataSortAPI from "../compositionApi/UiDataSortAPI";
import UiDataWatchEmitAPI from "../compositionApi/UiDataWatchEmitAPI";
import UiDataWithKeyIdAndLabelAPI from "../compositionApi/UiDataWithKeyIdAndLabelAPI";
import UiLoadingAPI from "../compositionApi/UiLoadingAPI";
import UiSearchAPI from "../compositionApi/UiSearchAPI";
import UiStyleHideAPI from "../compositionApi/UiStyleHideAPI";
import UiTextAfterLabelAPI from "../compositionApi/UiTextAfterLabelAPI";

import {
  AKeyId,
} from "../../const/AKeys";
import {
  getPropDefault,
} from "../../plugins/AComponentsPlugin";
import {
  mergeSkeleton,
} from "../../ASkeleton/utils/renderSkeleton";
import {
  uniqueId,
} from "lodash-es";

const Search = `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-search" viewBox="0 0 16 16">
  <path d="M11.742 10.344a6.5 6.5 0 1 0-1.397 1.398h-.001q.044.06.098.115l3.85 3.85a1 1 0 0 0 1.415-1.414l-3.85-3.85a1 1 0 0 0-.115-.1zM12 6.5a5.5 5.5 0 1 1-11 0 5.5 5.5 0 0 1 11 0"/>
</svg>`;

export default {
  name: "ARadio",
  inheritAttrs: false,
  props: {
    alwaysTranslate: {
      type: Boolean,
      required: false,
      default: undefined,
    },
    apiSaveId: {
      type: String,
      required: false,
      default: undefined,
    },
    attributesFieldset: {
      type: Object,
      required: false,
      default: () => ({}),
    },
    change: {
      type: Function,
      required: false,
      default: () => {},
    },
    classButtonGroupDefault: {
      type: [String, Object, Array],
      required: false,
      default: "a_btn a_btn_outline_primary",
    },
    classDataParent: {
      type: [String, Object],
      required: false,
      default: undefined,
    },
    classFieldset: {
      type: [String, Object],
      required: false,
      default: undefined,
    },
    collapsible: {
      type: Boolean,
      required: false,
      default: undefined,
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
      default: undefined,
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
      default: undefined,
    },
    htmlId: {
      type: String,
      required: false,
      default: undefined,
    },
    id: {
      type: [String, Number],
      required: false,
      default: () => uniqueId("a_radio_"),
    },
    idPrefix: {
      type: String,
      required: false,
      default: undefined,
    },
    inline: {
      type: Boolean,
      required: false,
      default: undefined,
    },
    isButtonGroup: {
      type: Boolean,
      required: false,
      default: undefined,
    },
    isCollapsed: {
      type: Boolean,
      required: false,
      default: undefined,
    },
    isDataSimpleArray: {
      type: Boolean,
      required: false,
      default: undefined,
    },
    isHide: {
      type: Boolean,
      required: false,
      default: undefined,
    },
    isModelArray: {
      type: Boolean,
      required: false,
      default: undefined,
    },
    isRender: {
      type: Boolean,
      required: false,
      default: true,
    },
    isWidthAuto: {
      type: Boolean,
      required: false,
      default: undefined,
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
      default: undefined,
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
      type: [String, Number],
      required: false,
      default: undefined,
    },
    loading: {
      type: Boolean,
      required: false,
      default: undefined,
    },
    modelDependencies: {
      type: Object,
      required: false,
      default: () => ({}),
    },
    modelUndefined: {
      type: [String, Number, Object, Array, Boolean],
      required: false,
      default: null,
    },
    modelValue: {
      type: [String, Number, Boolean, Array],
      required: false,
      default: undefined,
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
      default: "",
    },
    required: {
      type: Boolean,
      required: false,
      default: undefined,
    },
    search: {
      type: Boolean,
      required: false,
      default: undefined,
    },
    searchApi: {
      type: Boolean,
      required: false,
      default: undefined,
    },
    searchApiKey: {
      type: String,
      required: false,
      default: undefined,
    },
    searchInGroup: {
      type: Boolean,
      required: false,
      default: undefined,
    },
    searchOutside: {
      type: Boolean,
      required: false,
      default: undefined,
    },
    searchTextInHtml: {
      type: Boolean,
      required: false,
    },
    searchTimeout: {
      type: Number,
      required: false,
      default: 0,
      validator: value => value >= 0,
    },
    skeleton: {
      type: [Boolean, Object],
      required: false,
      default: () => getPropDefault({ componentName: "ARadio", propName: "skeleton", defaultValue: false }),
    },
    slotAppendName: {
      type: String,
      required: false,
      default: undefined,
    },
    slotName: {
      type: String,
      required: false,
      default: undefined,
    },
    sortOrder: {
      type: String,
      required: false,
      default: undefined,
      validator: value => ["asc", "desc"].indexOf(value) !== -1,
    },
    sortOrderGroup: {
      type: String,
      required: false,
      default: undefined,
      validator: value => ["asc", "desc"].indexOf(value) !== -1,
    },
    texts: {
      type: Object,
      required: false,
      default: () => ({
        collapseClose: "_A_FIELDSET_COLLAPSE_CLOSE_",
        collapseOpen: "_A_FIELDSET_COLLAPSE_OPEN_",
        notElementsWithSearch: "_A_RADIO_HAS_NOT_ELEMENTS_WITH_SEARCH_",
        search: "_A_RADIO_SEARCH_",
      }),
    },
    translateData: {
      type: Boolean,
      required: false,
      default: undefined,
    },
    translateGroup: {
      type: Boolean,
      required: false,
      default: false,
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
  },
  emits: [
    "focusin",
    "focusout",
    "onSearchOutside",
    "toggleCollapse",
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
      ariaDescribedbyLocal,
      changeModel,
      errorsId,
      helpTextId,
      htmlIdLocal,
      isErrors,
      labelDescriptionId,
      onFocusin,
      onFocusout,
      rootRef,
    } = UiAPI(props, context);

    const {
      textAfterLabel,
    } = UiTextAfterLabelAPI(props);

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
      onSearchInApi,
      searchApiLocal,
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
      dataSort,
    } = UiDataSortAPI(props, {
      data: dataLocal,
    });

    const {
      dataGrouped,
      groupsForLever,
      hasKeyGroup,
      keyGroupArray,
    } = UIDataGroupAPI(props, {
      data: dataSort,
    });

    const {
      dataGrouped: dataExtraGrouped,
      groupsForLever: groupsForLeverExtra,
    } = UIDataGroupAPI(props, {
      data: dataExtraLocal,
    });

    const validDataSort = computed(() => {
      return dataSort.value.filter(item => !item.__invalidEntry__);
    });

    const invalidDataSort = computed(() => {
      return dataSort.value.filter(item => item.__invalidEntry__);
    });

    const {
      dataGrouped: dataGroupedValid,
      groupsForLever: groupsForLeverValid,
    } = UIDataGroupAPI(props, {
      data: validDataSort,
    });

    const {
      hasNotElementsExtraWithSearch,
      hasNotElementsWithSearch,
      idForButtonSearchOutside,
      modelSearch,
      modelSearchLowerCase,
      modelSearchOutside,
      onSearchOutside,
      searching,
      searchingElements,
      searchingElementsExtra,
      searchingGroups,
      searchingGroupsWithSearchInGroup,
      searchOutsideOrApi,
      searchOutsideRef,
      updateModelSearch,
      updateModelSearchOutside,
    } = UiSearchAPI(props, context, {
      data: dataSort,
      dataExtra: dataExtraLocal,
      groupsForLever,
      groupsForLeverExtra,
      htmlIdLocal,
      hasKeyGroup,
      keyGroupArray,
      searchApiLocal,
      onSearchInApi,
    });

    const {
      onChangeModelValue,
    } = ChangeAPI(props, {
      changeModel,
      dataKeyByKeyIdLocal,
    });

    const {
      iconCollapse,
      initIsCollapsedLocal,
      isCollapsedLocal,
      titleCollapse,
      toggleCollapse,
    } = UiCollapseAPI(props, context);

    const {
      groupId,
    } = AttributesAPI(props, {
      htmlIdLocal,
    });

    const {
      modelValueItemReadonly,
    } = ReadonlyAPI(props, {
      dataKeyByKeyIdLocal,
    });

    watch(urlPropsComputed, updateUrlPropsComputed);

    initIsCollapsedLocal();
    loadDataFromServer();
    loadDataFromServerForSearchAPI();
    if (!props.url || props.searchApi) {
      loadDataFromServerForRetrieve();
    }

    return {
      ariaDescribedbyLocal,
      attributesToExcludeFromRender,
      componentStyleHide,
      dataExtraLocal,
      dataExtraGrouped,
      dataGrouped,
      dataGroupedValid,
      dataSort,
      errorsId,
      groupId,
      groupsForLever,
      groupsForLeverExtra,
      groupsForLeverValid,
      hasDataExtra,
      hasKeyGroup,
      hasNotElementsExtraWithSearch,
      hasNotElementsWithSearch,
      helpTextId,
      htmlIdLocal,
      iconCollapse,
      idForButtonSearchOutside,
      invalidDataSort,
      isCollapsedLocal,
      isErrors,
      labelDescriptionId,
      loadingLocal,
      loadingSearchApi,
      modelSearch,
      modelSearchLowerCase,
      modelSearchOutside,
      modelValueItemReadonly,
      onChangeModelValue,
      onFocusin,
      onFocusout,
      onSearchOutside,
      rootRef,
      searching,
      searchingElements,
      searchingElementsExtra,
      searchingGroups,
      searchingGroupsWithSearchInGroup,
      searchOutsideOrApi,
      searchOutsideRef,
      textAfterLabel,
      titleCollapse,
      toggleCollapse,
      updateModelSearch,
      updateModelSearchOutside,
      validDataSort,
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
        type: "radio",
      }, this.modelValueItemReadonly ?
        () => [
          h(ARadioItem, {
            id: this.htmlIdLocal,
            alwaysTranslate: this.alwaysTranslate,
            dataItem: this.modelValueItemReadonly,
            itemIndex: -1,
            modelValue: this.modelValue,
            readonly: true,
            slotAppendName: this.slotAppendName,
            slotName: this.slotName,
          }, this.$slots),
        ] :
        undefined);
    }

    const hasInvalidEntries = this.invalidDataSort.length > 0;
    const hasEntriesBeforeInvalid = !!(this.validDataSort.length || this.hasDataExtra);
    const renderInvalidEntries = () => {
      if (!hasInvalidEntries) {
        return null;
      }

      return h("div", {
        class: "a_radio__invalid_entries",
      }, [
        hasEntriesBeforeInvalid ?
          h("div", {
            class: "a_divider",
            "aria-hidden": true,
          }) :
          "",
        h(ATranslation, {
          alwaysTranslate: this.alwaysTranslate,
          class: "text-muted",
          tag: "strong",
          text: "_A_RADIO_GROUP_INVALID_ENTRIES_",
        }),
        h("div", {
          class: [
            "a_radio_data",
            {
              a_btn_group: this.isButtonGroup,
            },
            this.classDataParent,
            "text-muted",
          ],
        }, [
          ...this.invalidDataSort.map((item, itemIndex) => {
            return h(ARadioItem, {
              key: item[AKeyId],
              id: this.htmlIdLocal,
              alwaysTranslate: this.alwaysTranslate,
              classButtonGroupDefault: this.classButtonGroupDefault,
              dataItem: item,
              disabled: this.disabled,
              isButtonGroup: this.isButtonGroup,
              isErrors: this.isErrors,
              isWidthAuto: this.isWidthAuto,
              itemIndex: this.validDataSort.length + itemIndex,
              keyDisabled: this.keyDisabled,
              keyTitle: this.keyTitle,
              keyTitleCallback: this.keyTitleCallback,
              modelSearch: this.modelSearchLowerCase,
              modelValue: this.modelValue,
              searching: this.searching,
              searchingElements: this.searchingElements,
              searchTextInHtml: this.searchTextInHtml,
              slotName: this.slotName,
              slotAppendName: this.slotAppendName,
              onChangeModelValue: this.onChangeModelValue,
            }, this.$slots);
          }),
        ]),
      ]);
    };

    return h("div", {
      ref: "rootRef",
      ...this.$attrs,
      style: this.componentStyleHide,
      type: undefined,
      onFocusin: this.onFocusin,
      onFocusout: this.onFocusout,
      ...this.attributesToExcludeFromRender,
    }, [
      h("div", {
        class: [
          "a_form_element__parent",
          {
            a_radio_inline: this.inline,
          },
        ],
      }, [
        h("div", {
          class: "a_form_element",
        }, [
          h("fieldset", {
            id: this.htmlIdLocal,
            tabindex: -1,
            class: [
              "a_fieldset",
              this.classFieldset,
              {
                a_fieldset_no_border: !this.hasBorder,
                a_fieldset_invalid: this.isErrors,
                a_fieldset_collapsed: this.isCollapsedLocal,
                a_fieldset_collapsible: this.collapsible,
                a_fieldset_with_legend: this.label,
              },
            ],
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
                textScreenReader: this.labelScreenReader,
                textAfter: this.textAfterLabel,
              }) :
              "",
            this.collapsible ?
              h(AElement, {
                "aria-controls": this.groupId,
                "aria-expanded": !this.isCollapsedLocal,
                alwaysTranslate: this.alwaysTranslate,
                class: "a_fieldset__btn_collapse a_btn a_btn_transparent_secondary",
                iconLeft: this.iconCollapse,
                title: this.titleCollapse,
                textScreenReader: this.titleCollapse,
                type: "button",
                onClick: this.toggleCollapse,
              }) :
              "",
            h("div", {
              id: this.groupId,
              class: "a_fieldset__content",
            }, [
              h(AFormLabelDescription, {
                hideWithoutTranslation: this.hideLabelDescriptionWithoutTranslation,
                id: this.labelDescriptionId,
                alwaysTranslate: this.alwaysTranslate,
                html: this.labelDescription,
                extra: this.extra,
              }),
              this.searchOutsideOrApi ?
                h("div", {
                  class: "a_fieldset__search",
                }, [
                  h("form", {
                    onSubmit: this.onSearchOutside,
                  }, [
                    h("div", {
                      class: "input-group",
                    }, [
                      h(AInput, {
                        alwaysTranslate: this.alwaysTranslate,
                        label: this.texts?.search || "_A_RADIO_SEARCH_",
                        inputClass: "a_select__element_clickable",
                        modelValue: this.modelSearchOutside,
                        modelUndefined: "",
                        "onUpdate:modelValue": this.updateModelSearchOutside,
                      }),
                      h(AElement, {
                        alwaysTranslate: this.alwaysTranslate,
                        "aria-disabled": this.loadingSearchApi,
                        class: "a_btn a_btn_primary",
                        disabled: this.disabled,
                        iconLeft: Search,
                        type: "submit",
                      }),
                    ]),
                  ]),
                ]) :
                "",
              this.search ?
                h(AInput, {
                  alwaysTranslate: this.alwaysTranslate,
                  class: "a_fieldset__search",
                  label: this.texts?.search || "_A_RADIO_SEARCH_",
                  modelValue: this.modelSearch,
                  modelUndefined: "",
                  "onUpdate:modelValue": this.updateModelSearch,
                }) :
                "",
              this.loadingLocal ?
                h(ACloak, {
                  skeleton: mergeSkeleton(this.skeleton, { title: false, rows: 3 }),
                }) :
                "",
              this.hasDataExtra ?
                h("div", {
                  class: "a_radio__data_extra",
                }, [
                  ...(this.hasKeyGroup ?
                    [h(ACheckboxRadioGroups, {
                      id: `${ this.htmlIdLocal }_extra_lev_0`,
                      alwaysTranslate: this.alwaysTranslate,
                      classButtonGroupDefault: this.classButtonGroupDefault,
                      dataGrouped: this.dataExtraGrouped,
                      disabled: this.disabled,
                      groupsForLever: this.groupsForLeverExtra,
                      isButtonGroup: this.isButtonGroup,
                      isErrors: this.isErrors,
                      isWidthAuto: this.isWidthAuto,
                      keyDisabled: this.keyDisabled,
                      keyTitle: this.keyTitle,
                      keyTitleCallback: this.keyTitleCallback,
                      levelIndex: 0,
                      modelSearch: this.modelSearchLowerCase,
                      modelValue: this.modelValue,
                      searching: this.searching,
                      searchingElements: this.searchingElementsExtra,
                      searchingGroups: this.searchingGroups,
                      searchingGroupsWithSearchInGroup: this.searchingGroupsWithSearchInGroup,
                      searchTextInHtml: this.searchTextInHtml,
                      slotAppendName: this.slotAppendName,
                      slotName: this.slotName,
                      type: "radio",
                      onChangeModelValue: this.onChangeModelValue,
                    }, this.$slots)] :
                    this.dataExtraLocal.map((item, itemIndex) => {
                      return h(ARadioItem, {
                        key: item[AKeyId],
                        id: this.htmlIdLocal,
                        alwaysTranslate: this.alwaysTranslate,
                        idSuffix: "extra",
                        classButtonGroupDefault: this.classButtonGroupDefault,
                        dataItem: item,
                        disabled: this.disabled,
                        isButtonGroup: this.isButtonGroup,
                        isErrors: this.isErrors,
                        isWidthAuto: this.isWidthAuto,
                        itemIndex,
                        keyDisabled: this.keyDisabled,
                        keyTitle: this.keyTitle,
                        keyTitleCallback: this.keyTitleCallback,
                        modelSearch: this.modelSearchLowerCase,
                        modelValue: this.modelValue,
                        searching: this.searching,
                        searchingElements: this.searchingElementsExtra,
                        searchTextInHtml: this.searchTextInHtml,
                        slotName: this.slotName,
                        slotAppendName: this.slotAppendName,
                        onChangeModelValue: this.onChangeModelValue,
                      }, this.$slots);
                    })),
                  !this.hasNotElementsExtraWithSearch ?
                    h("div", {
                      class: "a_divider",
                      "aria-hidden": true,
                    }) :
                    "",
                ]) :
                "",
              h("div", {}, this.hasKeyGroup ?
                [
                  h(ACheckboxRadioGroups, {
                    id: `${ this.htmlIdLocal }_lev_0`,
                    alwaysTranslate: this.alwaysTranslate,
                    classButtonGroupDefault: this.classButtonGroupDefault,
                    dataGrouped: this.dataGroupedValid,
                    disabled: this.disabled,
                    groupsForLever: this.groupsForLeverValid,
                    isButtonGroup: this.isButtonGroup,
                    isErrors: this.isErrors,
                    isWidthAuto: this.isWidthAuto,
                    keyDisabled: this.keyDisabled,
                    keyTitle: this.keyTitle,
                    keyTitleCallback: this.keyTitleCallback,
                    levelIndex: 0,
                    modelSearch: this.modelSearchLowerCase,
                    modelValue: this.modelValue,
                    searching: this.searching,
                    searchingElements: this.searchingElements,
                    searchingGroups: this.searchingGroups,
                    searchingGroupsWithSearchInGroup: this.searchingGroupsWithSearchInGroup,
                    searchTextInHtml: this.searchTextInHtml,
                    slotAppendName: this.slotAppendName,
                    slotName: this.slotName,
                    type: "radio",
                    onChangeModelValue: this.onChangeModelValue,
                  }, this.$slots),
                ] :
                [
                  h("div", {
                    class: [
                      "a_radio_data",
                      {
                        a_btn_group: this.isButtonGroup,
                      },
                      this.classDataParent,
                    ],
                  }, [
                    ...this.validDataSort.map((item, itemIndex) => {
                      return h(ARadioItem, {
                        key: item[AKeyId],
                        id: this.htmlIdLocal,
                        alwaysTranslate: this.alwaysTranslate,
                        classButtonGroupDefault: this.classButtonGroupDefault,
                        dataItem: item,
                        disabled: this.disabled,
                        isButtonGroup: this.isButtonGroup,
                        isErrors: this.isErrors,
                        isWidthAuto: this.isWidthAuto,
                        itemIndex,
                        keyDisabled: this.keyDisabled,
                        keyTitle: this.keyTitle,
                        keyTitleCallback: this.keyTitleCallback,
                        modelSearch: this.modelSearchLowerCase,
                        modelValue: this.modelValue,
                        searching: this.searching,
                        searchingElements: this.searchingElements,
                        searchTextInHtml: this.searchTextInHtml,
                        slotName: this.slotName,
                        slotAppendName: this.slotAppendName,
                        onChangeModelValue: this.onChangeModelValue,
                      }, this.$slots);
                    }),
                  ]),
                ]),
              renderInvalidEntries(),
              (!this.dataSort.length || this.hasNotElementsWithSearch) ?
                h(ATranslation, {
                  alwaysTranslate: this.alwaysTranslate,
                  class: "a_form__not_elements",
                  text: this.texts?.notElementsWithSearch || "_A_RADIO_HAS_NOT_ELEMENTS_WITH_SEARCH_",
                }) :
                "",
            ]),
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
