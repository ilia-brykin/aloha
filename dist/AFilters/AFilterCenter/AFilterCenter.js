import { getPropDefault as e } from "../../plugins/AComponentsPlugin.js";
import { isSkeleton as t, renderSkeleton as n } from "../../ASkeleton/utils/renderSkeleton.js";
import r from "../../ASpinner/ASpinner.js";
import i from "../../AButton/AButton.js";
import a from "./AFilterCenterItem/AFilterCenterItem.js";
import o from "./compositionAPI/LoadingFiltersAPI.js";
import s from "./compositionAPI/VisibleFiltersAPI.js";
import { h as c } from "vue";
//#region src/AFilters/AFilterCenter/AFilterCenter.js
var l = "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"16\" height=\"16\" fill=\"currentColor\" class=\"bi bi-arrow-clockwise\" viewBox=\"0 0 16 16\">\n  <path fill-rule=\"evenodd\" d=\"M8 3a5 5 0 1 0 4.546 2.914.5.5 0 0 1 .908-.417A6 6 0 1 1 8 2z\"/>\n  <path d=\"M8 4.466V.534a.25.25 0 0 1 .41-.192l2.36 1.966c.12.1.12.284 0 .384L8.41 4.658A.25.25 0 0 1 8 4.466\"/>\n</svg>", u = {
	name: "AFilterCenter",
	props: {
		appliedModel: {
			type: Object,
			required: !0
		},
		btnCloseClass: {
			type: [String, Object],
			required: !1,
			default: "a_btn a_btn_secondary"
		},
		btnGoToClass: {
			type: [String, Object],
			required: !1,
			default: "a_btn a_btn_secondary"
		},
		btnNotCloseClass: {
			type: [String, Object],
			required: !1,
			default: "a_btn a_btn_secondary"
		},
		btnCloseAllClass: {
			type: [String, Object],
			required: !1,
			default: "a_btn a_btn_link a_btn_small"
		},
		closeAllFilters: {
			type: Function,
			required: !0
		},
		closeFilterValue: {
			type: Function,
			required: !0
		},
		dataKeyByKeyIdPerFilter: {
			type: Object,
			required: !0
		},
		disabled: {
			type: Boolean,
			required: !1
		},
		filtersGroup: {
			type: Object,
			required: !0,
			default: () => ({
				alwaysVisible: [],
				filters: []
			})
		},
		filtersKeyById: {
			type: Object,
			required: !0
		},
		filtersVisibleAll: {
			type: Array,
			required: !0
		},
		id: {
			type: String,
			required: !0
		},
		skeleton: {
			type: [Boolean, Object],
			required: !1,
			default: () => e({
				componentName: "AFilterCenter",
				propName: "skeleton",
				defaultValue: !1
			})
		}
	},
	setup(e) {
		let { hasFilters: t, styleHide: n, updateVisibleChildFilters: r } = s(e), { isLeastOneChildFilterLoading: i, updateLoadingChildFilters: a } = o(e);
		return {
			hasFilters: t,
			isLeastOneChildFilterLoading: i,
			styleHide: n,
			updateLoadingChildFilters: a,
			updateVisibleChildFilters: r
		};
	},
	render() {
		return this.hasFilters ? c("div", { class: "a_filters_center" }, [
			c("div", { class: "a_filters_center__item" }, [this.$slots.filtersHorizontal ? this.$slots.filtersHorizontal() : ""]),
			this.filtersVisibleAll.map((e) => c(a, {
				key: e.id,
				id: this.id,
				btnCloseClass: this.btnCloseClass,
				btnGoToClass: this.btnGoToClass,
				btnNotCloseClass: this.btnNotCloseClass,
				disabled: this.disabled,
				filter: e,
				closeFilterValue: this.closeFilterValue,
				dataKeyByKeyIdPerFilter: this.dataKeyByKeyIdPerFilter,
				model: this.appliedModel[e.id],
				onUpdateVisibleChildFilters: this.updateVisibleChildFilters,
				onUpdateLoadingChildFilters: this.updateLoadingChildFilters
			}, this.$slots)),
			this.isLeastOneChildFilterLoading ? c("div", {
				style: this.styleHide,
				class: "a_filters_center__item"
			}, [t(this.skeleton) ? n(this.skeleton, {
				title: !1,
				rows: 1
			}) : c(r, { class: "a_spinner_small" })]) : "",
			c("div", {
				class: "a_filters_center__item",
				style: this.styleHide
			}, [c(i, {
				class: this.btnCloseAllClass,
				iconLeft: l,
				text: "_A_FILTERS_DESELECT_ALL_",
				onClick: this.closeAllFilters
			})])
		]) : null;
	}
};
//#endregion
export { u as default };
