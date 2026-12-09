import {
  computed,
  h,
  onBeforeUnmount,
  onMounted,
  ref,
  Teleport,
  toRef,
  watch,
} from "vue";

import ACheckboxRadioGroups from "../ACheckboxRadioGroups/ACheckboxRadioGroups";
import ACloak from "../../ACloak/ACloak";
import AElement from "../../AElement/AElement";
import AErrorsText from "../AErrorsText/AErrorsText";
import AFormHelpText from "../AFormHelpText/AFormHelpText";
import AFormLabelDescription from "../AFormLabelDescription/AFormLabelDescription";
import AFormReadonly from "../AFormReadonly/AFormReadonly";
import AIcon from "../../AIcon/AIcon";
import AInput from "../AInput/AInput";
import ALabel from "../ALabel/ALabel";
import ASelectElement from "./ASelectElement/ASelectElement";
import ASelectLabelElement from "./ASelectLabelElement/ASelectLabelElement";
import ASelectValueCloseable from "./ASelectValueCloseable/ASelectValueCloseable";
import ATranslation from "../../ATranslation/ATranslation";

import APopupAPI from "../../compositionAPI/APopupAPI";
import AttributesAPI from "./compositionAPI/AttributesAPI";
import DisabledAPI from "./compositionAPI/DisabledAPI";
import DividerAPI from "./compositionAPI/DividerAPI";
import ExclusiveOptionsAPI from "./compositionAPI/ExclusiveOptionsAPI";
import ModeAPI from "./compositionAPI/ModeAPI";
import ModelAPI from "./compositionAPI/ModelAPI";
import ModelChangeAPI from "./compositionAPI/ModelChangeAPI";
import PopperContainerAPI from "../../ATooltip/compositionAPI/PopperContainerAPI";
import SearchStatusAPI from "./compositionAPI/SearchStatusAPI";
import SelectedFirstAPI from "./compositionAPI/SelectedFirstAPI";
import SelectedTitleAPI from "./compositionAPI/SelectedTitleAPI";
import SelectedVisibleAPI from "./compositionAPI/SelectedVisibleAPI";
import ToggleAPI from "./compositionAPI/ToggleAPI";
import UIDataGroupAPI from "../compositionApi/UIDataGroupAPI";
import UIExcludeRenderAttributesAPI from "../compositionApi/UIExcludeRenderAttributesAPI";
import UiAPI from "../compositionApi/UiAPI";
import UiDataFromServerAPI from "../compositionApi/UiDataFromServerAPI";
import UiDataSortAPI from "../compositionApi/UiDataSortAPI";
import UiDataWatchEmitAPI from "../compositionApi/UiDataWatchEmitAPI";
import UiDataWithKeyIdAndLabelAPI from "../compositionApi/UiDataWithKeyIdAndLabelAPI";
import UiLabelClickEventBusAPI from "../compositionApi/UiLabelClickEventBusAPI";
import UiLoadingAPI from "../compositionApi/UiLoadingAPI";
import UiSearchAPI from "../compositionApi/UiSearchAPI";
import UiStyleHideAPI from "../compositionApi/UiStyleHideAPI";
import VirtualAPI from "./compositionAPI/VirtualAPI";
import {
  getFloatingProps,
} from "../../compositionAPI/AFloatingAPI";
import {
  getVirtualProps,
} from "../../compositionAPI/VirtualListAPI";

import ChevronDown from "../../AIcon/Icons/ChevronDown";
import Close from "../../AIcon/Icons/Close";
import filterSearchHighlight from "../../filters/filterSearchHighlight";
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
  take,
  uniqueId,
} from "lodash-es";

const CheckLg = `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-check-lg" viewBox="0 0 16 16">
  <path d="M12.736 3.97a.733.733 0 0 1 1.047 0c.286.289.29.756.01 1.05L7.88 12.01a.733.733 0 0 1-1.065.02L3.217 8.384a.757.757 0 0 1 0-1.06.733.733 0 0 1 1.047 0l3.052 3.093 5.4-6.425z"/>
</svg>`;
const Search = `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-search" viewBox="0 0 16 16">
  <path d="M11.742 10.344a6.5 6.5 0 1 0-1.397 1.398h-.001q.044.06.098.115l3.85 3.85a1 1 0 0 0 1.415-1.414l-3.85-3.85a1 1 0 0 0-.115-.1zM12 6.5a5.5 5.5 0 1 1-11 0 5.5 5.5 0 0 1 11 0"/>
</svg>`;

export default {
  name: "ASelect",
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
    autocomplete: {
      type: String,
      required: false,
      default: undefined,
    },
    buttonClass: {
      type: String,
      required: false,
      default: () => getPropDefault({ componentName: "ASelect", propName: "buttonClass" }),
    },
    buttonClassDefault: {
      type: [String, Object],
      required: false,
      default: "a_form_control a_select_toggle",
    },
    caretIcon: {
      type: [String, Object],
      required: false,
      default: () => getPropDefault({ componentName: "ASelect", propName: "caretIcon", defaultValue: ChevronDown }),
    },
    change: {
      type: Function,
      required: false,
      default: () => {},
    },
    class: {
      type: [String, Object],
      required: false,
      default: () => getPropDefault({ componentName: "ASelect", propName: "class" }),
    },
    classMenuSearch: {
      type: [String, Object],
      required: false,
      default: () => getPropDefault({
        componentName: "ASelect",
        propName: "classMenuSearch",
        defaultValue: "a_select_menu_with_search",
      }),
    },
    countMultiselect: {
      type: Number,
      required: false,
      default: () => getPropDefault({ componentName: "ASelect", propName: "countMultiselect", defaultValue: 4 }),
    },
    data: {
      type: Array,
      required: false,
      default: undefined,
    },
    dataExtra: {
      type: Array,
      required: false,
      default: () => getPropDefault({ componentName: "ASelect", propName: "dataExtra", defaultValue: [] }),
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
    deselectable: {
      type: Boolean,
      required: false,
      default: () => getPropDefault({ componentName: "ASelect", propName: "deselectable", defaultValue: true }),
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
    errorsClass: {
      type: [String, Object],
      required: false,
      default: undefined,
    },
    errorIcon: {
      type: [String, Object],
      required: false,
      default: undefined,
    },
    exceededItemsDeletable: {
      type: Boolean,
      required: false,
      default: () => getPropDefault({
        componentName: "ASelect",
        propName: "exceededItemsDeletable",
        defaultValue: true,
      }),
    },
    excludeRenderAttributes: {
      type: Array,
      required: false,
      default: () => [],
    },
    exclusiveOptionLabel: {
      type: String,
      required: false,
      default: "_A_SELECT_EXCLUSIVE_",
    },
    exclusiveOptionValue: {
      type: [String, Number, Boolean],
      required: false,
      default: "_exclusive_",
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
      default: () => uniqueId("a_ui_"),
    },
    idPrefix: {
      type: String,
      required: false,
      default: undefined,
    },
    inBody: {
      type: Boolean,
      required: false,
      default: () => getPropDefault({ componentName: "ASelect", propName: "inBody", defaultValue: true }),
    },
    ...getFloatingProps({ componentName: "ASelect", placement: "bottom-end" }),
    ...getVirtualProps({ componentName: "ASelect" }),
    isCloseByClick: {
      type: Boolean,
      required: false,
      default: () => getPropDefault({ componentName: "ASelect", propName: "isCloseByClick" }),
    },
    isDataSimpleArray: {
      type: Boolean,
      required: false,
      default: () => getPropDefault({ componentName: "ASelect", propName: "isDataSimpleArray", defaultValue: false }),
    },
    isDeselectAll: {
      type: Boolean,
      required: false,
      default: () => getPropDefault({ componentName: "ASelect", propName: "isDeselectAll", defaultValue: false }),
    },
    isExclusiveOptionEnabled: {
      type: Boolean,
      required: false,
      default: false,
      validator: (value, props) => {
        const type = props?.type;
        if (type !== "multiselect") {
          return value === false;
        }
        return true;
      },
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
      default: () => getPropDefault({ componentName: "ASelect", propName: "isSelectAll", defaultValue: false }),
    },
    isSelectionCloseable: {
      type: Boolean,
      required: false,
      default: () => getPropDefault({ componentName: "ASelect", propName: "isSelectionCloseable", defaultValue: true }),
    },
    keyDisabled: {
      type: String,
      required: false,
      default: () => getPropDefault({ componentName: "ASelect", propName: "keyDisabled" }),
    },
    keyDisabledCallback: {
      type: Function,
      required: false,
      default: undefined,
    },
    keyGroup: {
      type: [String, Number, Array],
      required: false,
      default: () => getPropDefault({ componentName: "ASelect", propName: "keyGroup" }),
    },
    keyGroupLabelCallback: {
      type: Function,
      required: false,
      default: undefined,
    },
    keyId: {
      type: String,
      required: false,
      default: () => getPropDefault({ componentName: "ASelect", propName: "keyId", defaultValue: "value" }),
    },
    keyLabel: {
      type: String,
      required: false,
      default: () => getPropDefault({ componentName: "ASelect", propName: "keyLabel", defaultValue: "label" }),
    },
    keyLabelCallback: {
      type: Function,
      required: false,
      default: undefined,
    },
    keyTitle: {
      type: String,
      required: false,
      default: () => getPropDefault({ componentName: "ASelect", propName: "keyTitle" }),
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
    labelNotFound: {
      type: String,
      required: false,
      default: () => getPropDefault({
        componentName: "ASelect",
        propName: "labelNotFound",
        defaultValue: "_A_SELECT_LABEL_NOT_FOUND_",
      }),
    },
    loading: {
      type: Boolean,
      required: false,
      default: false,
    },
    maxCountMultiselect: {
      type: Number,
      required: false,
      default: () => getPropDefault({ componentName: "ASelect", propName: "maxCountMultiselect" }),
      validator: value => value > 0,
    },
    menuWidthType: {
      type: String,
      required: false,
      default: () => getPropDefault({ componentName: "ASelect", propName: "menuWidthType", defaultValue: "as_button" }),
      validator: value => ["as_button", "by_content"].indexOf(value) !== -1,
    },
    mode: {
      type: String,
      default: "default",
      validator: value => ["default", "one_per_group"].includes(value),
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
      type: [String, Number, Boolean, Array],
      required: false,
      default: () => getPropDefault({ componentName: "ASelect", propName: "modelValue" }),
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
    popperContainerId: {
      type: String,
      required: false,
      default: () => getPropDefault({
        componentName: "ASelect",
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
      default: () => getPropDefault({ componentName: "ASelect", propName: "readonlyDefault", defaultValue: "" }),
    },
    required: {
      type: Boolean,
      required: false,
      default: false,
    },
    search: {
      type: Boolean,
      required: false,
      default: () => getPropDefault({ componentName: "ASelect", propName: "search", defaultValue: false }),
    },
    searchApi: {
      type: Boolean,
      required: false,
      default: () => getPropDefault({ componentName: "ASelect", propName: "searchApi", defaultValue: false }),
    },
    searchApiKey: {
      type: String,
      required: false,
      default: () => getPropDefault({ componentName: "ASelect", propName: "searchApiKey" }),
    },
    searchInGroup: {
      type: Boolean,
      required: false,
      default: undefined,
    },
    searchOutside: {
      type: Boolean,
      required: false,
      default: () => getPropDefault({ componentName: "ASelect", propName: "searchOutside", defaultValue: false }),
    },
    searchTextInHtml: {
      type: Boolean,
      required: false,
      default: () => getPropDefault({ componentName: "ASelect", propName: "searchTextInHtml", defaultValue: false }),
    },
    searchTimeout: {
      type: Number,
      required: false,
      default: () => getPropDefault({ componentName: "ASelect", propName: "searchTimeout", defaultValue: 0 }),
    },
    selectMenuClass: {
      type: [String, Object],
      required: false,
      default: undefined,
    },
    showNotFound: {
      type: Boolean,
      required: false,
      default: () => getPropDefault({ componentName: "ASelect", propName: "showNotFound", defaultValue: true }),
    },
    showSelectedFirst: {
      type: Boolean,
      required: false,
      default: () => getPropDefault({ componentName: "ASelect", propName: "showSelectedFirst", defaultValue: false }),
    },
    skeleton: {
      type: [Boolean, Object],
      required: false,
      default: () => getPropDefault({ componentName: "ASelect", propName: "skeleton", defaultValue: false }),
    },
    slotName: {
      type: String,
      required: false,
      default: () => getPropDefault({ componentName: "ASelect", propName: "slotName" }),
    },
    sortOrder: {
      type: String,
      required: false,
      default: () => getPropDefault({ componentName: "ASelect", propName: "sortOrder" }),
      validator: value => ["asc", "desc"].indexOf(value) !== -1,
    },
    sortOrderGroup: {
      type: String,
      required: false,
      default: () => getPropDefault({ componentName: "ASelect", propName: "sortOrderGroup" }),
      validator: value => ["asc", "desc"].indexOf(value) !== -1,
    },
    textDeselectAll: {
      type: String,
      required: false,
      default: () => getPropDefault({
        componentName: "ASelect",
        propName: "textDeselectAll",
        defaultValue: "_A_SELECT_DESELECT_ALL_",
      }),
    },
    textSelectAll: {
      type: String,
      required: false,
      default: () => getPropDefault({
        componentName: "ASelect",
        propName: "textSelectAll",
        defaultValue: "_A_SELECT_SELECT_ALL_",
      }),
    },
    translateData: {
      type: Boolean,
      required: false,
      default: () => getPropDefault({ componentName: "ASelect", propName: "translateData", defaultValue: false }),
    },
    translateGroup: {
      type: Boolean,
      required: false,
      default: () => getPropDefault({ componentName: "ASelect", propName: "translateGroup", defaultValue: false }),
    },
    type: {
      type: String,
      required: false,
      default: () => getPropDefault({ componentName: "ASelect", propName: "type", defaultValue: "select" }),
      validator: value => ["select", "multiselect"].indexOf(value) !== -1,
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
    "blur",
    "focus",
    "onSearchOutside",
    "open",
    "update:modelValue",
    "updateData",
  ],
  setup(props, context) {
    const isMounted = ref(false);
    const errorIcon = toRef(props, "errorIcon");

    const {
      attributesToExcludeFromRender,
    } = UIExcludeRenderAttributesAPI(props);

    const {
      componentStyleHide,
    } = UiStyleHideAPI(props);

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
      isLabelFloatLocal,
      isLabelInset,
    } = UiAPI(props, context);

    const hasErrorIcon = computed(() => !!(isErrors.value && errorIcon.value));

    const {
      isModeOnePerGroup,
    } = ModeAPI(props);

    const {
      closePopup,
      openPopup,
    } = APopupAPI();

    const {
      dataAll,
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

    const {
      addPopperContainerInBody,
      popperContainerIdSelector,
    } = PopperContainerAPI(props);

    UiDataWatchEmitAPI(context, {
      dataKeyByKeyIdLocal,
      dataLocal,
    });

    const {
      disabledAttribut,
      disabledLocal,
      disabledLocalAttribut,
      isExclusiveOptionSelected,
    } = DisabledAPI(props);

    const {
      exclusiveOption,
      exclusiveDataKeyByKeyIdLocal,
    } = ExclusiveOptionsAPI(props);

    const {
      isModelLengthLimitExceeded,
      isModelValue,
      isMultiselect,
      limitExceededModelData,
      modelValueLength,
      modelValueMultiselectFiltered,
    } = ModelAPI(props, {
      dataKeyByKeyIdLocal,
    });

    const {
      ariaLabelledby,
      containerId,
      idForList,
      idForListbox,
      tabindex,
    } = AttributesAPI(props, {
      htmlIdLocal,
    });

    const {
      dataSort,
    } = UiDataSortAPI(props, {
      data: dataLocal,
    });

    const {
      dataExtraWithoutSelected,
      dataSelected,
      dataWithoutSelected,
      exclusiveOptionWithoutSelected,
    } = SelectedFirstAPI(props, {
      data: dataSort,
      dataExtra: dataExtraLocal,
      exclusiveOption,
    });

    const {
      dataGrouped,
      groupsForLever,
      hasKeyGroup,
      keyGroupArray,
    } = UIDataGroupAPI(props, {
      data: dataWithoutSelected,
    });

    const {
      dataGrouped: dataExtraGrouped,
      groupsForLever: groupsForLeverExtra,
    } = UIDataGroupAPI(props, {
      data: dataExtraWithoutSelected,
    });

    const {
      groupsForLever: groupsForLeverSearch,
    } = UIDataGroupAPI(props, {
      data: dataSort,
    });

    const {
      groupsForLever: groupsForLeverExtraSearch,
    } = UIDataGroupAPI(props, {
      data: dataExtraLocal,
    });

    const {
      dataGrouped: dataGroupedAll,
    } = UIDataGroupAPI(props, {
      data: dataAll,
    });

    const validDataSort = computed(() => {
      return dataWithoutSelected.value.filter(item => !item.__invalidEntry__);
    });

    const invalidDataSort = computed(() => {
      return dataWithoutSelected.value.filter(item => item.__invalidEntry__);
    });

    const {
      dataGrouped: dataGroupedValid,
      groupsForLever: groupsForLeverValid,
    } = UIDataGroupAPI(props, {
      data: validDataSort,
    });

    const {
      hasNotElementsExclusiveWithSearch,
      hasNotElementsExtraWithSearch,
      hasNotElementsWithSearch,
      idForButtonSearchOutside,
      modelSearch,
      modelSearchLowerCase,
      modelSearchOutside,
      onSearchOutside,
      searching,
      searchingElements,
      searchingElementsExclusive,
      searchingElementsExtra,
      searchingGroupsWithSearchInGroup,
      searchOutsideOrApi,
      searchOutsideRef,
      updateModelSearch,
      updateModelSearchOutside,
    } = UiSearchAPI(props, context, {
      data: dataSort,
      dataExtra: dataExtraLocal,
      exclusiveOption,
      groupsForLever: groupsForLeverSearch,
      groupsForLeverExtra: groupsForLeverExtraSearch,
      hasKeyGroup,
      htmlIdLocal,
      keyGroupArray,
      onSearchInApi,
      searchApiLocal,
    });

    const {
      dataSelectedVisible,
      searchingElementsSelected,
      searchingGroupsVisible: searchingGroupsSelected,
    } = SelectedVisibleAPI({
      dataSelected,
      keyGroupArray,
      searching,
      searchingElements,
      searchingElementsExclusive,
      searchingElementsExtra,
      searchingGroupsWithSearchInGroup,
    });

    const dataOptionsWithoutSelected = computed(() => [
      ...dataExtraWithoutSelected.value,
      ...dataWithoutSelected.value,
      exclusiveOptionWithoutSelected.value,
    ].filter(Boolean));

    const {
      dataSelectedVisible: dataOptionsWithoutSelectedVisible,
    } = SelectedVisibleAPI({
      dataSelected: dataOptionsWithoutSelected,
      keyGroupArray,
      searching,
      searchingElements,
      searchingElementsExclusive,
      searchingElementsExtra,
      searchingGroupsWithSearchInGroup,
    });

    const {
      dataSelectedVisible: dataWithoutSelectedVisible,
    } = SelectedVisibleAPI({
      dataSelected: dataWithoutSelected,
      keyGroupArray,
      searching,
      searchingElements,
      searchingElementsExclusive,
      searchingElementsExtra,
      searchingGroupsWithSearchInGroup,
    });

    const {
      searchingGroupsVisible: searchingGroupsExtraWithoutSelected,
    } = SelectedVisibleAPI({
      dataSelected: dataExtraWithoutSelected,
      keyGroupArray,
      searching,
      searchingElements,
      searchingElementsExclusive,
      searchingElementsExtra,
      searchingGroupsWithSearchInGroup,
    });

    const {
      searchingGroupsVisible: searchingGroupsValidWithoutSelected,
    } = SelectedVisibleAPI({
      dataSelected: validDataSort,
      keyGroupArray,
      searching,
      searchingElements,
      searchingElementsExclusive,
      searchingElementsExtra,
      searchingGroupsWithSearchInGroup,
    });

    const {
      dataGrouped: dataSelectedGrouped,
      groupsForLever: groupsForLeverSelected,
    } = UIDataGroupAPI(props, {
      data: dataSelectedVisible,
    });

    const {
      getVirtualCount,
      isVirtualActive,
      menuChildRef,
      moveFocusVirtual,
      onFocusinVirtual,
      onFocusoutVirtual,
      onShowVirtual,
      virtualBlockTop,
      virtualItemSizeLocal,
      virtualItemsCount,
      virtualListRef,
      virtualPinnedItems,
      virtualTotalHeight,
      virtualWindowItems,
    } = VirtualAPI(props, {
      dataGrouped: dataGroupedValid,
      disabledLocal,
      groupsForLever: groupsForLeverValid,
      hasKeyGroup,
      modelSearch: computed(() => modelSearchLowerCase.value || modelSearchOutside.value),
      searching,
      searchingElements,
      searchingGroups: searchingGroupsValidWithoutSelected,
      searchingGroupsWithSearchInGroup,
      validDataSort,
    });

    const {
      buttonRef,
      handleKeydown,
      isOpen,
      menuParentRef,
      menuRef,
      togglePopover,
      toggleRef,
    } = ToggleAPI(props, context, {
      closePopup,
      htmlIdLocal,
      moveFocusVirtual,
      onShowVirtual,
      openPopup,
    });

    const {
      deleteExceededItems,
      onChangeModelValue,
      onDeselectAll,
      onKeydownDeselectAll,
      onKeydownSelectAll,
      onSelectAll,
    } = ModelChangeAPI(props, {
      changeModel,
      dataAll,
      dataGrouped: dataGroupedAll,
      dataKeyByKeyIdLocal,
      disabledLocal,
      isMultiselect,
      isModeOnePerGroup,
      togglePopover,
    });

    const {
      hasSelectedTitle,
      selectedTitle,
    } = SelectedTitleAPI(props, {
      dataKeyByKeyIdLocal,
      isModelLengthLimitExceeded,
      isModelValue,
      isModeOnePerGroup,
      isMultiselect,
      modelValueLength,
      modelValueMultiselectFiltered,
    });

    const {
      isDividerSelectDeselectVisible,
    } = DividerAPI(props, {
      isMultiselect,
    });

    const {
      destroyEventBusClickLabel,
      initEventBusClickLabel,
    } = UiLabelClickEventBusAPI({
      htmlIdLocal,
      clickLabel: togglePopover,
    });

    watch(urlPropsComputed, updateUrlPropsComputed);

    initEventBusClickLabel();
    loadDataFromServer();
    loadDataFromServerForSearchAPI();
    if (!props.url || props.searchApi) {
      loadDataFromServerForRetrieve();
    }

    onMounted(() => {
      isMounted.value = true;
      addPopperContainerInBody({ className: "a_select_container" });
    });

    onBeforeUnmount(() => {
      destroyEventBusClickLabel();
      closePopup({
        id: htmlIdLocal.value,
      });
    });

    // the values with a remove button are next to the combobox
    const isCloseableValues = computed(() => {
      return !!(isMultiselect.value && props.isSelectionCloseable);
    });

    // a click on the box of the field, not on a remove button
    const onClickToggle = $event => {
      if ($event.target.closest?.(".a_select__ul_closeable__item__btn")) {
        return;
      }
      togglePopover();
    };

    // Enter in the search field does not submit the form around (e.g. AForm, AModalForm)
    const onKeydownSearch = $event => {
      if ($event.key === "Enter") {
        $event.preventDefault();
      }
    };

    const {
      searchStatusText,
    } = SearchStatusAPI({
      getVirtualCount,
      loading: computed(() => !!(loadingSearchApi.value || props.loading)),
      menuRef,
      modelSearch: computed(() => modelSearchLowerCase.value || modelSearchOutside.value),
    });

    return {
      isLabelFloatLocal,
      isVirtualActive,
      menuChildRef,
      onFocusinVirtual,
      onFocusoutVirtual,
      virtualBlockTop,
      virtualItemSizeLocal,
      virtualItemsCount,
      virtualListRef,
      virtualPinnedItems,
      virtualTotalHeight,
      virtualWindowItems,
      isLabelInset,
      ariaDescribedbyLocal,
      ariaLabelledby,
      attributesToExcludeFromRender,
      buttonRef,
      clearModel,
      componentStyleHide,
      containerId,
      dataExtraLocal,
      dataExtraGrouped,
      dataGrouped,
      dataSelected,
      dataSelectedGrouped,
      dataSelectedVisible,
      dataWithoutSelected,
      dataWithoutSelectedVisible,
      dataOptionsWithoutSelectedVisible,
      dataGroupedValid,
      dataKeyByKeyIdLocal,
      dataLocal,
      dataSort,
      deleteExceededItems,
      disabledAttribut,
      disabledLocal,
      disabledLocalAttribut,
      errorsId,
      hasErrorIcon,
      exclusiveDataKeyByKeyIdLocal,
      exclusiveOption,
      exclusiveOptionWithoutSelected,
      groupsForLever,
      groupsForLeverExtra,
      groupsForLeverSelected,
      groupsForLeverValid,
      handleKeydown,
      hasDataExtra,
      dataExtraWithoutSelected,
      hasKeyGroup,
      invalidDataSort,
      hasNotElementsExclusiveWithSearch,
      hasNotElementsExtraWithSearch,
      hasNotElementsWithSearch,
      hasSelectedTitle,
      helpTextId,
      htmlIdLocal,
      idForButtonSearchOutside,
      idForList,
      isDividerSelectDeselectVisible,
      isErrors,
      isExclusiveOptionSelected,
      isModelLengthLimitExceeded,
      isModelValue,
      isModeOnePerGroup,
      isMounted,
      isMultiselect,
      isOpen,
      labelDescriptionId,
      limitExceededModelData,
      loadingLocal,
      loadingSearchApi,
      menuParentRef,
      menuRef,
      modelSearch,
      modelSearchLowerCase,
      modelSearchOutside,
      modelValueLength,
      modelValueMultiselectFiltered,
      onBlur,
      onChangeModelValue,
      onDeselectAll,
      onFocus,
      onKeydownDeselectAll,
      onKeydownSelectAll,
      onSearchOutside,
      onSelectAll,
      popperContainerIdSelector,
      searching,
      searchingElements,
      searchingElementsExclusive,
      searchingElementsExtra,
      searchingElementsSelected,
      searchingGroupsExtraWithoutSelected,
      searchingGroupsSelected,
      searchingGroupsValidWithoutSelected,
      searchingGroupsWithSearchInGroup,
      searchOutsideOrApi,
      searchOutsideRef,
      selectedTitle,
      isCloseableValues,
      onClickToggle,
      onKeydownSearch,
      tabindex,
      togglePopover,
      toggleRef,
      idForListbox,
      searchStatusText,
      updateModelSearch,
      updateModelSearchOutside,
      validDataSort,
    };
  },
  render() {
    if (!this.isRender ||
      !this.isMounted) {
      return null;
    }

    if (this.readonly) {
      return h(AFormReadonly, {
        ...this.$attrs,
        valueParentClass: this.readonlyValueParentClass,
        id: this.htmlIdLocal,
        alwaysTranslate: this.alwaysTranslate,
        class: this.class,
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
        type: this.type,
      }, this.isModelValue ?
        () => [
          this.isMultiselect ?
            this.modelValueMultiselectFiltered.length ?
              h("ul", {}, [
                this.modelValueMultiselectFiltered.map(item => {
                  return h(ASelectLabelElement, {
                    key: item,
                    alwaysTranslate: this.alwaysTranslate,
                    data: this.dataKeyByKeyIdLocal[item] || {},
                    labelNotFound: this.labelNotFound,
                    showNotFound: this.showNotFound,
                    slotName: this.slotName,
                    tag: "li",
                  }, this.$slots);
                }),
              ]) :
              "" :
            h(ASelectLabelElement, {
              alwaysTranslate: this.alwaysTranslate,
              data: this.dataKeyByKeyIdLocal[this.modelValue] || {},
              labelNotFound: this.labelNotFound,
              showNotFound: this.showNotFound,
              slotName: this.slotName,
            }, this.$slots),
        ] :
        "");
    }

    const hasInvalidEntries = this.invalidDataSort.length > 0;
    const COMBOBOX_ATTRIBUTES = {
      id: this.htmlIdLocal,
      autocomplete: this.autocomplete,
      "aria-labelledby": this.ariaLabelledby,
      role: "combobox",
      tabindex: this.tabindex,
      "aria-haspopup": "listbox",
      "aria-expanded": this.isOpen,
      "aria-controls": this.idForListbox,
      "aria-required": this.required,
      "aria-disabled": this.disabledLocal,
      "aria-invalid": this.isErrors,
      "aria-describedby": this.ariaDescribedbyLocal,
      title: this.hasSelectedTitle ? this.selectedTitle : undefined, // TODO: title
      onKeydown: this.handleKeydown,
      onFocus: this.onFocus,
      onBlur: this.onBlur,
    };
    const isDividerBeforeInvalidVisible = !!(
      this.validDataSort.length ||
      (this.exclusiveOptionWithoutSelected && !this.dataExtraWithoutSelected.length)
    );
    // virtual list: the header of a group is a row of the flat list, only for the eyes (the options say their groups)
    const renderVirtualGroupHeader = ({ groupKey, groupLabel, level, showSearchHighlight }, extraStyle) => {
      return h(AElement, {
        key: `group_${ groupKey }`,
        "aria-hidden": "true",
        class: ["a_select__virtual_group", `a_select__virtual_group_level_${ level }`],
        classDefault: "",
        html: showSearchHighlight ?
          filterSearchHighlight(groupLabel, {
            searchModel: this.modelSearchLowerCase,
            isHtml: this.searchTextInHtml,
          }) :
          groupLabel,
        style: {
          height: `${ this.virtualItemSizeLocal }px`,
          paddingInlineStart: level ? `calc(var(--a_select_virtual_group_indent) * ${ level })` : undefined,
          ...extraStyle,
        },
        tag: "div",
        type: "text",
      });
    };
    const renderVirtualOption = ({ item, index, groupLabels, posinset, isGroup, ...rest }, extraStyle) => {
      if (isGroup) {
        return renderVirtualGroupHeader(rest, extraStyle);
      }
      return h(ASelectElement, {
        key: item[AKeyId],
        id: this.htmlIdLocal,
        alwaysTranslate: this.alwaysTranslate,
        dataItem: item,
        disabled: this.disabledLocal,
        itemIndex: index,
        keyDisabled: this.keyDisabled,
        keyDisabledCallback: this.keyDisabledCallback,
        modelSearch: this.modelSearchLowerCase,
        modelValue: this.modelValue,
        searching: this.searching,
        searchingElements: this.searchingElements,
        searchTextInHtml: this.searchTextInHtml,
        slotName: this.slotName,
        type: this.type,
        virtualGroupLabels: groupLabels,
        virtualIndex: index,
        virtualItemSize: this.virtualItemSizeLocal,
        virtualPosinset: posinset,
        virtualItemsCount: this.virtualItemsCount,
        virtualStyle: extraStyle,
        onChangeModelValue: this.onChangeModelValue,
      }, this.$slots);
    };
    const renderVirtualList = () => {
      /*
       * One flat list sorted by the index: the option with the focus keeps its DOM element (no focus loss) when it
       * changes between the window and "pinned"
       */
      const SIZE = this.virtualItemSizeLocal;
      const ENTRIES = [
        ...this.virtualWindowItems.map(entry => ({
          ...entry,
          top: this.virtualBlockTop + (entry.index - this.virtualWindowItems[0].index) * SIZE,
        })),
        ...this.virtualPinnedItems,
      ].sort((a, b) => a.index - b.index);
      return h("div", {
        ref: "virtualListRef",
        class: "a_select__virtual",
        style: { height: `${ this.virtualTotalHeight }px` },
        onFocusin: this.onFocusinVirtual,
        onFocusout: this.onFocusoutVirtual,
      }, ENTRIES.map(entry => {
        return renderVirtualOption(entry, {
          position: "absolute",
          top: `${ entry.top }px`,
          insetInline: 0,
        });
      }));
    };
    const renderInvalidEntries = () => {
      if (!hasInvalidEntries) {
        return null;
      }

      return h("div", {
        class: "a_select__invalid_entries",
      }, [
        isDividerBeforeInvalidVisible && h("div", {
          class: "a_select__divider",
          "aria-hidden": true,
        }),
        h(ATranslation, {
          id: `${ this.htmlIdLocal }_invalid_label`,
          alwaysTranslate: this.alwaysTranslate,
          class: "text-muted",
          tag: "strong",
          text: "_A_SELECT_GROUP_INVALID_ENTRIES_",
        }),
        h("div", {
          class: "text-muted",
          role: "group",
          "aria-labelledby": `${ this.htmlIdLocal }_invalid_label`,
        }, [
          ...this.invalidDataSort.map((item, itemIndex) => {
            return h(ASelectElement, {
              key: item[AKeyId],
              id: this.htmlIdLocal,
              alwaysTranslate: this.alwaysTranslate,
              dataItem: item,
              disabled: this.disabledLocal,
              itemIndex: this.validDataSort.length + itemIndex,
              keyDisabled: this.keyDisabled,
              keyDisabledCallback: this.keyDisabledCallback,
              modelSearch: this.modelSearchLowerCase,
              modelValue: this.modelValue,
              searching: this.searching,
              searchingElements: this.searchingElements,
              searchTextInHtml: this.searchTextInHtml,
              slotName: this.slotName,
              type: this.type,
              onChangeModelValue: this.onChangeModelValue,
            }, this.$slots);
          }),
        ]),
      ]);
    };

    return h("div", {
      ...this.$attrs,
      class: this.class,
      style: this.componentStyleHide,
      ...this.attributesToExcludeFromRender,
    }, [
      h("div", {
        class: ["a_form_element__parent", {
          a_form_element__parent_float_has_error_icon: this.hasErrorIcon,
          a_select__parent_has_error_icon: this.hasErrorIcon,
          a_form_element__parent_float: this.isLabelFloatLocal,
          a_form_element__parent_inset: this.isLabelInset,
          a_form_element__parent_not_empty: this.isModelValue || this.isOpen,
        }],
      }, [
        this.label && h(ALabel, {
          id: this.htmlIdLocal,
          alwaysTranslate: this.alwaysTranslate,
          extra: this.extra,
          isLabelFloat: this.isLabelFloatLocal,
          label: this.label,
          labelClass: this.labelClass,
          labelScreenReader: this.labelScreenReader,
          loading: this.loadingLocal,
          required: this.required,
          type: this.type,
          isError: this.isErrors,
        }),
        h(AFormLabelDescription, {
          hideWithoutTranslation: this.hideLabelDescriptionWithoutTranslation,
          id: this.labelDescriptionId,
          alwaysTranslate: this.alwaysTranslate,
          html: this.labelDescription,
          extra: this.extra,
          isLabelFloat: this.isLabelFloatLocal,
        }),
        h("div", {
          class: "a_form_element",
        }, [
          h("div", {
            id: this.containerId,
            ref: "ui_select",
            class: "a_select",
          }, [
            this.isCloseableValues ?
              // the removable values are buttons, so they are next to the combobox, not in it
              h("div", {
                ref: "toggleRef",
                class: [this.buttonClassDefault, this.buttonClass, {
                  disabled: this.disabled,
                  a_select_toggle_closeable: true,
                  a_select_toggle_has_error_icon: this.hasErrorIcon,
                  a_form_control_invalid: this.isErrors,
                }],
                onClick: this.onClickToggle,
              }, [
              this.hasErrorIcon ?
                h(AIcon, {
                  icon: this.errorIcon,
                  class: "a_input__icon_error a_select__error_icon",
                }) :
                "",
              this.isModelValue && h("ul", {
                class: "a_select__ul_closeable",
              }, [
                take(this.modelValueMultiselectFiltered, this.countMultiselect).map((item, index) => {
                  return h(ASelectValueCloseable, {
                    key: index,
                    alwaysTranslate: this.alwaysTranslate,
                    data: this.dataKeyByKeyIdLocal[item] || this.exclusiveDataKeyByKeyIdLocal[item] || {},
                    disabled: this.disabled,
                    keyGroup: this.keyGroup,
                    keyGroupLabelCallback: this.keyGroupLabelCallback,
                    labelNotFound: this.labelNotFound,
                    showNotFound: this.showNotFound,
                    mode: this.mode,
                    slotName: this.slotName,
                    translateGroup: this.translateGroup,
                    onChangeModelValue: this.onChangeModelValue,
                  }, this.$slots);
                }),
                this.isModelLengthLimitExceeded && h(ASelectValueCloseable, {
                  key: this.countMultiselect,
                  alwaysTranslate: this.alwaysTranslate,
                  data: this.limitExceededModelData,
                  disabled: this.disabledLocal,
                  keyGroup: this.keyGroup,
                  keyGroupLabelCallback: this.keyGroupLabelCallback,
                  mode: this.mode,
                  hideDeleteButton: !this.exceededItemsDeletable,
                  translateGroup: this.translateGroup,
                  onChangeModelValue: this.deleteExceededItems,
                }),
              ]),
              h("div", {
                ...COMBOBOX_ATTRIBUTES,
                ref: "buttonRef",
                class: "a_select__combobox",
              }, [
                  this.$slots.fixedPlaceholder ?
                    this.$slots.fixedPlaceholder({
                      dataKeyByKeyId: this.dataKeyByKeyIdLocal,
                      modelValue: this.modelValue,
                    }) :
                    this.isModelValue ?
                      h(ATranslation, {
                        alwaysTranslate: this.alwaysTranslate,
                        class: "a_sr_only",
                        tag: "span",
                        text: "_A_SELECT_SELECTED_{{count}}_",
                        extra: {
                          count: this.modelValueLength,
                        },
                      }) :
                      h(ATranslation, {
                        tag: "span",
                        text: this.placeholder,
                      }),
              ]),
              this.hasCaret ?
                h("span", {
                  class: "a_caret",
                }, [
                  h(AIcon, {
                    icon: this.caretIcon,
                  }),
                ]) :
                "",
              ]) :
              h("div", {
                ...COMBOBOX_ATTRIBUTES,
                ref: "buttonRef",
                class: [this.buttonClassDefault, this.buttonClass, {
                  disabled: this.disabled,
                  a_select_toggle_has_error_icon: this.hasErrorIcon,
                  a_form_control_invalid: this.isErrors,
                }],
                onClick: this.togglePopover,
              }, [
              this.hasErrorIcon ?
                h(AIcon, {
                  icon: this.errorIcon,
                  class: "a_input__icon_error a_select__error_icon",
                }) :
                "",
              this.$slots.fixedPlaceholder ?
                this.$slots.fixedPlaceholder({
                  dataKeyByKeyId: this.dataKeyByKeyIdLocal,
                  modelValue: this.modelValue,
                }) :
                this.isModelValue ?
                  this.isMultiselect ?
                    this.isSelectionCloseable ?
                      h("ul", {
                        class: "a_select__ul_closeable",
                      }, [
                        take(this.modelValueMultiselectFiltered, this.countMultiselect).map((item, index) => {
                          return h(ASelectValueCloseable, {
                            key: index,
                            alwaysTranslate: this.alwaysTranslate,
                            data: this.dataKeyByKeyIdLocal[item] || this.exclusiveDataKeyByKeyIdLocal[item] || {},
                            disabled: this.disabled,
                            keyGroup: this.keyGroup,
                            keyGroupLabelCallback: this.keyGroupLabelCallback,
                            labelNotFound: this.labelNotFound,
                            showNotFound: this.showNotFound,
                            mode: this.mode,
                            slotName: this.slotName,
                            translateGroup: this.translateGroup,
                            onChangeModelValue: this.onChangeModelValue,
                          }, this.$slots);
                        }),
                        this.isModelLengthLimitExceeded && h(ASelectValueCloseable, {
                          key: this.countMultiselect,
                          alwaysTranslate: this.alwaysTranslate,
                          data: this.limitExceededModelData,
                          disabled: this.disabledLocal,
                          keyGroup: this.keyGroup,
                          keyGroupLabelCallback: this.keyGroupLabelCallback,
                          mode: this.mode,
                          hideDeleteButton: !this.exceededItemsDeletable,
                          translateGroup: this.translateGroup,
                          onChangeModelValue: this.deleteExceededItems,
                        }),
                      ]) :
                      h("span", {
                        class: "a_select__value__label",
                      }, [
                        this.isModelLengthLimitExceeded ?
                          h(ATranslation, {
                            alwaysTranslate: this.alwaysTranslate,
                            text: "_A_SELECT_SELECTED_{{count}}_",
                            extra: {
                              count: this.modelValueLength,
                            },
                          }) :
                          this.modelValueMultiselectFiltered.map((item, index) => {
                            return h("span", {
                              key: index,
                            }, [
                              h("span", null, index !== 0 ? ", " : ""),
                              h(ASelectLabelElement, {
                                alwaysTranslate: this.alwaysTranslate,
                                data: this.dataKeyByKeyIdLocal[item] || {},
                                labelNotFound: this.labelNotFound,
                                showNotFound: this.showNotFound,
                                slotName: this.slotName,
                              }, this.$slots),
                            ]);
                          }),
                      ]) :
                    h(ASelectLabelElement, {
                      alwaysTranslate: this.alwaysTranslate,
                      data: this.dataKeyByKeyIdLocal[this.modelValue] || {},
                      class: "a_select__value__label",
                      labelNotFound: this.labelNotFound,
                      showNotFound: this.showNotFound,
                      slotName: this.slotName,
                    }, this.$slots)
                  : h(ATranslation, {
                    tag: "span",
                    text: this.placeholder,
                  }),
              this.hasCaret ?
                h("span", {
                  class: "a_caret",
                }, [
                  h(AIcon, {
                    icon: this.caretIcon,
                  }),
                ]) :
                "",
              ]),
            // the list is next to the combobox (not in it), also with in-body false
            h(Teleport, {
              to: this.popperContainerIdSelector,
              disabled: !this.inBody,
            }, [
              h("div", {
                ref: "menuParentRef",
                id: this.idForList,
                style: !this.isOpen ? "display: none;" : "",
                "aria-hidden": !this.isOpen,
              }, [
                h("div", {
                  ref: "menuRef",
                  class: [
                    "a_select_menu",
                    {
                      a_select_menu_by_content: this.menuWidthType === "by_content",
                    },
                    this.selectMenuClass,
                      this.search || this.searchOutsideOrApi ? this.classMenuSearch : undefined,
                  ],
                  onClick: event => event.stopPropagation(),
                }, [
                  this.searchOutsideOrApi && h("div", {
                    class: "a_select__search",
                  }, [
                    h("form", {
                      onSubmit: this.onSearchOutside,
                    }, [
                      h("div", {
                        class: "a_select__search__group",
                      }, [
                        h(AInput, {
                          alwaysTranslate: this.alwaysTranslate,
                          label: "_A_SELECT_SEARCH_",
                          inputClass: "a_select__element_clickable",
                          modelValue: this.modelSearchOutside,
                          modelUndefined: "",
                          "onUpdate:modelValue": this.updateModelSearchOutside,
                        }),
                        h(AElement, {
                          alwaysTranslate: this.alwaysTranslate,
                          "aria-disabled": this.loadingSearchApi,
                          disabled: this.disabledLocal,
                          class: "a_btn a_btn_primary a_select__element_clickable",
                          type: "submit",
                          iconLeft: Search,
                          loadingAlign: "left",
                        }),
                      ]),
                    ]),
                  ]),
                  this.search && h("div", {
                    class: "a_select__search",
                    onKeydown: this.onKeydownSearch,
                  }, [
                    h(AInput, {
                      alwaysTranslate: this.alwaysTranslate,
                      label: "_A_SELECT_SEARCH_",
                      inputClass: "a_select__element_clickable",
                      modelValue: this.modelSearch,
                      modelUndefined: "",
                      "onUpdate:modelValue": this.updateModelSearch,
                    }),
                  ]),
                  (this.searchOutsideOrApi || this.search) && h("div", {
                    class: "a_select__divider",
                    "aria-hidden": true,
                  }),
                  h("div", {
                    ref: "menuChildRef",
                    class: "a_select_menu__child",
                  }, [
                    (this.isMultiselect && this.isSelectAll) && h("div", {
                      class: [
                        "a_select__menu__link a_select__menu__link_selected a_select__element_clickable",
                        {
                          a_select__menu__link_disabled: this.disabledLocal,
                        },
                      ],
                      disabled: this.disabledLocalAttribut,
                      "aria-disabled": this.disabledLocal ? "true" : undefined,
                      role: "button",
                      tabindex: "-1",
                      onClick: this.onSelectAll,
                      onKeydown: this.onKeydownSelectAll,
                    }, [
                      h("span", {
                        class: "a_select__menu__link__icon_box",
                      }, [
                        h(AIcon, {
                          icon: CheckLg,
                        }),
                      ]),
                      h(ATranslation, {
                        html: this.textSelectAll,
                        tag: "span",
                      }),
                    ]),
                    (this.isMultiselect && this.isDeselectAll) && h("div", {
                      class: [
                        "a_select__menu__link a_select__menu__link_selected a_select__element_clickable",
                        {
                          a_select__menu__link_disabled: this.disabled,
                        },
                      ],
                      disabled: this.disabledAttribut,
                      "aria-disabled": this.disabled ? "true" : undefined,
                      role: "button",
                      tabindex: "-1",
                      onClick: this.onDeselectAll,
                      onKeydown: this.onKeydownDeselectAll,
                    }, [
                      h("span", {
                        class: "a_select__menu__link__icon_box",
                      }, [
                        h(AIcon, {
                          icon: Close,
                        }),
                      ]),
                      h(ATranslation, {
                        html: this.textDeselectAll,
                        tag: "span",
                      }),
                    ]),
                    (this.isDividerSelectDeselectVisible) && h("div", {
                      class: "a_select__divider",
                      "aria-hidden": true,
                    }),
                      (this.loadingLocal || this.loadingSearchApi) ?
                        h(ACloak, {
                          skeleton: mergeSkeleton(this.skeleton, { title: false, rows: 1 }),
                        }) :
                        "",
                    h("div", {
                      id: this.idForListbox,
                      class: "a_select__listbox",
                      role: "listbox",
                      "aria-labelledby": this.ariaLabelledby,
                      "aria-multiselectable": this.isMultiselect ? "true" : undefined,
                    }, [
                      !!this.dataSelectedVisible.length && h("div", {
                        class: "a_select__selected_first",
                      }, [
                        ...(this.hasKeyGroup ?
                          [h(ACheckboxRadioGroups, {
                            id: `${ this.htmlIdLocal }_selected_lev_0`,
                            alwaysTranslate: this.alwaysTranslate,
                            dataGrouped: this.dataSelectedGrouped,
                            disabled: this.disabled,
                            groupsForLever: this.groupsForLeverSelected,
                            isErrors: this.isErrors,
                            keyDisabled: this.keyDisabled,
                            keyDisabledCallback: this.keyDisabledCallback,
                            levelIndex: 0,
                            modelSearch: this.modelSearchLowerCase,
                            modelValue: this.modelValue,
                            searching: this.searching,
                            searchingElements: this.searchingElementsSelected,
                            searchingGroups: this.searchingGroupsSelected,
                            searchingGroupsWithSearchInGroup: this.searchingGroupsWithSearchInGroup,
                            searchTextInHtml: this.searchTextInHtml,
                            slotName: this.slotName,
                            type: this.type,
                            onChangeModelValue: this.onChangeModelValue,
                          }, this.$slots)] :
                          this.dataSelectedVisible.map((item, itemIndex) => {
                            return h(ASelectElement, {
                              key: item[AKeyId],
                              id: this.htmlIdLocal,
                              alwaysTranslate: this.alwaysTranslate,
                              dataItem: item,
                              disabled: this.disabled,
                              itemIndex,
                              keyDisabled: this.keyDisabled,
                              keyDisabledCallback: this.keyDisabledCallback,
                              modelSearch: this.modelSearchLowerCase,
                              modelValue: this.modelValue,
                              searching: this.searching,
                              searchingElements: this.searchingElementsSelected,
                              searchTextInHtml: this.searchTextInHtml,
                              slotName: this.slotName,
                              type: this.type,
                              onChangeModelValue: this.onChangeModelValue,
                            }, this.$slots);
                          })),
                      ]),
                      (!!this.dataSelectedVisible.length &&
                        !!this.dataOptionsWithoutSelectedVisible.length) && h("div", {
                        class: "a_select__divider",
                        "aria-hidden": true,
                      }),
                      (this.isMultiselect && this.exclusiveOptionWithoutSelected) && h("div", {}, [
                        h(ASelectElement, {
                          key: this.exclusiveOptionValue,
                          id: this.htmlIdLocal,
                          alwaysTranslate: true,
                          dataItem: this.exclusiveOptionWithoutSelected,
                          disabled: false,
                          itemIndex: 0,
                          modelSearch: this.modelSearchLowerCase,
                          modelValue: this.modelValue,
                          searching: this.searching,
                          searchingElements: this.searchingElementsExclusive,
                          searchTextInHtml: this.searchTextInHtml,
                          type: this.type,
                          onChangeModelValue: this.onChangeModelValue,
                        }, this.$slots),
                      ]),
                      !!this.dataExtraWithoutSelected.length && h("div", {}, [
                        ...(this.hasKeyGroup ?
                          [h(ACheckboxRadioGroups, {
                            id: `${ this.htmlIdLocal }_extra_lev_0`,
                            alwaysTranslate: this.alwaysTranslate,
                            dataGrouped: this.dataExtraGrouped,
                            disabled: this.disabledLocal,
                            groupsForLever: this.groupsForLeverExtra,
                            isErrors: this.isErrors,
                            keyDisabled: this.keyDisabled,
                            keyDisabledCallback: this.keyDisabledCallback,
                            levelIndex: 0,
                            modelSearch: this.modelSearchLowerCase,
                            modelValue: this.modelValue,
                            searching: this.searching,
                            searchingElements: this.searchingElementsExtra,
                            searchingGroups: this.searchingGroupsExtraWithoutSelected,
                            searchingGroupsWithSearchInGroup: this.searchingGroupsWithSearchInGroup,
                            searchTextInHtml: this.searchTextInHtml,
                            slotName: this.slotName,
                            type: this.type,
                            onChangeModelValue: this.onChangeModelValue,
                          }, this.$slots)] :
                          this.dataExtraWithoutSelected.map((item, itemIndex) => {
                            return h(ASelectElement, {
                              key: item[AKeyId],
                              id: this.htmlIdLocal,
                              alwaysTranslate: this.alwaysTranslate,
                              dataItem: item,
                              disabled: this.disabledLocal,
                              searching: this.searching,
                              searchingElements: this.searchingElementsExtra,
                              searchTextInHtml: this.searchTextInHtml,
                              itemIndex: this.isExclusiveOptionEnabled ? itemIndex + 1 : itemIndex,
                              keyDisabled: this.keyDisabled,
                              keyDisabledCallback: this.keyDisabledCallback,
                              modelSearch: this.modelSearchLowerCase,
                              modelValue: this.modelValue,
                              slotName: this.slotName,
                              type: this.type,
                              onChangeModelValue: this.onChangeModelValue,
                            }, this.$slots);
                          })),
                        !!this.dataWithoutSelectedVisible.length &&
                        !this.hasNotElementsExtraWithSearch &&
                        !this.hasNotElementsExclusiveWithSearch && h("div", {
                          class: "a_select__divider",
                          "aria-hidden": true,
                        }),
                      ]),
                      h("div", {}, this.hasKeyGroup && !this.isVirtualActive ?
                        [
                          h(ACheckboxRadioGroups, {
                            id: `${ this.htmlIdLocal }_lev_0`,
                            alwaysTranslate: this.alwaysTranslate,
                            dataGrouped: this.dataGroupedValid,
                            disabled: this.disabledLocal,
                            groupsForLever: this.groupsForLeverValid,
                            isErrors: this.isErrors,
                            keyDisabled: this.keyDisabled,
                            keyDisabledCallback: this.keyDisabledCallback,
                            levelIndex: 0,
                            modelSearch: this.modelSearchLowerCase,
                            modelValue: this.modelValue,
                            searching: this.searching,
                            searchingElements: this.searchingElements,
                            searchingGroups: this.searchingGroupsValidWithoutSelected,
                            searchingGroupsWithSearchInGroup: this.searchingGroupsWithSearchInGroup,
                            searchTextInHtml: this.searchTextInHtml,
                            slotName: this.slotName,
                            type: this.type,
                            onChangeModelValue: this.onChangeModelValue,
                          }, this.$slots),
                        ] :
                        [
                          this.isVirtualActive
? renderVirtualList()
: h("div", {}, [
  ...this.validDataSort.map((item, itemIndex) => {
    return h(ASelectElement, {
      key: item[AKeyId],
      id: this.htmlIdLocal,
      alwaysTranslate: this.alwaysTranslate,
      dataItem: item,
      disabled: this.disabledLocal,
      itemIndex,
      keyDisabled: this.keyDisabled,
      keyDisabledCallback: this.keyDisabledCallback,
      modelSearch: this.modelSearchLowerCase,
      modelValue: this.modelValue,
      searching: this.searching,
      searchingElements: this.searchingElements,
      searchTextInHtml: this.searchTextInHtml,
      slotName: this.slotName,
      type: this.type,
      onChangeModelValue: this.onChangeModelValue,
    }, this.$slots);
  }),
]),
                        ]),
                      renderInvalidEntries(),
                    ]),
                      ((!this.dataWithoutSelected.length &&
                        !this.dataExtraWithoutSelected.length &&
                        !this.exclusiveOptionWithoutSelected &&
                        !this.dataSelected.length
                      ) || this.hasNotElementsWithSearch) ?
                        h(ATranslation, {
                          alwaysTranslate: this.alwaysTranslate,
                          class: "a_form__not_elements",
                          text: "_A_SELECT_HAS_NOT_ELEMENTS_WITH_SEARCH_",
                        }) :
                        "",
                  ]),
                ]),
              ]),
            ]),
            // the number of the options found by the search, for screen readers
            h("span", {
              class: "a_sr_only",
              "aria-live": "polite",
            }, this.searchStatusText),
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
