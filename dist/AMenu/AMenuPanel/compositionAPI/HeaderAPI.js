import { AKeyLabel as e } from "../../../const/AKeys.js";
import { computed as t, inject as n, toRef as r } from "vue";
import { get as i } from "lodash-es";
//#region src/AMenu/AMenuPanel/compositionAPI/HeaderAPI.js
function a(a, { openedLevelIndex: o = t(() => 0) }) {
	let s = r(a, "dataKeyById"), c = r(a, "isPanelMain"), l = r(a, "parentId"), u = n("isMenuOpen"), d = t(() => !c.value && !u.value && o.value === 0), f = t(() => {
		let e = i(s.value, l.value);
		return e && !e.disabled ? e.to : void 0;
	});
	return {
		isHeaderPanelVisible: d,
		parentLabel: t(() => i(s.value, `${l.value}.${e}`)),
		parentTo: f
	};
}
//#endregion
export { a as default };
