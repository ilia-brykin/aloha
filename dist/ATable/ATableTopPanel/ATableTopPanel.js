import e from "../../ATranslation/ATranslation.js";
import t from "../../AElement/AElement.js";
import n from "../../AButton/AButton.js";
import r from "../../compositionAPI/AFiltersAPI.js";
import i from "../../ui/AInput/AInput.js";
import a from "../../ui/ARadio/ARadio.js";
import o from "../../AGroupButtonDropdown/AGroupButtonDropdown.js";
import s from "../ATableSortingAdditional/ATableSortingAdditional.js";
import c from "./compositionAPI/ActionsAPI.js";
import l from "./compositionAPI/CountAllRowsAPI.js";
import u from "./compositionAPI/IdAPI.js";
import d from "./compositionAPI/MultipleAPI.js";
import f from "./compositionAPI/ViewsAPI.js";
import { h as p } from "vue";
//#region src/ATable/ATableTopPanel/ATableTopPanel.js
var m = "<svg version=\"1.1\" xmlns=\"http://www.w3.org/2000/svg\" width=\"16\" height=\"16\" viewBox=\"0 0 1024 1024\">\n    <path d=\"M761.37 637.327l256.642 256.642q5.988 6.844 5.988 15.399t-5.988 15.399l-93.246 93.246q-6.844 5.988-15.399 5.988t-15.399-5.988l-256.642-256.642q-101.802 66.727-223.278 66.727-171.095 0-292.572-121.477t-121.477-292.572 121.477-292.572 292.572-121.477 292.572 121.477 121.477 292.572q0 121.477-66.727 223.278zM130.887 414.049q0 116.344 82.981 199.325t200.181 82.981 199.753-82.553 82.553-199.753-82.553-199.753-199.753-82.553-200.181 82.981-82.981 199.325z\"></path>\n</svg>\n", h = "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"16\" height=\"16\" fill=\"currentColor\" class=\"bi bi-three-dots\" viewBox=\"0 0 16 16\">\n  <path d=\"M3 9.5a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3m5 0a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3m5 0a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3\"/>\n</svg>", g = "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"16\" height=\"16\" fill=\"currentColor\" class=\"bi bi-ui-checks\" viewBox=\"0 0 16 16\">\n  <path d=\"M7 2.5a.5.5 0 0 1 .5-.5h7a.5.5 0 0 1 .5.5v1a.5.5 0 0 1-.5.5h-7a.5.5 0 0 1-.5-.5zM2 1a2 2 0 0 0-2 2v2a2 2 0 0 0 2 2h2a2 2 0 0 0 2-2V3a2 2 0 0 0-2-2zm0 8a2 2 0 0 0-2 2v2a2 2 0 0 0 2 2h2a2 2 0 0 0 2-2v-2a2 2 0 0 0-2-2zm.854-3.646a.5.5 0 0 1-.708 0l-1-1a.5.5 0 1 1 .708-.708l.646.647 1.646-1.647a.5.5 0 1 1 .708.708zm0 8a.5.5 0 0 1-.708 0l-1-1a.5.5 0 0 1 .708-.708l.646.647 1.646-1.647a.5.5 0 0 1 .708.708zM7 10.5a.5.5 0 0 1 .5-.5h7a.5.5 0 0 1 .5.5v1a.5.5 0 0 1-.5.5h-7a.5.5 0 0 1-.5-.5zm0-5a.5.5 0 0 1 .5-.5h5a.5.5 0 0 1 0 1h-5a.5.5 0 0 1-.5-.5m0 8a.5.5 0 0 1 .5-.5h5a.5.5 0 0 1 0 1h-5a.5.5 0 0 1-.5-.5\"/>\n</svg>", _ = {
	name: "ATableTopPanel",
	props: {
		additionalSortingColumns: {
			type: Array,
			required: !1,
			default: () => []
		},
		areAllRowsSelected: {
			type: Boolean,
			required: !0
		},
		areSomeRowsSelected: {
			type: Boolean,
			required: !0
		},
		closeMultipleActionsActive: {
			type: Function,
			required: !0
		},
		countAllRows: {
			type: Number,
			required: !0
		},
		countAllRowsSelectable: {
			type: Number,
			required: !0
		},
		disabledActions: {
			type: Boolean,
			required: !0
		},
		disabledMultipleActions: {
			type: Boolean,
			required: !0
		},
		disabledSort: {
			type: Boolean,
			required: !1
		},
		disabledViews: {
			type: Boolean,
			required: !0
		},
		extra: {
			type: Object,
			required: !1,
			default: void 0
		},
		hasViews: {
			type: Boolean,
			required: !0
		},
		isLabelVisible: {
			type: Boolean,
			required: !1
		},
		isLoadingMultipleActions: {
			type: Boolean,
			required: !1
		},
		isQuickSearch: {
			type: Boolean,
			required: !1
		},
		isSortingMultiColumn: {
			type: Boolean,
			required: !1,
			default: !1
		},
		label: {
			type: [String, Number],
			required: !1,
			default: ""
		},
		labelClass: {
			type: [String, Object],
			required: !1,
			default: void 0
		},
		labelTag: {
			type: String,
			required: !0
		},
		modelQuickSearch: {
			type: String,
			required: !0
		},
		modelSort: {
			type: Array,
			required: !1
		},
		modelView: {
			type: String,
			required: !1,
			default: void 0
		},
		multipleActions: {
			type: Array,
			required: !0
		},
		selectedRows: {
			type: Array,
			required: !0
		},
		showCount: {
			type: Boolean,
			required: !1,
			default: !0
		},
		tableActions: {
			type: Array,
			required: !0
		},
		tableActionsIndexFirstDropdownAction: {
			type: Number,
			required: !1,
			default: -1
		},
		tableActionsIndexFirstDropdownActionMobile: {
			type: Number,
			required: !1,
			default: 0
		},
		useAdditionalSorting: {
			type: Boolean,
			required: !1,
			default: !0
		},
		useViewSlot: {
			type: Boolean,
			required: !1
		},
		viewCurrent: {
			type: Object,
			required: !1,
			default: void 0
		},
		views: {
			type: Array,
			required: !0
		}
	},
	emits: [
		"toggleBtnAllRows",
		"toggleMultipleActionsActive",
		"updateModelQuickSearch",
		"updateViewCurrent"
	],
	inject: [
		"isMultipleActionsActive",
		"rowsLocalAll",
		"tableId"
	],
	setup(e, t) {
		let { tableLabelId: n } = u(), { filterCurrency: i } = r(), { buttonMultipleId: a, currentMultipleActions: o, multipleActionsFiltered: s, onCancelMultipleActions: p, onOpenModalMultipleActions: m, tableActionsFiltered: h } = c(e, t), { isBtnMultipleActionDisabled: g, isBtnSelectAllRowsDisabled: _, multiplePanelId: v, textMultipleBtnAllRowsTranslate: y, textMultipleSelectedTranslateExtra: b, toggleBtnAllRows: x } = d(e, t), { updateViewCurrentLocal: S, viewSlotLocal: C } = f(e, t), { countAllRowsFormatted: w } = l(e);
		return {
			buttonMultipleId: a,
			countAllRowsFormatted: w,
			currentMultipleActions: o,
			filterCurrency: i,
			isBtnMultipleActionDisabled: g,
			isBtnSelectAllRowsDisabled: _,
			multipleActionsFiltered: s,
			multiplePanelId: v,
			onCancelMultipleActions: p,
			onOpenModalMultipleActions: m,
			tableActionsFiltered: h,
			tableLabelId: n,
			textMultipleBtnAllRowsTranslate: y,
			textMultipleSelectedTranslateExtra: b,
			toggleBtnAllRows: x,
			updateViewCurrentLocal: S,
			viewSlotLocal: C
		};
	},
	methods: { updateModelQuickSearch(e) {
		this.$emit("updateModelQuickSearch", e);
	} },
	render() {
		return [p("div", { class: "a_table__top_panel" }, [this.isLabelVisible ? this.$slots.tableLabel ? this.$slots.tableLabel({
			countAllRows: this.countAllRows,
			tableLabelId: this.tableLabelId
		}) : p(this.labelTag, { class: ["a_table__top_panel__label", this.labelClass] }, [p(e, {
			id: this.tableLabelId,
			tag: "span",
			class: "a_table__top_panel__label__text",
			text: this.label,
			extra: this.extra
		}), this.showCount ? p(t, {
			class: "a_table__top_panel__label__count",
			extra: { count: this.countAllRows },
			tag: "span",
			text: this.countAllRowsFormatted,
			textAriaHidden: !0,
			textScreenReader: "_A_TABLE_ALL_ROWS_{{count}}_",
			title: "_A_TABLE_ALL_ROWS_{{count}}_",
			type: "text"
		}) : ""]) : "", p("div", { class: "a_table__top_panel__actions" }, [
			this.$slots.tableActionsPrepend ? this.$slots.tableActionsPrepend({
				isMultipleActionsActive: this.isMultipleActionsActive,
				modelView: this.modelView
			}) : "",
			p(o, {
				actions: this.tableActionsFiltered,
				actionsClasses: [],
				disabled: this.isMultipleActionsActive || this.disabledActions,
				indexFirstDropdownAction: this.tableActionsIndexFirstDropdownAction,
				indexFirstDropdownActionMobile: this.tableActionsIndexFirstDropdownActionMobile,
				minDropdownActions: 0,
				dropdownAttributes: {
					buttonClass: "a_btn a_btn_secondary a_table__action",
					buttonIconLeft: h,
					buttonText: { desktop: "_A_TABLE_ACTIONS_" },
					hasCaret: !1,
					inBody: !0,
					placement: "bottom-end"
				}
			}),
			p(o, {
				actions: this.multipleActionsFiltered,
				actionsClasses: [],
				disabled: this.isMultipleActionsActive || this.disabledMultipleActions,
				indexFirstDropdownAction: 0,
				indexFirstDropdownActionMobile: 0,
				minDropdownActions: 0,
				dropdownAttributes: {
					id: this.buttonMultipleId,
					buttonClass: "a_btn a_btn_secondary a_table__action",
					buttonText: { desktop: "_A_TABLE_MULTIPLE_ACTIONS_" },
					buttonIconLeft: g,
					inBody: !0,
					placement: "bottom-end"
				}
			}),
			this.isQuickSearch ? p(i, {
				label: "_A_TABLE_QUICK_SEARCH_",
				class: "a_table__top_panel__actions__quick_search",
				modelUndefined: "",
				modelValue: this.modelQuickSearch,
				iconPrepend: m,
				"onUpdate:modelValue": this.updateModelQuickSearch
			}) : "",
			this.hasViews ? p(a, {
				modelValue: this.modelView,
				class: "a_d_inline_block",
				isButtonGroup: !0,
				disabled: this.disabledViews,
				slotName: this.viewSlotLocal,
				data: this.views,
				keyId: "id",
				keyLabel: "label",
				hasBorder: !1,
				classFieldset: "a_p_0",
				"onUpdate:modelValue": this.updateViewCurrentLocal
			}, { viewSlot: (e) => this.$slots.viewSlot && this.$slots.viewSlot({ ...e }) }) : "",
			this.useAdditionalSorting ? p(s, {
				additionalSortingColumns: this.additionalSortingColumns,
				disabledSort: this.disabledSort,
				isSortingMultiColumn: this.isSortingMultiColumn,
				modelSort: this.modelSort
			}) : "",
			this.$slots.tableActionsAppend ? this.$slots.tableActionsAppend({
				isMultipleActionsActive: this.isMultipleActionsActive,
				modelView: this.modelView
			}) : ""
		])]), this.isMultipleActionsActive && this.currentMultipleActions ? p("div", {
			id: this.multiplePanelId,
			class: "a_table__multiple_panel"
		}, [p("div", { class: "a_table__multiple_panel__header" }, [p(e, {
			class: "a_table__multiple_panel__header__text",
			tag: "strong",
			text: "_A_TABLE_MULTIPLE_ACTIONS_"
		}), p("div", { class: "a_table__multiple_panel__items" }, [p(e, {
			class: "a_table__multiple_panel__items__selected",
			tag: "span",
			text: "_A_TABLE_MULTIPLE_ITEMS_SELECTED_{{countSelectedRows}}_{{countAllRows}}_{{countSelectedRowsFiltered}}_{{countAllRowsFiltered}}_",
			extra: this.textMultipleSelectedTranslateExtra
		}), this.currentMultipleActions?.isAllRowsSelected && p(n, {
			class: "a_btn a_btn_secondary a_table__multiple_panel__btn_all_rows",
			type: "button",
			text: this.textMultipleBtnAllRowsTranslate,
			extra: this.textMultipleSelectedTranslateExtra,
			disabled: this.isBtnSelectAllRowsDisabled || this.disabledMultipleActions,
			loading: this.isLoadingMultipleActions,
			onClick: this.toggleBtnAllRows
		})])]), p("div", { class: "a_table__multiple_panel__actions" }, [this.currentMultipleActions?.slot && this.$slots.multipleActionActiveSlot ? this.$slots.multipleActionActiveSlot({
			disabled: this.isBtnMultipleActionDisabled || this.isLoadingMultipleActions || this.disabledMultipleActions,
			loading: this.isLoadingMultipleActions,
			text: this.currentMultipleActions?.text,
			action: this.currentMultipleActions,
			onClick: this.onOpenModalMultipleActions,
			close: this.closeMultipleActionsActive,
			rows: this.selectedRows,
			rowsVisible: this.rowsLocalAll,
			id: this.buttonMultipleId,
			areAllRowsSelected: this.areAllRowsSelected,
			countAllRows: this.countAllRows
		}) : p(n, {
			class: "a_btn a_btn_primary a_table__action",
			type: "button",
			disabled: this.isBtnMultipleActionDisabled || this.isLoadingMultipleActions || this.disabledMultipleActions,
			text: this.currentMultipleActions?.text,
			loading: this.isLoadingMultipleActions,
			loadingAlign: "left",
			onClick: this.onOpenModalMultipleActions
		}), p(n, {
			class: "a_btn a_btn_secondary a_table__action",
			type: "button",
			text: "_A_TABLE_MULTIPLE_CANCEL_",
			onClick: this.onCancelMultipleActions
		})])]) : ""];
	}
};
//#endregion
export { _ as default };
