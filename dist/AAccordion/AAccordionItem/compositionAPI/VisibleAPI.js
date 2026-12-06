import { computed as e, inject as t, ref as n, toRef as r } from "vue";
import { get as i } from "lodash-es";
//#region src/AAccordion/AAccordionItem/compositionAPI/VisibleAPI.js
function a(a) {
	let o = r(a, "item"), s = t("keyIsRender"), c = t("keyIsRenderBodyByFirstOpen"), l = n(!1), u = e(() => {
		if (c.value) return i(o.value, c.value);
	});
	return {
		isBodyVisible: e(() => !u.value || l.value),
		isOpenFirst: l,
		isRender: e(() => !s.value || !!i(o.value, s.value, !0))
	};
}
//#endregion
export { a as default };
