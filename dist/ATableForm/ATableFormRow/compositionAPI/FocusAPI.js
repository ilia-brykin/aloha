import { focusableSelector as e } from "../../../const/AFocusableElements.js";
import { computed as t } from "vue";
//#region src/ATableForm/ATableFormRow/compositionAPI/FocusAPI.js
function n({ idTr: n = t(() => "") }) {
	return {
		focusEditableElementByColumnId: (t) => {
			if (!t) return !1;
			let r = document.getElementById(n.value), i = Array.from(r?.querySelectorAll("[data-column-id]") || []).find((e) => e.dataset.columnId === `${t}`), a = document.getElementById(`${n.value}${t}`), o = i?.querySelector(e) || (a?.matches(e) ? a : a?.querySelector(e));
			return o ? (o.focus(), !0) : !1;
		},
		focusFirstEditableElement: () => {
			let t = document.getElementById(n.value);
			t && Array.from(t.querySelectorAll(".a_table_form__cell:not(.a_table_form__cell_actions)")).map((t) => t.querySelector(e)).find(Boolean)?.focus();
		}
	};
}
//#endregion
export { n as default };
