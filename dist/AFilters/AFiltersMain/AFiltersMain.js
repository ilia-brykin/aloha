import e from "../../AButton/AButton.js";
import t from "../../ui/AForm/AForm.js";
import n from "./compositionAPI/IdAPI.js";
import r from "./compositionAPI/MainFilterAPI.js";
import i from "./compositionAPI/SearchAPI.js";
import { h as a } from "vue";
//#region src/AFilters/AFiltersMain/AFiltersMain.js
var o = "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"16\" height=\"16\" fill=\"currentColor\" class=\"bi bi-search\" viewBox=\"0 0 16 16\">\n  <path d=\"M11.742 10.344a6.5 6.5 0 1 0-1.397 1.398h-.001q.044.06.098.115l3.85 3.85a1 1 0 0 0 1.415-1.414l-3.85-3.85a1 1 0 0 0-.115-.1zM12 6.5a5.5 5.5 0 1 1-11 0 5.5 5.5 0 0 1 11 0\"/>\n</svg>", s = {
	name: "AFiltersMain",
	props: {
		disabled: {
			type: Boolean,
			required: !1
		},
		excludeRenderAttributes: {
			type: Array,
			required: !1,
			default: () => []
		},
		filterMain: {
			type: Object,
			required: !1
		},
		id: {
			type: String,
			required: !0
		},
		mainModel: {
			type: Object,
			required: !1
		},
		updateDataKeyByIdFromFilter: {
			type: Function,
			required: !0
		},
		updateMainModel: {
			type: Function,
			required: !0
		}
	},
	emits: ["startSearch"],
	setup(e, t) {
		let { hasFilterMain: a, dataMainFilter: o } = r(e), { idFilterTop: s } = n(e), { onSearch: c } = i(e, t);
		return {
			hasFilterMain: a,
			dataMainFilter: o,
			idFilterTop: s,
			onSearch: c
		};
	},
	render() {
		return this.hasFilterMain ? a("div", {
			id: this.idFilterTop,
			class: "a_filters_top"
		}, [a(t, {
			idPrefix: this.idFilterTop,
			class: "a_filters_top__form",
			classColumns: "a_filters_top__main_wrapper",
			classColumnDefault: "a_filters_top__main",
			data: this.dataMainFilter,
			excludeRenderAttributes: this.excludeRenderAttributes,
			modelValue: this.mainModel,
			showErrors: !1,
			onChange: this.updateMainModel
		}, { formDataAppend: () => a(e, {
			class: "a_btn a_btn_primary a_text_nowrap a_filters_top__search",
			iconLeft: o,
			type: "submit",
			text: { desktop: "_A_FILTERS_START_SEARCH_" },
			textScreenReader: { mobile: "_A_FILTERS_START_SEARCH_" },
			prevent: !0,
			stop: !0,
			disabled: this.disabled,
			onClick: this.onSearch
		}) })]) : null;
	}
};
//#endregion
export { s as default };
