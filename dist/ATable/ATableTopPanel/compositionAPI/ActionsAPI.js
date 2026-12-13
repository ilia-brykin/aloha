import { getTranslatedText as e } from "../../../ATranslation/compositionAPI/UtilsAPI.js";
import t from "../../../compositionAPI/AConfirmAPI.js";
import { getMultipleButtonId as n } from "../../utils/utils.js";
import { computed as r, inject as i, toRef as a } from "vue";
import { cloneDeep as o, forEach as s, isFunction as c } from "lodash-es";
//#region src/ATable/ATableTopPanel/compositionAPI/ActionsAPI.js
function l(l, { emit: u }) {
	let d = a(l, "areAllRowsSelected"), f = a(l, "closeMultipleActionsActive"), p = a(l, "multipleActions"), m = a(l, "selectedRows"), h = a(l, "tableActions"), g = i("tableId"), _ = i("currentMultipleActions"), v = i("rowsLocalAll"), { changeConfirmOptions: y, closeConfirm: b, openConfirm: x } = t(), S = !1, C = r(() => n({ tableId: g.value })), w = r(() => {
		let e = [];
		return s(o(h.value), (t) => {
			if (!t.isHidden) {
				if (c(t.callback)) {
					let e = t.callback;
					t.callback = () => e({
						id: t.id,
						action: t
					});
				}
				e.push(t);
			}
		}), e;
	}), T = ({ action: e, callbackDefault: t }) => {
		let n = o(e);
		n.callback = t, u("toggleMultipleActionsActive", {
			isActive: !0,
			action: n
		});
	}, E = () => {
		u("toggleMultipleActionsActive", { action: _.value });
	}, D = r(() => {
		let e = o(p.value);
		return s(e, (e) => {
			if (c(e.callback)) {
				let t = e.callback;
				e.callback = () => T({
					action: e,
					callbackDefault: t
				});
			}
		}), e;
	}), O = async () => {
		if (!S) {
			S = !0, y({
				disabledSave: !0,
				loading: !0
			});
			try {
				await _.value.callback({
					close: f.value,
					rows: m.value,
					rowsVisible: v.value,
					id: C.value,
					areAllRowsSelected: d.value,
					action: _.value
				});
			} catch (e) {
				throw y({
					disabledSave: !1,
					loading: !1
				}), e;
			} finally {
				S = !1;
			}
			b(), E();
		}
	};
	return {
		buttonMultipleId: C,
		currentMultipleActions: _,
		multipleActionsFiltered: D,
		onCancelMultipleActions: E,
		onOpenModalMultipleActions: () => {
			_.value.isConfirm ? x({
				headerText: "_A_TABLE_EXECUTE_MULTIPLE_ACTION_",
				bodyHtml: "_A_TABLE_EXECUTE_MULTIPLE_ACTION_BODY_HTML_{{action}}_{{selectedRows}}_",
				saveButtonText: "_A_TABLE_EXECUTE_MULTIPLE_ACTION_BTN_SAVE_",
				extra: {
					action: e({ placeholder: _.value.text }),
					selectedRows: m.value.length
				},
				save: O
			}) : _.value.callback({
				close: f.value,
				rows: m.value,
				rowsVisible: v.value,
				id: C.value,
				areAllRowsSelected: d.value,
				action: _.value
			});
		},
		tableActionsFiltered: w
	};
}
//#endregion
export { l as default };
