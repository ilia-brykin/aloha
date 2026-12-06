import { computed as e, toRef as t } from "vue";
import { get as n, isArray as r, isObject as i } from "lodash-es";
//#region src/AList/AListItem/compositionAPI/ChildrenAPI.js
function a(a) {
	let o = t(a, "isDataSimpleArray"), s = t(a, "item"), c = t(a, "keyChildren"), l = e(() => i(s.value)), u = e(() => o.value ? s.value?.[1] : !c.value || !l.value ? [] : n(s.value, c.value) || []);
	return {
		children: u,
		hasChildren: e(() => r(u.value) && u.value.length > 0)
	};
}
//#endregion
export { a as default };
