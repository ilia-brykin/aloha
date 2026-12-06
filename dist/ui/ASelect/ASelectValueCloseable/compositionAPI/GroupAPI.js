import { getTranslatedText as e, isPlaceholderTranslate as t } from "../../../../ATranslation/compositionAPI/UtilsAPI.js";
import { computed as n, toRef as r } from "vue";
import { get as i } from "lodash-es";
//#region src/ui/ASelect/ASelectValueCloseable/compositionAPI/GroupAPI.js
function a(a) {
	let o = r(a, "alwaysTranslate"), s = r(a, "data"), c = r(a, "keyGroup"), l = r(a, "keyGroupLabelCallback"), u = r(a, "mode"), d = r(a, "translateGroup");
	return { groupLabel: n(() => {
		if (!u.value === "one_per_group" || !c.value) return;
		let n = i(s.value, c.value);
		if (!n) return;
		let r = n;
		return l.value && (r = l.value({
			item: s.value,
			inDropdown: !1,
			group: n
		})), d.value && t(r) ? e({
			placeholder: r,
			alwaysTranslate: o.value
		}) : r;
	}) };
}
//#endregion
export { a as default };
