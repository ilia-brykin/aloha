import e from "../../../AElement/AElement.js";
import t from "../../../ATranslation/ATranslation.js";
import n from "./compositionAPI/CloseFilterValueAPI.js";
import r from "./compositionAPI/FilterVisibleAPI.js";
import i from "./compositionAPI/GoToAPI.js";
import a from "./compositionAPI/HasFilterAPI.js";
import o from "./compositionAPI/IsDataLoadingAPI.js";
import s from "./compositionAPI/LabelAPI.js";
import c from "./compositionAPI/ModelValuesAPI.js";
import "../../../AIcon/Icons/Close.js";
import { h as l, onBeforeUnmount as u, watch as d } from "vue";
// src/AFilters/AFilterCenter/AFilterCenterItem/AFilterCenterItem.js
var f = "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"16\" height=\"16\" fill=\"currentColor\" class=\"bi bi-pin-fill\" viewBox=\"0 0 16 16\">\n  <path d=\"M4.146.146A.5.5 0 0 1 4.5 0h7a.5.5 0 0 1 .5.5c0 .68-.342 1.174-.646 1.479-.126.125-.25.224-.354.298v4.431l.078.048c.203.127.476.314.751.555C12.36 7.775 13 8.527 13 9.5a.5.5 0 0 1-.5.5h-4v4.5c0 .276-.224 1.5-.5 1.5s-.5-1.224-.5-1.5V10h-4a.5.5 0 0 1-.5-.5c0-.973.64-1.725 1.17-2.189A6 6 0 0 1 5 6.708V2.277a3 3 0 0 1-.354-.298C4.342 1.674 4 1.179 4 .5a.5.5 0 0 1 .146-.354\"/>\n</svg>", p = {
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
		let { hasCurrentFilter: l } = a(e), { isFilterLoading: f, updateLoadingChildFilters: p } = o(e, t, { hasCurrentFilter: l }), { filterLabel: m, filterLabelForTitle: h } = s(e, { hasCurrentFilter: l }), { modelValuesForCurrentFilter: g } = c(e, {
			filterLabel: m,
			filterLabelForTitle: h,
			hasCurrentFilter: l
		}), { isLeastOneFilterVisible: _, updateVisibleChildFilters: v } = r(e, t, { modelValuesForCurrentFilter: g }), { goToFilter: y } = i(e), { closeCurrentFilterValue: b } = n(e);
		return d(_, () => {
			v();
		}, { immediate: !0 }), d(f, (e, t) => {
			p(e, t);
		}, { immediate: !0 }), u(() => {
			v({ destroy: !0 });
		}), {
			closeCurrentFilterValue: b,
			filterLabel: m,
			goToFilter: y,
			hasCurrentFilter: l,
			isLeastOneFilterVisible: _,
			modelValuesForCurrentFilter: g
		};
	},
	render() {
		return this.hasCurrentFilter && [this.modelValuesForCurrentFilter.map((n) => l("div", {
			role: "group",
			class: "a_filters_center__item a_btn_group a_btn_group_small"
		}, [
			this.filter.hasNotClose && l(e, {
				class: this.btnNotCloseClass,
				"aria-hidden": !0,
				tabindex: -1,
				iconLeft: f,
				type: "text"
			}),
			l(e, {
				class: this.btnGoToClass,
				title: "_A_FILTERS_HOR_GO_TO_TITLE_{{filterLabel}}_{{filterValue}}_",
				textScreenReader: "_A_FILTERS_HOR_GO_TO_TITLE_{{filterLabel}}_{{filterValue}}_",
				extra: {
					filterLabel: n.filterLabelForTitleTranslated,
					filterValue: n.label
				},
				type: "button",
				onClick: () => this.goToFilter({ modelValue: n })
			}, () => [n.filterLabelTranslated ? l("strong", {
				class: "a_filters_center__item__label",
				"aria-hidden": !0
			}, [l(t, {
				tag: "span",
				html: n.filterLabelTranslated,
				textAfter: ":"
			})]) : "", this.filter.slotName && this.$slots[this.filter.slotName] ? this.$slots[this.filter.slotName]({
				item: n.item,
				label: n.label,
				extra: n.extra,
				inFilterCenter: !0
			}) : l("span", { class: "a_filters_center__item__value" }, n.label)]),
			this.filter.hasNotClose ? "" : l(e, {
				class: this.btnCloseClass,
				disabled: this.disabled,
				iconLeft: "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"16\" height=\"16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.75\" stroke-linecap=\"round\" viewBox=\"0 0 16 16\" aria-hidden=\"true\">\n  <path d=\"M3.5 3.5l9 9M12.5 3.5l-9 9\"/>\n</svg>",
				title: "_A_FILTERS_HOR_CLOSE_TITLE_{{filterLabel}}_{{filterValue}}_",
				textScreenReader: "_A_FILTERS_HOR_CLOSE_TITLE_{{filterLabel}}_{{filterValue}}_",
				extra: {
					filterLabel: n.filterLabelForTitleTranslated,
					filterValue: n.label
				},
				type: "button",
				onClick: () => this.closeCurrentFilterValue({ modelValue: n })
			})
		]))];
	}
};
export { p as default };
