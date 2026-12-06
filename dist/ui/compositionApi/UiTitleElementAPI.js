import { computed as e, toRef as t } from "vue";
import { get as n } from "lodash-es";
//#region src/ui/compositionApi/UiTitleElementAPI.js
function r(r) {
	let i = t(r, "dataItem"), a = t(r, "keyTitle"), o = t(r, "keyTitleCallback");
	return { titleLocal: e(() => {
		if (o.value) return o.value({ item: i.value });
		if (a.value) return n(i.value, a.value);
	}) };
}
//#endregion
export { r as default };
