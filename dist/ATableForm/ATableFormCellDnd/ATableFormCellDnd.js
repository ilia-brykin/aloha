import e from "../../AIcon/AIcon.js";
import t from "../../ATranslation/ATranslation.js";
import n from "../../AButton/AButton.js";
import r from "./compositionAPI/IdAPI.js";
import { computed as i, h as a } from "vue";
//#region src/ATableForm/ATableFormCellDnd/ATableFormCellDnd.js
var o = "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"16\" height=\"16\" fill=\"currentColor\" class=\"bi bi-chevron-down\" viewBox=\"0 0 16 16\">\n  <path fill-rule=\"evenodd\" d=\"M1.646 4.646a.5.5 0 0 1 .708 0L8 10.293l5.646-5.647a.5.5 0 0 1 .708.708l-6 6a.5.5 0 0 1-.708 0l-6-6a.5.5 0 0 1 0-.708\"/>\n</svg>", s = "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"16\" height=\"16\" fill=\"currentColor\" class=\"bi bi-chevron-up\" viewBox=\"0 0 16 16\">\n  <path fill-rule=\"evenodd\" d=\"M7.646 4.646a.5.5 0 0 1 .708 0l6 6a.5.5 0 0 1-.708.708L8 5.707l-5.646 5.647a.5.5 0 0 1-.708-.708z\"/>\n</svg>", c = "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"16\" height=\"16\" fill=\"currentColor\" class=\"bi bi-grip-vertical\" viewBox=\"0 0 16 16\">\n  <path d=\"M7 2a1 1 0 1 1-2 0 1 1 0 0 1 2 0m3 0a1 1 0 1 1-2 0 1 1 0 0 1 2 0M7 5a1 1 0 1 1-2 0 1 1 0 0 1 2 0m3 0a1 1 0 1 1-2 0 1 1 0 0 1 2 0M7 8a1 1 0 1 1-2 0 1 1 0 0 1 2 0m3 0a1 1 0 1 1-2 0 1 1 0 0 1 2 0m-3 3a1 1 0 1 1-2 0 1 1 0 0 1 2 0m3 0a1 1 0 1 1-2 0 1 1 0 0 1 2 0m-3 3a1 1 0 1 1-2 0 1 1 0 0 1 2 0m3 0a1 1 0 1 1-2 0 1 1 0 0 1 2 0\"/>\n</svg>", l = "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"16\" height=\"16\" fill=\"currentColor\" class=\"bi bi-lock-fill\" viewBox=\"0 0 16 16\">\n  <path d=\"M8 1a2 2 0 0 1 2 2v4H6V3a2 2 0 0 1 2-2m3 6V3a3 3 0 0 0-6 0v4a2 2 0 0 0-2 2v5a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2\"/>\n</svg>", u = {
	name: "ATableFormCellDnd",
	props: {
		canMoveRowDown: {
			type: Function,
			required: !0
		},
		canMoveRowUp: {
			type: Function,
			required: !0
		},
		id: {
			type: String,
			required: !0
		},
		isCreateMode: {
			type: Boolean,
			required: !1,
			default: !1
		},
		isDragAndDrop: {
			type: Boolean,
			required: !1,
			default: !1
		},
		isDndDisabled: {
			type: Boolean,
			required: !1,
			default: !1
		},
		isDndLocked: {
			type: Boolean,
			required: !1,
			default: !1
		},
		isFooter: {
			type: Boolean,
			required: !1,
			default: !1
		},
		isHeader: {
			type: Boolean,
			required: !1,
			default: !1
		},
		moveRowDown: {
			type: Function,
			required: !0
		},
		moveRowUp: {
			type: Function,
			required: !0
		},
		onDragend: {
			type: Function,
			required: !0
		},
		onDragstart: {
			type: Function,
			required: !0
		},
		rowIndex: {
			type: Number,
			required: !0
		},
		texts: {
			type: Object,
			required: !1,
			default: () => ({})
		},
		widths: {
			type: Object,
			required: !1,
			default: () => ({})
		}
	},
	setup(e) {
		let { idBtnDown: t, idBtnUp: n } = r(e);
		return {
			columnStyles: i(() => ({
				maxWidth: `${e.widths.dndColumn}px`,
				minWidth: `${e.widths.dndColumn}px`,
				width: `${e.widths.dndColumn}px`
			})),
			idBtnDown: t,
			idBtnUp: n
		};
	},
	render() {
		let r = this.isHeader ? "th" : "td", i = this.isDragAndDrop && !this.isDndDisabled;
		return a(r, {
			class: [
				"a_table_form__cell",
				`a_table_form__cell_${r}`,
				"a_table_form__cell_reorder"
			],
			style: this.columnStyles
		}, [this.isHeader ? a("span", { class: "a_sr_only" }, [a(t, {
			tag: "span",
			text: this.texts.reorderColumn
		})]) : this.isCreateMode || this.isFooter ? null : a("div", { class: "a_table_form__reorder_actions" }, [
			this.canMoveRowUp(this.rowIndex) && a(n, {
				id: this.idBtnUp,
				class: "a_sr_only_focusable a_btn a_btn_transparent_dark a_table_form__reorder_button",
				disabled: this.isDndDisabled,
				iconLeft: s,
				preventKeyboardRepeat: !0,
				tabindex: this.isDndDisabled ? -1 : void 0,
				title: this.texts.reorderUp,
				textScreenReader: this.texts.reorderUp,
				onClick: () => this.moveRowUp(this.rowIndex)
			}),
			a("span", {
				"aria-hidden": !0,
				class: ["a_table_form__reorder_handle", { a_table_form__reorder_handle_disabled: this.isDndDisabled }],
				draggable: i,
				onDragend: i ? this.onDragend : void 0,
				onDragstart: i ? ((e) => this.onDragstart(e, this.rowIndex)) : void 0
			}, [a(e, {
				class: "a_table_form__reorder_icon",
				icon: this.isDndLocked ? l : c
			})]),
			a("span", { class: "a_sr_only" }, [a(t, {
				tag: "span",
				text: this.isDndDisabled ? this.texts.reorderDisabled : this.texts.reorderHandle
			})]),
			this.canMoveRowDown(this.rowIndex) && a(n, {
				id: this.idBtnDown,
				class: "a_sr_only_focusable a_btn a_btn_transparent_dark a_table_form__reorder_button",
				disabled: this.isDndDisabled,
				iconLeft: o,
				preventKeyboardRepeat: !0,
				tabindex: this.isDndDisabled ? -1 : void 0,
				title: this.texts.reorderDown,
				textScreenReader: this.texts.reorderDown,
				onClick: () => this.moveRowDown(this.rowIndex)
			})
		])]);
	}
};
//#endregion
export { u as default };
