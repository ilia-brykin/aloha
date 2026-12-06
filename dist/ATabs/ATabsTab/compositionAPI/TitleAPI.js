import { computed as e, toRef as t } from "vue";
import { get as n } from "lodash-es";
//#region src/ATabs/ATabsTab/compositionAPI/TitleAPI.js
function r(r) {
	let i = t(r, "tab"), a = t(r, "keyTitle");
	return { titleLocal: e(() => {
		if (a.value) return n(i.value, a.value);
	}) };
}
//#endregion
export { r as default };
