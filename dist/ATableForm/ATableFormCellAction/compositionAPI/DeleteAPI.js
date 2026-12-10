import e from "../../../compositionAPI/AConfirmAPI.js";
import { setFocusToElement as t } from "../../../utils/utilsDOM.js";
import { computed as n, nextTick as r, toRef as i } from "vue";
// src/ATableForm/ATableFormCellAction/compositionAPI/DeleteAPI.js
function a(a, { idBtnDelete: o = n(() => ""), isActionsDisabled: s = n(() => !1) }) {
	let c = i(a, "id"), l = i(a, "isDeletable"), u = i(a, "isDeletableConfirm"), d = i(a, "onDeleteRow"), f = i(a, "row"), p = i(a, "rowIndex"), m = i(a, "texts"), { closeConfirm: h, openConfirm: g } = e(), _ = () => {
		h(), r().then(() => {
			t({ selector: `#${o.value}` });
		});
	}, v = () => {
		g({
			bodyHtml: m.value.actionDeleteConfirmBody,
			closeButtonText: m.value.actionDeleteConfirmClose,
			headerText: m.value.actionDeleteConfirmHeader,
			save: async () => {
				await d.value({
					btnDeleteId: o.value,
					row: f.value,
					rowIndex: p.value,
					rowId: c.value
				}), h();
			},
			close: _,
			saveButtonText: m.value.actionDeleteConfirmSave
		});
	};
	return { onDeleteClick: () => {
		s.value || (u.value ? v() : l.value && d.value({
			btnDeleteId: o.value,
			row: f.value,
			rowIndex: p.value,
			rowId: c.value
		}));
	} };
}
export { a as default };
