import { ALERT_ICONS as e } from "../utils/icons.js";
import { getComponentOption as t } from "../../plugins/AComponentsPlugin.js";
import { computed as n, toRef as r } from "vue";
// src/AAlert/compositionAPI/IconAPI.js
function i(i) {
	let a = r(i, "icon"), o = r(i, "showIcon"), s = r(i, "type");
	return { iconLocal: n(() => {
		if (o.value) return a.value ? a.value : t("AAlert", "icons", {})[s.value] ?? e[s.value];
	}) };
}
export { i as default };
