import { AKeyParent as e } from "../../../const/AKeys.js";
import t from "../../../const/AKeysCode.js";
import { computed as n, inject as r, toRef as i } from "vue";
//#region src/AMenu/AMenuPanelLink/compositionAPI/EventsAPI.js
function a(a, { id: o = n(() => void 0) }) {
	let s = i(a, "isLinkInSearchPanel"), c = i(a, "item"), l = r("clickMenuLink"), u = r("isPanelMain"), d = r("togglePanel"), f = () => {
		d({
			parentId: o.value,
			isLinkInSearchPanel: s.value,
			isPanelMain: u.value
		});
	};
	return {
		clickLink: ({ $event: t }) => {
			s.value && d({
				parentId: c.value[e],
				isLinkInSearchPanel: s.value
			}), l({
				ctrlKey: t.ctrlKey || t.metaKey,
				isPanelMain: u.value
			});
		},
		onKeydown: (e) => {
			(e.keyCode === t.enter || e.keyCode === t.space) && (f(), e.stopPropagation(), e.preventDefault());
		},
		openSubMenu: f
	};
}
//#endregion
export { a as default };
