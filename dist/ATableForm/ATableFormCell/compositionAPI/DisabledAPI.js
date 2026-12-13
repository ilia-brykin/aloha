import { computed as e, toRef as t } from "vue";
//#region src/ATableForm/ATableFormCell/compositionAPI/DisabledAPI.js
function n(n, { formElement: r } = {}) {
	let i = t(n, "column"), a = t(n, "isEditable"), o = t(n, "isEditMode"), s = r || e(() => i.value?.formElement);
	return { disabledLocal: e(() => !!s.value?.disabled || a.value && !o.value) };
}
//#endregion
export { n as default };
