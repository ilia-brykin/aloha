import e from "../../ADropdown/ADropdown.js";
import t from "../../AElement/AElement.js";
import n from "../../ui/AForm/AForm.js";
import r from "../../ATranslation/ATranslation.js";
import i from "./compositionAPI/AttributesAPI.js";
import a from "./compositionAPI/ColumnsAPI.js";
import o from "./compositionAPI/DropdownAPI.js";
import s from "./compositionAPI/FormAPI.js";
import c from "./compositionAPI/ModelAPI.js";
import l from "../../AIcon/Icons/Close.js";
import { h as u, onBeforeUnmount as d, ref as f } from "vue";
// src/ATable/ATableSortingAdditional/ATableSortingAdditional.js
var p = "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"16\" height=\"16\" fill=\"currentColor\" class=\"bi bi-arrow-down-up\" viewBox=\"0 0 16 16\">\n  <path fill-rule=\"evenodd\" d=\"M11.5 15a.5.5 0 0 0 .5-.5V2.707l3.146 3.147a.5.5 0 0 0 .708-.708l-4-4a.5.5 0 0 0-.708 0l-4 4a.5.5 0 1 0 .708.708L11 2.707V14.5a.5.5 0 0 0 .5.5m-7-14a.5.5 0 0 1 .5.5v11.793l3.146-3.147a.5.5 0 0 1 .708.708l-4 4a.5.5 0 0 1-.708 0l-4-4a.5.5 0 0 1 .708-.708L4 13.293V1.5a.5.5 0 0 1 .5-.5\"/>\n</svg>", m = {
	name: "ATableSortingAdditional",
	props: {
		additionalSortingColumns: {
			type: Array,
			required: !1,
			default: () => []
		},
		disabledSort: {
			type: Boolean,
			required: !1
		},
		isSortingMultiColumn: {
			type: Boolean,
			required: !1,
			default: !1
		},
		modelSort: {
			type: Array,
			required: !1
		}
	},
	setup(e) {
		let t = f([]), { columnsAll: n, columnsAllKeyBySortId: r, countColumnsAll: l } = a(e), { dataForForm: u, initDataForForm: p } = s(e, {
			columnsAll: n,
			columnsAllKeyBySortId: r,
			unappliedModelSort: t
		}), { closeDropdown: m, dropdownRef: h, isDropdownVisible: g, wasOpenDropdown: _ } = o(e, { columnsAll: n }), { changeModelSortInTable: v, countModelSort: y, destroyEventBus: b, initEventBus: x, initUnappliedModelSort: S, removeUnappliedModelSort: C, textCountModelSort: w, updateUnappliedModelSort: T } = c(e, {
			closeDropdown: m,
			countColumnsAll: l,
			initDataForForm: p,
			unappliedModelSort: t,
			wasOpenDropdown: _
		}), { excludeRenderAttributes: E, idPrefix: D } = i();
		return x(), d(() => {
			b();
		}), {
			changeModelSortInTable: v,
			closeDropdown: m,
			countModelSort: y,
			dataForForm: u,
			dropdownRef: h,
			excludeRenderAttributes: E,
			idPrefix: D,
			initUnappliedModelSort: S,
			isDropdownVisible: g,
			removeUnappliedModelSort: C,
			textCountModelSort: w,
			unappliedModelSort: t,
			updateUnappliedModelSort: T,
			wasOpenDropdown: _
		};
	},
	render() {
		return this.isDropdownVisible ? u(e, {
			ref: "dropdownRef",
			buttonClass: "a_btn a_btn_secondary a_table__action",
			buttonIconLeft: p,
			buttonText: this.textCountModelSort,
			buttonTextAriaHidden: !0,
			buttonTitle: "_A_TABLE_SORT_ADDITIONAL_DROPDOWN_TITLE_{{count}}_",
			buttonTextScreenReader: "_A_TABLE_SORT_ADDITIONAL_DROPDOWN_TITLE_{{count}}_",
			buttonTextClass: "a_badge a_bg_primary",
			disabled: this.disabledSort,
			dropdownClass: "a_filter_horizontal__wrapper",
			dropdownRenderDefault: !1,
			dropdownTag: "div",
			hasCaret: !1,
			inBody: !0,
			extra: { count: this.countModelSort },
			isCloseByClickInside: !1,
			lockArrowsNavigation: !1,
			lockTabNavigation: !1,
			onOpen: this.initUnappliedModelSort
		}, { dropdown: () => u("div", { class: "a_filter_horizontal" }, [u("div", { class: "a_filter_horizontal__header__wrapper" }, [u("div", { class: "a_filter_horizontal__header" }, [u("div", { class: "a_filter_horizontal__header__texts" }, [u(r, {
			class: "a_filter_horizontal__header__texts__filter",
			tag: "span",
			text: "_A_TABLE_SORT_ADDITIONAL_HEADER_"
		})])])]), u("div", { class: "a_filter_horizontal__body__wrapper" }, [u("div", { class: "a_filter_horizontal__body" }, [u(n, {
			idPrefix: this.idPrefix,
			class: "a_filter_horizontal__body__form",
			classColumnDefault: "",
			classColumns: "",
			data: this.dataForForm,
			excludeRenderAttributes: this.excludeRenderAttributes,
			modelValue: this.unappliedModelSort,
			showErrors: !1,
			onChange: this.updateUnappliedModelSort
		}, { slotAppend: ({ item: e }) => u("div", { class: "a_column a_column_1 a_column_2_touch a_d_flex a_align_items_center" }, [u(t, {
			type: "button",
			class: "a_btn a_btn_primary",
			title: "_A_TABLE_SORT_ADDITIONAL_BTN_DELETE_",
			textScreenReader: "_A_TABLE_SORT_ADDITIONAL_BTN_DELETE_",
			disabled: !this.unappliedModelSort?.[e.additionalProps.index]?.sortId,
			iconLeft: l,
			onClick: () => this.removeUnappliedModelSort({ item: e })
		})]) })]), u("div", { class: "a_filter_horizontal__footer" }, [u("div", { class: "a_filter_horizontal__footer__actions" }, [u(t, {
			type: "button",
			class: "a_btn a_btn_primary a_text_nowrap a_filter_horizontal__footer__actions__btn_search",
			iconLeft: p,
			text: "_A_TABLE_SORT_ADDITIONAL_START_",
			disabled: this.disabledSort,
			onClick: this.changeModelSortInTable
		}), u(t, {
			type: "button",
			class: "a_btn a_btn_secondary a_text_nowrap a_filter_horizontal__footer__actions__btn_close",
			text: "_A_TABLE_SORT_ADDITIONAL_CLOSE_DROPDOWN_",
			onClick: this.closeDropdown
		})])])])]) }) : null;
	}
};
export { m as default };
