import { computed as e, inject as t, toRef as n } from "vue";
import { get as r } from "lodash-es";
//#region src/AAccordion/AAccordionItem/compositionAPI/ClassAPI.js
function i(i) {
	let a = n(i, "item"), o = t("keyClassBody"), s = t("keyClassHeader"), c = t("keyClassButton"), l = e(() => {
		if (o.value) return r(a.value, o.value);
	}), u = e(() => {
		if (s.value) return r(a.value, s.value);
	});
	return {
		classBodyLocal: l,
		classButtonLocal: e(() => {
			if (c.value) return r(a.value, c.value);
		}),
		classHeaderLocal: u
	};
}
//#endregion
export { i as default };
