import { computed as e, toRef as t } from "vue";
// src/ATableForm/ATableFormCell/compositionAPI/ReadonlyAPI.js
function n(n, { formElement: r } = {}) {
	let i = t(n, "column"), a = t(n, "isEditable"), o = t(n, "isEditMode"), s = t(n, "isFooter"), c = r || e(() => i.value?.formElement);
	return { readonlyLocal: e(() => s.value ? !0 : a.value ? c.value?.useRowReadonly ? !o.value : !!c.value?.readonly : !0) };
}
export { n as default };
