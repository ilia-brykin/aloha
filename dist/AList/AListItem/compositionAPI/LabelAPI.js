import { computed as e, toRef as t } from "vue";
import { get as n, isArray as r, isFunction as i } from "lodash-es";
//#region src/AList/AListItem/compositionAPI/LabelAPI.js
function a(a) {
	let o = t(a, "isDataSimpleArray"), s = t(a, "item"), c = t(a, "itemIndex"), l = t(a, "keyLabel"), u = t(a, "keyLabelCallback");
	return { label: e(() => o.value ? r(s.value) ? s.value?.[0] || "" : s.value : i(u.value) ? u.value({
		item: s.value,
		itemIndex: c.value
	}) : l.value ? n(s.value, l.value) : s.value) };
}
//#endregion
export { a as default };
