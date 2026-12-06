import { computed as e, toRef as t } from "vue";
//#region src/ui/AInput/compositionAPI/ReadonlyAPI.js
function n(n) {
	let r = t(n, "modelValue"), i = t(n, "readonlyPasswordLength"), a = t(n, "readonlyPasswordSymbol"), o = t(n, "showPassword"), s = t(n, "type");
	return { modelValueReadonly: e(() => s.value === "password" ? o.value ? r.value : a.value.repeat(i.value) : r.value) };
}
//#endregion
export { n as default };
