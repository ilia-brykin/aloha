import e from "../../const/AKeyBreadcrumbs.js";
import { computed as t, toRef as n } from "vue";
import { forEach as r } from "lodash-es";
//#region src/AMenu/AMenuSearchPanelBreadcrumbs/compositionAPI/BreadcrumbsItemsAPI.js
function i(i) {
	let a = n(i, "item");
	return { breadcrumbsItems: t(() => {
		let t = [{
			label: "_A_MENU_2_MAIN_MENU_",
			isFirst: !0,
			parentIds: []
		}], n = [];
		return r(a.value[e], (e) => {
			n.push(e.parentId), t.push({
				label: e.label,
				parentId: e.parentId,
				parentIds: [...n]
			});
		}), t;
	}) };
}
//#endregion
export { i as default };
