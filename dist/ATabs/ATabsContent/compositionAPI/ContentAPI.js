import { computed as e, toRef as t } from "vue";
import { get as n } from "lodash-es";
//#region src/ATabs/ATabsContent/compositionAPI/ContentAPI.js
function r(r) {
	let i = t(r, "tab"), a = t(r, "keyContent");
	return { contentLocal: e(() => {
		if (a.value) return n(i.value, a.value);
	}) };
}
//#endregion
export { r as default };
