import { computed as e, toRef as t } from "vue";
import { isPlainObject as n, isString as r } from "lodash-es";
//#region src/ADropdown/ADropdownAction/compositionAPI/AttributesAPI.js
function i(i) {
	let a = t(i, "action");
	return { attributesAction: e(() => {
		let e = {
			...a.value,
			isHiddenCallback: void 0,
			classReplace: void 0
		};
		return a.value.classReplace ? e.class = a.value.classReplace : r(e.class) ? e.class += " a_dropdown__item" : n(e.class) ? e.class.a_dropdown__item = !0 : e.class = "a_dropdown__item", e.type === "link" && (e.type = void 0), e;
	}) };
}
//#endregion
export { i as default };
