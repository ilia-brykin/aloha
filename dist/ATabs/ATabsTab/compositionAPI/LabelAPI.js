import { computed as e, toRef as t } from "vue";
import { get as n } from "lodash-es";
//#region src/ATabs/ATabsTab/compositionAPI/LabelAPI.js
function r(r) {
	let i = t(r, "tab"), a = t(r, "keyLabel");
	return { labelLocal: e(() => {
		if (a.value) return n(i.value, a.value);
	}) };
}
//#endregion
export { r as default };
