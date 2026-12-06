import { computed as e, inject as t, toRef as n } from "vue";
import { get as r } from "lodash-es";
//#region src/AAccordion/AAccordionItem/compositionAPI/ChildrenAPI.js
function i(i) {
	let a = n(i, "item"), o = t("keyChildren"), s = e(() => r(a.value, o.value, []) || []);
	return {
		children: s,
		hasChildren: e(() => s.value.length !== 0)
	};
}
//#endregion
export { i as default };
