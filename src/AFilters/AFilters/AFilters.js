import {
  h,
  Teleport,
  toRef,
  watch,
} from "vue";

import AFilersRight from "../AFilersRight/AFilersRight";
import AFilterCenter from "../AFilterCenter/AFilterCenter";
import AFiltersHorizontal from "../AFiltersHorizontal/AFiltersHorizontal";
import AFiltersMain from "../AFiltersMain/AFiltersMain";

import CloseFilterAPI from "./compositionAPI/CloseFilterAPI";
import DataKeyByKeyIdAPI from "./compositionAPI/DataKeyByKeyIdAPI";
import ExcludeRenderAttributesAPI from "./compositionAPI/ExcludeRenderAttributesAPI";
import FiltersAPI from "./compositionAPI/FiltersAPI";
import SaveAPI from "./compositionAPI/SaveAPI";
import StartSearchAPI from "./compositionAPI/StartSearchAPI";
import ToggleAPI from "./compositionAPI/ToggleAPI";

import {
  getPropDefault,
} from "../../plugins/AComponentsPlugin";
import {
  uniqueId,
} from "lodash-es";

export default {
  name: "AFilters",
  props: {
    appliedModel: {
      type: Object,
      required: false,
      default: () => ({}),
    },
    canSave: {
      type: Boolean,
      required: false,
    },
    disabled: {
      type: Boolean,
      required: false,
    },
    excludeRenderAttributes: {
      type: Array,
      required: false,
      default: () => [],
    },
    filterCenterBtnCloseAllClass: {
      type: [String, Object],
      required: false,
      default: () => getPropDefault({
        componentName: "AFilters",
        propName: "filterCenterBtnCloseAllClass",
        defaultValue: "a_btn a_btn_link a_btn_small",
      }),
    },
    filterCenterBtnCloseClass: {
      type: [String, Object],
      required: false,
      default: () => getPropDefault({
        componentName: "AFilters",
        propName: "filterCenterBtnCloseClass",
        defaultValue: "a_btn a_btn_secondary",
      }),
    },
    filterCenterBtnGoToClass: {
      type: [String, Object],
      required: false,
      default: () => getPropDefault({
        componentName: "AFilters",
        propName: "filterCenterBtnGoToClass",
        defaultValue: "a_btn a_btn_secondary",
      }),
    },
    filterCenterBtnNotCloseClass: {
      type: [String, Object],
      required: false,
      default: () => getPropDefault({
        componentName: "AFilters",
        propName: "filterCenterBtnNotCloseClass",
        defaultValue: "a_btn a_btn_secondary",
      }),
    },
    filterMain: {
      type: Object,
      required: false,
    },
    filters: {
      type: Array,
      required: false,
      default: () => [],
    },
    filtersSaved: {
      type: Array,
      required: false,
      default: () => [],
    },
    id: {
      type: String,
      required: false,
      default: () => uniqueId("a_filters_"),
    },
    mainModel: {
      type: Object,
      required: false,
    },
    skeleton: {
      type: [Boolean, Object],
      required: false,
      default: () => getPropDefault({ componentName: "AFilters", propName: "skeleton", defaultValue: false }),
    },
    showAddFilterButtonWhenEmpty: {
      type: Boolean,
      required: false,
      default: true,
    },
    unappliedModel: {
      type: Object,
      required: false,
      default: () => ({}),
    },
    updateFiltersSaved: {
      type: Function,
      required: false,
      default: undefined,
    },
    view: {
      type: String,
      required: false,
      default: "top",
      validator: value => ["top", "right"].indexOf(value) !== -1,
    },
    viewRightTeleportSelector: {
      type: String,
      required: false,
      default: undefined,
    },
  },
  emits: [
    "startSearch",
    "update:appliedModel",
    "update:mainModel",
    "update:unappliedModel",
  ],
  setup(props, context) {
    const filtersSaved = toRef(props, "filtersSaved");

    const {
      filtersDataKeyById,
      filtersGroup,
      filtersHorizontalRef,
      filtersKeyById,
      filtersVisible,
      filtersVisibleAll,
      filtersVisibleIds,
      hasFilters,
      onUpdateModelFilters,
      setFiltersVisibleIds,
      updateAppliedModel,
      updateMainModel,
    } = FiltersAPI(props, context);

    const {
      closeAllFilters,
      closeFilterValue,
    } = CloseFilterAPI(props, context, {
      filtersHorizontalRef,
      filtersVisibleAll,
      onUpdateModelFilters,
    });

    const {
      dataKeyByKeyIdPerFilter,
      updateDataKeyByIdFromFilter,
    } = DataKeyByKeyIdAPI();

    const {
      toggleFiltersVisible,
    } = ToggleAPI(props, {
      dataKeyByKeyIdPerFilter,
      filtersVisibleIds,
      onUpdateModelFilters,
    });

    const {
      startSearch,
    } = StartSearchAPI(props, context, {
      onUpdateModelFilters,
    });

    const {
      filtersSavedLocal,
      initFiltersSaved,
      updateFiltersSavedLocal,
    } = SaveAPI(props);

    const {
      excludeRenderAttributesComputed,
    } = ExcludeRenderAttributesAPI(props);

    watch(filtersSaved, () => {
      initFiltersSaved();
    }, {
      deep: true,
    });

    setFiltersVisibleIds();
    initFiltersSaved();

    return {
      closeAllFilters,
      closeFilterValue,
      dataKeyByKeyIdPerFilter,
      excludeRenderAttributesComputed,
      filtersDataKeyById,
      filtersGroup,
      filtersHorizontalRef,
      filtersKeyById,
      filtersSavedLocal,
      filtersVisible,
      filtersVisibleAll,
      filtersVisibleIds,
      hasFilters,
      onUpdateModelFilters,
      setFiltersVisibleIds,
      startSearch,
      toggleFiltersVisible,
      updateAppliedModel,
      updateDataKeyByIdFromFilter,
      updateFiltersSavedLocal,
      updateMainModel,
    };
  },
  render() {
    if (!this.hasFilters) {
      return;
    }
    return h(
      "div",
      [
        this.view === "top" && h(AFiltersMain, {
          id: this.id,
          disabled: this.disabled,
          excludeRenderAttributes: this.excludeRenderAttributesComputed,
          filterMain: this.filterMain,
          mainModel: this.mainModel,
          updateDataKeyByIdFromFilter: this.updateDataKeyByIdFromFilter,
          updateMainModel: this.updateMainModel,
          onStartSearch: this.startSearch,
        }, this.$slots),
        this.view === "right" && h(Teleport, {
          to: this.viewRightTeleportSelector,
          disabled: !this.viewRightTeleportSelector,
        }, [
          h(AFilersRight, {
            id: this.id,
            disabled: this.disabled,
            excludeRenderAttributes: this.excludeRenderAttributesComputed,
            filters: this.filters,
            filtersKeyById: this.filtersKeyById,
            appliedModel: this.appliedModel,
            onUpdateModelFilters: this.updateAppliedModel,
            updateDataKeyByIdFromFilter: this.updateDataKeyByIdFromFilter,
            onStartSearch: this.startSearch,
          }, this.$slots),
        ]),

        h(AFilterCenter, {
          id: this.id,
          appliedModel: this.appliedModel,
          btnCloseClass: this.filterCenterBtnCloseClass,
          btnGoToClass: this.filterCenterBtnGoToClass,
          btnNotCloseClass: this.filterCenterBtnNotCloseClass,
          btnCloseAllClass: this.filterCenterBtnCloseAllClass,
          closeAllFilters: this.closeAllFilters,
          closeFilterValue: this.closeFilterValue,
          dataKeyByKeyIdPerFilter: this.dataKeyByKeyIdPerFilter,
          disabled: this.disabled,
          filtersGroup: this.filtersGroup,
          filtersKeyById: this.filtersKeyById,
          filtersVisibleAll: this.filtersVisibleAll,
          skeleton: this.skeleton,
        }, {
          filtersHorizontal: () => this.view === "top" ?
            h(AFiltersHorizontal, {
              ref: "filtersHorizontalRef",
              id: this.id,
              canSave: this.canSave,
              disabled: this.disabled,
              excludeRenderAttributes: this.excludeRenderAttributesComputed,
              filtersGroup: this.filtersGroup,
              filtersKeyById: this.filtersKeyById,
              filtersSaved: this.filtersSavedLocal,
              filtersVisible: this.filtersVisible,
              showAddFilterButtonWhenEmpty: this.showAddFilterButtonWhenEmpty,
              onUpdateModelFilters: this.onUpdateModelFilters,
              unappliedModel: this.unappliedModel,
              updateDataKeyByIdFromFilter: this.updateDataKeyByIdFromFilter,
              updateFiltersSaved: this.updateFiltersSavedLocal,
              onStartSearch: this.startSearch,
              onToggleFiltersVisible: this.toggleFiltersVisible,
            }, this.$slots) :
            "",
          ...this.$slots,
        }),
      ],
    );
  },
};
