import { AKeyId as e } from "../../../../const/AKeys.js";
import { setFocusToElement as t } from "../../../../utils/utilsDOM.js";
import n from "../../../../compositionAPI/AConfirmAPI.js";
import { computed as r, nextTick as i, toRef as a } from "vue";
//#region src/ui/AValidatedJson/AValidatedJsonItem/compositionAPI/DeleteAPI.js
function o(o, { emit: s }) {
	let c = a(o, "elementLabel"), l = a(o, "mode"), u = a(o, "modelIndex"), d = a(o, "modelItem"), f = a(o, "parentHtmlId"), { closeConfirm: p, openConfirm: m } = n(), h = r(() => `${f.value}_btn_delete_${u.value}`), g = () => {
		l.value === "list" ? s("delete", { index: u.value }) : s("delete", { key: d.value[e] }), p();
	};
	return {
		btnDeleteId: h,
		openDeleteConfirm: () => {
			m({
				headerText: "_A_VALIDATED_JSON_CONFIRM_DELETE_HEADER_{{elementLabel}}_",
				bodyHtml: "_A_VALIDATED_JSON_CONFIRM_DELETE_BODY_",
				extra: { elementLabel: c.value },
				saveButtonText: "_A_VALIDATED_JSON_CONFIRM_DELETE_BTN_",
				save: g,
				close: () => {
					i().then(() => {
						t({ selector: `#${h.value}` });
					});
				}
			});
		}
	};
}
//#endregion
export { o as default };
