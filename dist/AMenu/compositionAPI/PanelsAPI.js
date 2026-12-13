import { AKeyParent as e } from "../../const/AKeys.js";
import { aLast as t } from "../../utils/utilsArray.js";
import { setFocusToFirstLinkInPanel as n } from "../utils/utils.js";
import { computed as r, ref as i, toRef as a } from "vue";
//#region src/AMenu/compositionAPI/PanelsAPI.js
function o(o, { dataKeyById: s = r(() => ({})), resetSearch: c = () => {} }) {
	let l = a(o, "menuId"), u = i([]), d = r(() => u.value.length > 0), f = ({ parentId: t, panelParentsOpenLocal: n }) => {
		if (t) {
			n.unshift(t);
			let r = s.value[t][e];
			return f({
				parentId: r,
				panelParentsOpenLocal: n
			});
		}
		return n;
	};
	return {
		closeAllPanels: () => {
			u.value = [], c();
		},
		isSubMenuOpen: d,
		panelParentsOpen: u,
		setDefaultMenu: () => {
			c(), u.value = [];
		},
		togglePanel: ({ parentIds: e, parentId: r, isLinkInSearchPanel: i, withoutFocus: a }) => {
			if (e) u.value = e;
			else {
				let e = u.value.indexOf(r), t = f({
					parentId: r,
					panelParentsOpenLocal: []
				});
				!i && e !== -1 && t.splice(-1, 1), u.value = t;
			}
			a || n({
				menuId: l.value,
				panelId: t(u.value) || ""
			}), c();
		}
	};
}
//#endregion
export { o as default };
