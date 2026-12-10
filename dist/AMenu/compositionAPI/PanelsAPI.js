import { setFocusToFirstLinkInPanel as e } from "../utils/utils.js";
import { AKeyParent as t } from "../../const/AKeys.js";
import { aLast as n } from "../../utils/utilsArray.js";
import { computed as r, ref as i, toRef as a } from "vue";
// src/AMenu/compositionAPI/PanelsAPI.js
function o(o, { dataKeyById: s = r(() => ({})), resetSearch: c = () => {} }) {
	let l = a(o, "menuId"), u = i([]), d = r(() => u.value.length > 0), f = ({ parentId: e, panelParentsOpenLocal: n }) => {
		if (e) {
			n.unshift(e);
			let r = s.value[e][t];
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
		togglePanel: ({ parentIds: t, parentId: r, isLinkInSearchPanel: i, withoutFocus: a }) => {
			if (t) u.value = t;
			else {
				let e = u.value.indexOf(r), t = f({
					parentId: r,
					panelParentsOpenLocal: []
				});
				!i && e !== -1 && t.splice(-1, 1), u.value = t;
			}
			a || e({
				menuId: l.value,
				panelId: n(u.value) || ""
			}), c();
		}
	};
}
export { o as default };
