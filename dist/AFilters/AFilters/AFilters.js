import e from "../AFilersRight/AFilersRight.js";
import t from "../AFilterCenter/AFilterCenter.js";
import n from "../AFiltersHorizontal/AFiltersHorizontal.js";
import r from "../AFiltersMain/AFiltersMain.js";
import i from "./compositionAPI/CloseFilterAPI.js";
import a from "./compositionAPI/DataKeyByKeyIdAPI.js";
import o from "./compositionAPI/ExcludeRenderAttributesAPI.js";
import s from "./compositionAPI/FiltersAPI.js";
import c from "./compositionAPI/SaveAPI.js";
import l from "./compositionAPI/StartSearchAPI.js";
import u from "./compositionAPI/ToggleAPI.js";
import { getPropDefault as d } from "../../plugins/AComponentsPlugin.js";
import { Teleport as f, h as p, toRef as m, watch as h } from "vue";
import { uniqueId as g } from "lodash-es";
// src/AFilters/AFilters/AFilters.js
var _ = {
	name: "AFilters",
	props: {
		appliedModel: {
			type: Object,
			required: !1,
			default: () => ({})
		},
		canSave: {
			type: Boolean,
			required: !1
		},
		disabled: {
			type: Boolean,
			required: !1
		},
		excludeRenderAttributes: {
			type: Array,
			required: !1,
			default: () => []
		},
		filterCenterBtnCloseAllClass: {
			type: [String, Object],
			required: !1,
			default: () => d({
				componentName: "AFilters",
				propName: "filterCenterBtnCloseAllClass",
				defaultValue: "a_btn a_btn_link a_btn_small"
			})
		},
		filterCenterBtnCloseClass: {
			type: [String, Object],
			required: !1,
			default: () => d({
				componentName: "AFilters",
				propName: "filterCenterBtnCloseClass",
				defaultValue: "a_btn a_btn_secondary"
			})
		},
		filterCenterBtnGoToClass: {
			type: [String, Object],
			required: !1,
			default: () => d({
				componentName: "AFilters",
				propName: "filterCenterBtnGoToClass",
				defaultValue: "a_btn a_btn_secondary"
			})
		},
		filterCenterBtnNotCloseClass: {
			type: [String, Object],
			required: !1,
			default: () => d({
				componentName: "AFilters",
				propName: "filterCenterBtnNotCloseClass",
				defaultValue: "a_btn a_btn_secondary"
			})
		},
		filterMain: {
			type: Object,
			required: !1
		},
		filters: {
			type: Array,
			required: !1,
			default: () => []
		},
		filtersSaved: {
			type: Array,
			required: !1,
			default: () => []
		},
		id: {
			type: String,
			required: !1,
			default: () => g("a_filters_")
		},
		mainModel: {
			type: Object,
			required: !1
		},
		skeleton: {
			type: [Boolean, Object],
			required: !1,
			default: () => d({
				componentName: "AFilters",
				propName: "skeleton",
				defaultValue: !1
			})
		},
		showAddFilterButtonWhenEmpty: {
			type: Boolean,
			required: !1,
			default: !0
		},
		unappliedModel: {
			type: Object,
			required: !1,
			default: () => ({})
		},
		updateFiltersSaved: {
			type: Function,
			required: !1,
			default: void 0
		},
		view: {
			type: String,
			required: !1,
			default: "top",
			validator: (e) => ["top", "right"].indexOf(e) !== -1
		},
		viewRightTeleportSelector: {
			type: String,
			required: !1,
			default: void 0
		}
	},
	emits: [
		"startSearch",
		"update:appliedModel",
		"update:mainModel",
		"update:unappliedModel"
	],
	setup(e, t) {
		let n = m(e, "filtersSaved"), { filtersDataKeyById: r, filtersGroup: d, filtersHorizontalRef: f, filtersKeyById: p, filtersVisible: g, filtersVisibleAll: _, filtersVisibleIds: v, hasFilters: y, onUpdateModelFilters: b, setFiltersVisibleIds: x, updateAppliedModel: S, updateMainModel: C } = s(e, t), { closeAllFilters: w, closeFilterValue: T } = i(e, t, {
			filtersHorizontalRef: f,
			filtersVisibleAll: _,
			onUpdateModelFilters: b
		}), { dataKeyByKeyIdPerFilter: E, updateDataKeyByIdFromFilter: D } = a(), { toggleFiltersVisible: O } = u(e, {
			dataKeyByKeyIdPerFilter: E,
			filtersVisibleIds: v,
			onUpdateModelFilters: b
		}), { startSearch: k } = l(e, t, { onUpdateModelFilters: b }), { filtersSavedLocal: A, initFiltersSaved: j, updateFiltersSavedLocal: M } = c(e), { excludeRenderAttributesComputed: N } = o(e);
		return h(n, () => {
			j();
		}, { deep: !0 }), x(), j(), {
			closeAllFilters: w,
			closeFilterValue: T,
			dataKeyByKeyIdPerFilter: E,
			excludeRenderAttributesComputed: N,
			filtersDataKeyById: r,
			filtersGroup: d,
			filtersHorizontalRef: f,
			filtersKeyById: p,
			filtersSavedLocal: A,
			filtersVisible: g,
			filtersVisibleAll: _,
			filtersVisibleIds: v,
			hasFilters: y,
			onUpdateModelFilters: b,
			setFiltersVisibleIds: x,
			startSearch: k,
			toggleFiltersVisible: O,
			updateAppliedModel: S,
			updateDataKeyByIdFromFilter: D,
			updateFiltersSavedLocal: M,
			updateMainModel: C
		};
	},
	render() {
		if (this.hasFilters) return p("div", [
			this.view === "top" && p(r, {
				id: this.id,
				disabled: this.disabled,
				excludeRenderAttributes: this.excludeRenderAttributesComputed,
				filterMain: this.filterMain,
				mainModel: this.mainModel,
				updateDataKeyByIdFromFilter: this.updateDataKeyByIdFromFilter,
				updateMainModel: this.updateMainModel,
				onStartSearch: this.startSearch
			}, this.$slots),
			this.view === "right" && p(f, {
				to: this.viewRightTeleportSelector,
				disabled: !this.viewRightTeleportSelector
			}, [p(e, {
				id: this.id,
				disabled: this.disabled,
				excludeRenderAttributes: this.excludeRenderAttributesComputed,
				filters: this.filters,
				filtersKeyById: this.filtersKeyById,
				appliedModel: this.appliedModel,
				onUpdateModelFilters: this.updateAppliedModel,
				updateDataKeyByIdFromFilter: this.updateDataKeyByIdFromFilter,
				onStartSearch: this.startSearch
			}, this.$slots)]),
			p(t, {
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
				skeleton: this.skeleton
			}, {
				filtersHorizontal: () => this.view === "top" ? p(n, {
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
					onToggleFiltersVisible: this.toggleFiltersVisible
				}, this.$slots) : "",
				...this.$slots
			})
		]);
	}
};
export { _ as default };
