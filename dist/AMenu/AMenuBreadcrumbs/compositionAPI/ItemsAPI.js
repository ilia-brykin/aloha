import { AKeyLabel as e } from "../../../const/AKeys.js";
import { computed as t, toRef as n } from "vue";
import { forEach as r, get as i } from "lodash-es";
//#region src/AMenu/AMenuBreadcrumbs/compositionAPI/ItemsAPI.js
function a(a) {
	let o = n(a, "dataKeyById"), s = n(a, "panelParentsOpen");
	return { breadcrumbsItems: t(() => {
		if (!s.value.length) return [];
		let t = [], n = "_A_MENU_2_MAIN_MENU_", a;
		return r(s.value, (r, s) => {
			t.push({
				isFirst: s === 0,
				label: n,
				panelParentId: r
			}), a = i(o.value, r), n = i(a, e);
		}), t.push({
			panelParentId: void 0,
			label: n,
			to: a && !a.disabled ? a.to : void 0
		}), t;
	}) };
}
//#endregion
export { a as default };
