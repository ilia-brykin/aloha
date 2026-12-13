import e from "../../../ATranslation/ATranslation.js";
import t from "../../../AElement/AElement.js";
import n from "../../../AIcon/Icons/Close.js";
import r from "./compositionAPI/CloseFilterValueAPI.js";
import i from "./compositionAPI/FilterVisibleAPI.js";
import a from "./compositionAPI/GoToAPI.js";
import o from "./compositionAPI/HasFilterAPI.js";
import s from "./compositionAPI/IsDataLoadingAPI.js";
import c from "./compositionAPI/LabelAPI.js";
import l from "./compositionAPI/ModelValuesAPI.js";
import { h as u, onBeforeUnmount as d, watch as f } from "vue";
//#region src/AFilters/AFilterCenter/AFilterCenterItem/AFilterCenterItem.js
var p = "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"16\" height=\"16\" fill=\"currentColor\" class=\"bi bi-pin-fill\" viewBox=\"0 0 16 16\">\n  <path d=\"M4.146.146A.5.5 0 0 1 4.5 0h7a.5.5 0 0 1 .5.5c0 .68-.342 1.174-.646 1.479-.126.125-.25.224-.354.298v4.431l.078.048c.203.127.476.314.751.555C12.36 7.775 13 8.527 13 9.5a.5.5 0 0 1-.5.5h-4v4.5c0 .276-.224 1.5-.5 1.5s-.5-1.224-.5-1.5V10h-4a.5.5 0 0 1-.5-.5c0-.973.64-1.725 1.17-2.189A6 6 0 0 1 5 6.708V2.277a3 3 0 0 1-.354-.298C4.342 1.674 4 1.179 4 .5a.5.5 0 0 1 .146-.354\"/>\n</svg>", m = {
	name: "AFilterCenterItem",
	props: {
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
		filter: {
			type: Object,
			required: !1,
			default: void 0
		},
		id: {
			type: String,
			required: !0
		},
		model: {
			type: [
				String,
				Number,
				Object,
				Array,
				Boolean
			],
			required: !1,
			default: void 0
		}
	},
	emits: ["updateVisibleChildFilters", "updateLoadingChildFilters"],
	setup(e, t) {
		let { hasCurrentFilter: n } = o(e), { isFilterLoading: u, updateLoadingChildFilters: p } = s(e, t, { hasCurrentFilter: n }), { filterLabel: m, filterLabelForTitle: h } = c(e, { hasCurrentFilter: n }), { modelValuesForCurrentFilter: g } = l(e, {
			filterLabel: m,
			filterLabelForTitle: h,
			hasCurrentFilter: n
		}), { isLeastOneFilterVisible: _, updateVisibleChildFilters: v } = i(e, t, { modelValuesForCurrentFilter: g }), { goToFilter: y } = a(e), { closeCurrentFilterValue: b } = r(e);
		return f(_, () => {
			v();
		}, { immediate: !0 }), f(u, (e, t) => {
			p(e, t);
		}, { immediate: !0 }), d(() => {
			v({ destroy: !0 });
		}), {
			closeCurrentFilterValue: b,
			filterLabel: m,
			goToFilter: y,
			hasCurrentFilter: n,
			isLeastOneFilterVisible: _,
			modelValuesForCurrentFilter: g
		};
	},
	render() {
		return this.hasCurrentFilter && [this.modelValuesForCurrentFilter.map((r) => u("div", {
			role: "group",
			class: "a_filters_center__item a_btn_group a_btn_group_small"
		}, [
			this.filter.hasNotClose && u(t, {
				class: this.btnNotCloseClass,
				"aria-hidden": !0,
				tabindex: -1,
				iconLeft: p,
				type: "text"
			}),
			u(t, {
				class: this.btnGoToClass,
				title: "_A_FILTERS_HOR_GO_TO_TITLE_{{filterLabel}}_{{filterValue}}_",
				textScreenReader: "_A_FILTERS_HOR_GO_TO_TITLE_{{filterLabel}}_{{filterValue}}_",
				extra: {
					filterLabel: r.filterLabelForTitleTranslated,
					filterValue: r.label
				},
				type: "button",
				onClick: () => this.goToFilter({ modelValue: r })
			}, () => [r.filterLabelTranslated ? u("strong", {
				class: "a_filters_center__item__label",
				"aria-hidden": !0
			}, [u(e, {
				tag: "span",
				html: r.filterLabelTranslated,
				textAfter: ":"
			})]) : "", this.filter.slotName && this.$slots[this.filter.slotName] ? this.$slots[this.filter.slotName]({
				item: r.item,
				label: r.label,
				extra: r.extra,
				inFilterCenter: !0
			}) : u("span", { class: "a_filters_center__item__value" }, r.label)]),
			this.filter.hasNotClose ? "" : u(t, {
				class: this.btnCloseClass,
				disabled: this.disabled,
				iconLeft: n,
				title: "_A_FILTERS_HOR_CLOSE_TITLE_{{filterLabel}}_{{filterValue}}_",
				textScreenReader: "_A_FILTERS_HOR_CLOSE_TITLE_{{filterLabel}}_{{filterValue}}_",
				extra: {
					filterLabel: r.filterLabelForTitleTranslated,
					filterValue: r.label
				},
				type: "button",
				onClick: () => this.closeCurrentFilterValue({ modelValue: r })
			})
		]))];
	}
};
//#endregion
export { m as default };
