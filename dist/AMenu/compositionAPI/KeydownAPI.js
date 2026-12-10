import { getElementId as e, getElementOpener as t } from "../utils/utils.js";
import n from "../../compositionAPI/AMobileAPI.js";
import r from "../../const/AKeysCode.js";
import { focusableSelector as i } from "../../const/AFocusableElements.js";
import { computed as a, ref as o, toRef as s } from "vue";
import { forEach as c } from "lodash-es";
// src/AMenu/compositionAPI/KeydownAPI.js
function l(l, { closeMenu: u = () => {}, isMenuOpen: d = a(() => !1), isSubMenuOpen: f = a(() => !1), panelParentsOpen: p = o([]), togglePanel: m = () => {} }) {
	let h = s(l, "menuId"), g = s(l, "onlyMobile"), _ = s(l, "useEscapeForMobile"), v = o(void 0), { isMobileWidth: y } = n(), b = a(() => (!y.value || g.value) && !d.value && f.value), x = (e) => {
		if (!v.value) return;
		let t = v.value.querySelectorAll(i);
		if (t.length === 0) {
			e.preventDefault();
			return;
		}
		let n = t[0], r = t[t.length - 1];
		e.shiftKey ? document.activeElement === n && (r.focus(), e.preventDefault()) : document.activeElement === r && (n.focus(), e.preventDefault());
	}, S = (e) => {
		_.value && (u(), e.preventDefault(), e.stopPropagation());
	}, C = (e) => {
		let t = e || window.$event;
		t.key === "Escape" || t.keyCode === r.escape ? S(e) : (t.key === "Tab" || t.keyCode === r.tab) && x(t);
	}, w = ({ panelIndex: e, panelId: n }) => {
		let r = t({
			menuId: h.value,
			id: n
		});
		r && (e > 0 && m({
			parentIds: p.value.slice(0, e),
			withoutFocus: !0
		}), r.focus());
	}, T = ({ panelIndex: t }) => {
		let n = p.value[t + 1], r = e({
			menuId: h.value,
			id: n,
			suffix: "panel"
		}), i = document.querySelectorAll(`#${r} a.a_menu__link`);
		i.length && i[0].focus();
	}, E = ({ panelId: e }) => {
		let n = t({
			menuId: h.value,
			id: e
		});
		n && (m({
			parentIds: [],
			withoutFocus: !0
		}), n.focus());
	}, D = ({ EVENT: e, PANEL_ELEMENT: t, panelIndex: n, panelId: r }) => {
		let i = t.querySelectorAll("a.a_menu__link");
		e.shiftKey ? document.activeElement === i[0] && (n > 0 ? w({
			panelIndex: n,
			panelId: r
		}) : E({ panelId: r }), e.preventDefault()) : document.activeElement === i[i.length - 1] && (n < p.value.length - 1 ? T({ panelIndex: n }) : n > 0 ? w({
			panelIndex: n,
			panelId: r
		}) : E({ panelId: r }), e.preventDefault());
	}, O = (t) => {
		let n = t || window.$event;
		(n.key === "Tab" || n.keyCode === r.tab) && c(p.value, (t, r) => {
			let i = e({
				menuId: h.value,
				id: t,
				suffix: "panel"
			}), a = document.getElementById(i);
			if (a && a.contains(document.activeElement)) return D({
				EVENT: n,
				PANEL_ELEMENT: a,
				panelIndex: r,
				panelId: t
			}), !1;
		});
	};
	return {
		isDesktopSubMenuVisibleWhenMenuClosed: b,
		menuRef: v,
		removeListenerForKeydownDesktop: () => {
			document.removeEventListener("keydown", O);
		},
		removeListenerForKeydownMobile: () => {
			document.removeEventListener("keydown", C);
		},
		setListenerForKeydownDesktop: () => {
			document.addEventListener("keydown", O);
		},
		setListenerForKeydownMobile: () => {
			(y.value || g.value) && document.addEventListener("keydown", C);
		}
	};
}
export { l as default };
