import e from "../../ATranslation/ATranslation.js";
import t from "../../AButton/AButton.js";
import n from "../../AIcon/Icons/Close.js";
import r from "./compositionAPI/DeleteAPI.js";
import i from "./compositionAPI/DisabledAPI.js";
import a from "./compositionAPI/HiddenAPI.js";
import o from "./compositionAPI/IdsAPI.js";
import s from "./compositionAPI/StylesAPI.js";
import c from "./compositionAPI/TitleAPI.js";
import { h as l } from "vue";
//#region src/ATableForm/ATableFormCellAction/ATableFormCellAction.js
var u = "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"16\" height=\"16\" fill=\"currentColor\" class=\"bi bi-floppy2-fill\" viewBox=\"0 0 16 16\">\n  <path d=\"M12 2h-2v3h2z\"/>\n  <path d=\"M1.5 0A1.5 1.5 0 0 0 0 1.5v13A1.5 1.5 0 0 0 1.5 16h13a1.5 1.5 0 0 0 1.5-1.5V2.914a1.5 1.5 0 0 0-.44-1.06L14.147.439A1.5 1.5 0 0 0 13.086 0zM4 6a1 1 0 0 1-1-1V1h10v4a1 1 0 0 1-1 1zM3 9h10a1 1 0 0 1 1 1v5H2v-5a1 1 0 0 1 1-1\"/>\n</svg>", d = "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"16\" height=\"16\" fill=\"currentColor\" class=\"bi bi-pencil-fill\" viewBox=\"0 0 16 16\">\n  <path d=\"M12.854.146a.5.5 0 0 0-.707 0L10.5 1.793 14.207 5.5l1.647-1.646a.5.5 0 0 0 0-.708zm.646 6.061L9.793 2.5 3.293 9H3.5a.5.5 0 0 1 .5.5v.5h.5a.5.5 0 0 1 .5.5v.5h.5a.5.5 0 0 1 .5.5v.5h.5a.5.5 0 0 1 .5.5v.207zm-7.468 7.468A.5.5 0 0 1 6 13.5V13h-.5a.5.5 0 0 1-.5-.5V12h-.5a.5.5 0 0 1-.5-.5V11h-.5a.5.5 0 0 1-.5-.5V10h-.5a.5.5 0 0 1-.175-.032l-.179.178a.5.5 0 0 0-.11.168l-2 5a.5.5 0 0 0 .65.65l5-2a.5.5 0 0 0 .168-.11z\"/>\n</svg>", f = "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"16\" height=\"16\" fill=\"currentColor\" class=\"bi bi-trash\" viewBox=\"0 0 16 16\">\n  <path d=\"M5.5 5.5A.5.5 0 0 1 6 6v6a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5m2.5 0a.5.5 0 0 1 .5.5v6a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5m3 .5a.5.5 0 0 0-1 0v6a.5.5 0 0 0 1 0z\"/>\n  <path d=\"M14.5 3a1 1 0 0 1-1 1H13v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V4h-.5a1 1 0 0 1-1-1V2a1 1 0 0 1 1-1H6a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1h3.5a1 1 0 0 1 1 1zM4.118 4 4 4.059V13a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1V4.059L11.882 4zM2.5 3h11V2h-11z\"/>\n</svg>", p = {
	name: "ATableFormCellAction",
	props: {
		actionsClasses: {
			type: Object,
			required: !1,
			default: () => ({})
		},
		actionsDisabledCallback: {
			type: Object,
			required: !1,
			default: () => ({})
		},
		actionsHideCallback: {
			type: Object,
			required: !1,
			default: () => ({})
		},
		actionsTitleCallback: {
			type: Object,
			required: !1,
			default: () => ({})
		},
		extra: {
			type: Object,
			required: !1,
			default: void 0
		},
		hasActiveEditRow: {
			type: Boolean,
			required: !1,
			default: !1
		},
		id: {
			type: String,
			required: !0
		},
		isActionsSticky: {
			type: Boolean,
			required: !1,
			default: !1
		},
		isActiveEditMode: {
			type: Boolean,
			required: !1,
			default: !1
		},
		isDeletable: {
			type: Boolean,
			required: !1,
			default: !1
		},
		isDeletableConfirm: {
			type: Boolean,
			required: !1,
			default: !1
		},
		isEditable: {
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
		isSaving: {
			type: Boolean,
			required: !1,
			default: !1
		},
		onCancelEditRow: {
			type: Function,
			required: !0
		},
		onDeleteRow: {
			type: Function,
			required: !0
		},
		onEditRow: {
			type: Function,
			required: !0
		},
		onSaveEditRow: {
			type: Function,
			required: !0
		},
		row: {
			type: Object,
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
		let { isDeleteDisabled: t, isEditDisabled: n } = i(e), { isDeleteHidden: l, isEditHidden: u } = a(e), { idBtnCancel: d, idBtnDelete: f, idBtnEdit: p, idBtnSave: m } = o(e), { onDeleteClick: h } = r(e, {
			idBtnDelete: f,
			isActionsDisabled: t
		}), { columnStyles: g } = s(e), { deleteTitle: _, editTitle: v } = c(e);
		return {
			columnStyles: g,
			deleteTitle: _,
			editTitle: v,
			idBtnCancel: d,
			idBtnDelete: f,
			idBtnEdit: p,
			idBtnSave: m,
			isDeleteDisabled: t,
			isDeleteHidden: l,
			isEditDisabled: n,
			isEditHidden: u,
			onDeleteClick: h
		};
	},
	render() {
		let r = this.isHeader ? "th" : "td";
		return l(r, {
			class: [
				"a_table_form__cell",
				`a_table_form__cell_${r}`,
				"a_table_form__cell_actions",
				{ a_table_form__cell_actions_sticky: this.isActionsSticky }
			],
			style: this.columnStyles
		}, [this.isHeader ? l("span", { class: "a_sr_only" }, [l(e, {
			tag: "span",
			text: this.texts.actionsColumn
		})]) : this.isFooter ? null : l("div", {
			class: "a_table_form__actions",
			role: "group"
		}, this.isActiveEditMode ? [l(t, {
			id: this.idBtnSave,
			class: ["a_table_form__action_button", this.actionsClasses.editSave],
			disabled: this.isSaving,
			extra: this.extra,
			iconLeft: u,
			title: this.texts.actionEditSave,
			textScreenReader: this.texts.actionEditSave,
			onClick: () => this.onSaveEditRow({
				id: this.id,
				row: this.row,
				rowIndex: this.rowIndex
			})
		}), l(t, {
			id: this.idBtnCancel,
			class: ["a_table_form__action_button", this.actionsClasses.editCancel],
			disabled: this.isSaving,
			extra: this.extra,
			iconLeft: n,
			title: this.texts.actionEditCancel,
			textScreenReader: this.texts.actionEditCancel,
			onClick: () => this.onCancelEditRow({
				id: this.id,
				row: this.row,
				rowIndex: this.rowIndex,
				trigger: "cancel"
			})
		})] : [(this.isDeletable || this.isDeletableConfirm) && !this.isDeleteHidden && l(t, {
			id: this.idBtnDelete,
			class: ["a_table_form__action_button", this.actionsClasses.delete],
			disabled: this.isDeleteDisabled,
			extra: this.extra,
			iconLeft: f,
			title: this.deleteTitle,
			textScreenReader: this.deleteTitle,
			onClick: this.onDeleteClick
		}), this.isEditable && !this.isEditHidden && l(t, {
			id: this.idBtnEdit,
			class: ["a_table_form__action_button", this.actionsClasses.edit],
			disabled: this.isEditDisabled,
			extra: this.extra,
			iconLeft: d,
			title: this.editTitle,
			textScreenReader: this.editTitle,
			onClick: () => this.onEditRow({
				id: this.id,
				row: this.row,
				rowIndex: this.rowIndex
			})
		})])]);
	}
};
//#endregion
export { p as default };
