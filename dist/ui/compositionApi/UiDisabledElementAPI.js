import { computed as e, toRef as t } from "vue";
import { get as n, isFunction as r } from "lodash-es";
//#region src/ui/compositionApi/UiDisabledElementAPI.js
function i(i) {
	let a = t(i, "dataItem"), o = t(i, "disabled"), s = t(i, "keyDisabled"), c = t(i, "keyDisabledCallback");
	return { disabledElement: e(() => {
		if (o.value || r(c.value) && c.value({ item: a.value }) || s.value && n(a.value, s.value)) return !0;
	}) };
}
//#endregion
export { i as default };
