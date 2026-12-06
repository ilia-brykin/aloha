import { getTranslatedText as e } from "../../../ATranslation/compositionAPI/UtilsAPI.js";
import t from "../../../compositionAPI/AConfirmAPI.js";
import { computed as n, inject as r, toRef as i } from "vue";
import { cloneDeep as a, forEach as o, isFunction as s } from "lodash-es";
//#region src/ATable/ATableTopPanel/compositionAPI/ActionsAPI.js
function c(c, { emit: l }) {
	let u = i(c, "areAllRowsSelected"), d = i(c, "closeMultipleActionsActive"), f = i(c, "multipleActions"), p = i(c, "selectedRows"), m = i(c, "tableActions"), h = r("tableId"), g = r("currentMultipleActions"), _ = r("rowsLocalAll"), { closeConfirm: v, openConfirm: y } = t(), b = n(() => `${h.value}_btn_multiple`), x = n(() => {
		let e = [];
		return o(a(m.value), (t) => {
			if (!t.isHidden) {
				if (s(t.callback)) {
					let e = t.callback;
					t.callback = () => e({
						id: t.id,
						action: t
					});
				}
				e.push(t);
			}
		}), e;
	}), S = ({ action: e, callbackDefault: t }) => {
		let n = a(e);
		n.callback = t, l("toggleMultipleActionsActive", {
			isActive: !0,
			action: n
		});
	}, C = () => {
		l("toggleMultipleActionsActive", { action: g.value });
	}, w = n(() => {
		let e = a(f.value);
		return o(e, (e) => {
			if (s(e.callback)) {
				let t = e.callback;
				e.callback = () => S({
					action: e,
					callbackDefault: t
				});
			}
		}), e;
	}), T = async () => {
		await g.value.callback({
			close: d.value,
			rows: p.value,
			rowsVisible: _.value,
			id: b.value,
			areAllRowsSelected: u.value,
			action: g.value
		}), v(), C();
	};
	return {
		buttonMultipleId: b,
		currentMultipleActions: g,
		multipleActionsFiltered: w,
		onCancelMultipleActions: C,
		onOpenModalMultipleActions: () => {
			g.value.isConfirm ? y({
				headerText: "_A_TABLE_EXECUTE_MULTIPLE_ACTION_",
				bodyHtml: "_A_TABLE_EXECUTE_MULTIPLE_ACTION_BODY_HTML_{{action}}_{{selectedRows}}_",
				saveButtonText: "_A_TABLE_EXECUTE_MULTIPLE_ACTION_BTN_SAVE_",
				extra: {
					action: e({ placeholder: g.value.text }),
					selectedRows: p.value.length
				},
				save: T
			}) : g.value.callback({
				close: d.value,
				rows: p.value,
				rowsVisible: _.value,
				id: b.value,
				areAllRowsSelected: u.value,
				action: g.value
			});
		},
		tableActionsFiltered: x
	};
}
//#endregion
export { c as default };
