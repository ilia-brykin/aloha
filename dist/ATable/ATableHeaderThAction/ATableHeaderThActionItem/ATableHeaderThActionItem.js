import e from "../../../AIcon/AIcon.js";
import t from "../../../ATranslation/ATranslation.js";
import n from "../../../AButton/AButton.js";
import r from "./compositionAPI/AttributesComponentAPI.js";
import i from "./compositionAPI/ButtonVisibleAPI.js";
import a from "../../compositionAPI/DragAndDropChildAPI.js";
import o from "./compositionAPI/LabelAPI.js";
import s from "./compositionAPI/MoveColumnAPI.js";
import { h as c } from "vue";
//#region src/ATable/ATableHeaderThAction/ATableHeaderThActionItem/ATableHeaderThActionItem.js
var l = "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"16\" height=\"16\" fill=\"currentColor\" class=\"bi bi-chevron-down\" viewBox=\"0 0 16 16\">\n  <path fill-rule=\"evenodd\" d=\"M1.646 4.646a.5.5 0 0 1 .708 0L8 10.293l5.646-5.647a.5.5 0 0 1 .708.708l-6 6a.5.5 0 0 1-.708 0l-6-6a.5.5 0 0 1 0-.708\"/>\n</svg>", u = "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"16\" height=\"16\" fill=\"currentColor\" class=\"bi bi-chevron-up\" viewBox=\"0 0 16 16\">\n  <path fill-rule=\"evenodd\" d=\"M7.646 4.646a.5.5 0 0 1 .708 0l6 6a.5.5 0 0 1-.708.708L8 5.707l-5.646 5.647a.5.5 0 0 1-.708-.708z\"/>\n</svg>", d = "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"16\" height=\"16\" fill=\"currentColor\" class=\"bi bi-grip-vertical\" viewBox=\"0 0 16 16\">\n  <path d=\"M7 2a1 1 0 1 1-2 0 1 1 0 0 1 2 0m3 0a1 1 0 1 1-2 0 1 1 0 0 1 2 0M7 5a1 1 0 1 1-2 0 1 1 0 0 1 2 0m3 0a1 1 0 1 1-2 0 1 1 0 0 1 2 0M7 8a1 1 0 1 1-2 0 1 1 0 0 1 2 0m3 0a1 1 0 1 1-2 0 1 1 0 0 1 2 0m-3 3a1 1 0 1 1-2 0 1 1 0 0 1 2 0m3 0a1 1 0 1 1-2 0 1 1 0 0 1 2 0m-3 3a1 1 0 1 1-2 0 1 1 0 0 1 2 0m3 0a1 1 0 1 1-2 0 1 1 0 0 1 2 0\"/>\n</svg>", f = {
	name: "ATableHeaderThActionItem",
	components: {
		AIcon: e,
		ATranslation: t
	},
	props: {
		column: {
			type: Object,
			required: !0
		},
		columnIndex: {
			type: Number,
			required: !0
		},
		columnIndexDraggable: {
			type: Number,
			required: !1,
			default: -1
		},
		disabledOptions: {
			type: Boolean,
			required: !1
		},
		searchColumnModel: {
			type: String,
			required: !0
		}
	},
	emits: [
		"dragendParent",
		"dragstartParent",
		"dragenterParent",
		"dragleaveParent"
	],
	inject: [
		"changeColumnsOrdering",
		"columnsOrdered",
		"isColumnsDnd",
		"isLoadingOptions",
		"isLoadingTable",
		"modelColumnsVisibleLocal",
		"tableId"
	],
	setup(e, t) {
		let { attributesForRoot: n, isLocked: c, root: l } = a(e, t, {
			classOverString: "a_table__th__dropdown__li_over",
			inDropdown: !0
		}), { labelLocal: u, labelTranslated: d } = o(e), { buttonVisibleProps: f, isColumnVisible: p } = i(e, { isLocked: c }), { idButtonArrowDown: m, idButtonArrowUp: h, isButtonArrowDownVisible: g, isButtonArrowUpVisible: _, moveColumnDown: v, moveColumnUp: y } = s(e), { attributesComponent: b } = r(e, {
			attributesForRoot: n,
			isColumnVisible: p,
			isLocked: c,
			labelTranslated: d
		});
		return {
			attributesComponent: b,
			attributesForRoot: n,
			buttonVisibleProps: f,
			idButtonArrowDown: m,
			idButtonArrowUp: h,
			isButtonArrowDownVisible: g,
			isButtonArrowUpVisible: _,
			isLocked: c,
			labelLocal: u,
			moveColumnDown: v,
			moveColumnUp: y,
			root: l
		};
	},
	render() {
		return this.column.isRender === !1 ? null : c("li", this.attributesComponent, [c("div", { class: "a_dropdown__item_text a_table__th__dropdown_item" }, [c("div", { class: "a_table__th__dropdown_item__child" }, [
			c(n, this.buttonVisibleProps),
			c("span", { class: "a_position_relative" }, [
				this.column.icon && c(e, {
					icon: this.column.icon,
					class: "a_table__th__icon"
				}),
				c(t, {
					tag: "span",
					class: "a_table__th__text",
					safeHtml: this.labelLocal
				}),
				this.column.title && c(t, {
					title: this.column.title,
					"aria-hidden": !0,
					tag: "span",
					class: "a_position_absolute_all"
				}),
				this.column.title && c(t, {
					text: this.column.title,
					tag: "span",
					class: "a_sr_only"
				})
			]),
			!this.isLocked && this.isColumnsDnd ? [this.isButtonArrowUpVisible && c(n, {
				id: this.idButtonArrowUp,
				class: "a_sr_only_focusable a_btn a_btn_link a_p_0 a_table__th__dropdown_item__btn_arrow",
				disabled: this.disabledOptions,
				type: "button",
				iconLeft: u,
				title: "_A_TABLE_OPTIONS_BTN_ARROW_UP_TITLE_",
				textScreenReader: "_A_TABLE_OPTIONS_BTN_ARROW_UP_TITLE_",
				onClick: this.moveColumnUp
			}), this.isButtonArrowDownVisible && c(n, {
				id: this.idButtonArrowDown,
				class: "a_sr_only_focusable a_btn a_btn_link a_p_0 a_table__th__dropdown_item__btn_arrow",
				disabled: this.disabledOptions,
				type: "button",
				iconLeft: l,
				title: "_A_TABLE_OPTIONS_BTN_ARROW_DOWN_TITLE_",
				textScreenReader: "_A_TABLE_OPTIONS_BTN_ARROW_DOWN_TITLE_",
				onClick: this.moveColumnDown
			})] : ""
		]), !this.isLocked && this.isColumnsDnd && c(e, {
			icon: d,
			class: "a_table__th__dropdown_item__icon_dnd"
		})])]);
	}
};
//#endregion
export { f as default };
