import { computed as e, toRef as t } from "vue";
import { isPlainObject as n, isString as r } from "lodash-es";
//#region src/ui/AFieldset/compositionAPI/ReadonlyAPI.js
function i(i) {
	let a = t(i, "classColumns"), o = "a_form_element_readonly_value_fieldset";
	return { classColumnsReadonly: e(() => n(a.value) ? {
		...a.value,
		[o]: !0
	} : r(a.value) && a.value.length ? `${a.value} ${o}` : o) };
}
//#endregion
export { i as default };
