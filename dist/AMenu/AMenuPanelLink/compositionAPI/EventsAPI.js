import e from "../../../const/AKeysCode.js";
import { AKeyParent as t } from "../../../const/AKeys.js";
import { computed as n, inject as r, toRef as i } from "vue";
// src/AMenu/AMenuPanelLink/compositionAPI/EventsAPI.js
function a(a, { id: o = n(() => void 0) }) {
	let s = i(a, "isLinkInSearchPanel"), c = i(a, "item"), l = r("clickMenuLink"), u = r("isPanelMain"), d = r("togglePanel"), f = () => {
		d({
			parentId: o.value,
			isLinkInSearchPanel: s.value,
			isPanelMain: u.value
		});
	};
	return {
		clickLink: ({ $event: e }) => {
			s.value && d({
				parentId: c.value[t],
				isLinkInSearchPanel: s.value
			}), l({
				ctrlKey: e.ctrlKey || e.metaKey,
				isPanelMain: u.value
			});
		},
		onKeydown: (t) => {
			(t.keyCode === e.enter || t.keyCode === e.space) && (f(), t.stopPropagation(), t.preventDefault());
		},
		openSubMenu: f
	};
}
export { a as default };
