import { getComponentOption as e } from "../../plugins/AComponentsPlugin.js";
import { ALERT_ICONS as t } from "../utils/icons.js";
import { computed as n, toRef as r } from "vue";
//#region src/AAlert/compositionAPI/IconAPI.js
function i(i) {
	let a = r(i, "icon"), o = r(i, "showIcon"), s = r(i, "type");
	return { iconLocal: n(() => {
		if (o.value) return a.value ? a.value : e("AAlert", "icons", {})[s.value] ?? t[s.value];
	}) };
}
//#endregion
export { i as default };
