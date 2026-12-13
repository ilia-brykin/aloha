import e from "../../compositionAPI/AMobileAPI.js";
import t from "../../const/AKeysCode.js";
import { focusableSelector as n } from "../../const/AFocusableElements.js";
import { getElementId as r, getElementOpener as i } from "../utils/utils.js";
import { computed as a, ref as o, toRef as s } from "vue";
import { forEach as c } from "lodash-es";
//#region src/AMenu/compositionAPI/KeydownAPI.js
function l(l, { closeMenu: u = () => {}, isMenuOpen: d = a(() => !1), isSubMenuOpen: f = a(() => !1), panelParentsOpen: p = o([]), togglePanel: m = () => {} }) {
	let h = s(l, "menuId"), g = s(l, "onlyMobile"), _ = s(l, "useEscapeForMobile"), v = o(void 0), { isMobileWidth: y } = e(), b = a(() => (!y.value || g.value) && !d.value && f.value), x = (e) => {
		if (!v.value) return;
		let t = v.value.querySelectorAll(n);
		if (t.length === 0) {
			e.preventDefault();
			return;
		}
		let r = t[0], i = t[t.length - 1];
		e.shiftKey ? document.activeElement === r && (i.focus(), e.preventDefault()) : document.activeElement === i && (r.focus(), e.preventDefault());
	}, S = (e) => {
		_.value && (u(), e.preventDefault(), e.stopPropagation());
	}, C = (e) => {
		let n = e || window.$event;
		n.key === "Escape" || n.keyCode === t.escape ? S(e) : (n.key === "Tab" || n.keyCode === t.tab) && x(n);
	}, w = ({ panelIndex: e, panelId: t }) => {
		let n = i({
			menuId: h.value,
			id: t
		});
		n && (e > 0 && m({
			parentIds: p.value.slice(0, e),
			withoutFocus: !0
		}), n.focus());
	}, T = ({ panelIndex: e }) => {
		let t = p.value[e + 1], n = r({
			menuId: h.value,
			id: t,
			suffix: "panel"
		}), i = document.querySelectorAll(`#${n} a.a_menu__link`);
		i.length && i[0].focus();
	}, E = ({ panelId: e }) => {
		let t = i({
			menuId: h.value,
			id: e
		});
		t && (m({
			parentIds: [],
			withoutFocus: !0
		}), t.focus());
	}, D = ({ EVENT: e, PANEL_ELEMENT: t, panelIndex: n, panelId: r }) => {
		let i = t.querySelectorAll("a.a_menu__link");
		e.shiftKey ? document.activeElement === i[0] && (n > 0 ? w({
			panelIndex: n,
			panelId: r
		}) : E({ panelId: r }), e.preventDefault()) : document.activeElement === i[i.length - 1] && (n < p.value.length - 1 ? T({ panelIndex: n }) : n > 0 ? w({
			panelIndex: n,
			panelId: r
		}) : E({ panelId: r }), e.preventDefault());
	}, O = (e) => {
		let n = e || window.$event;
		(n.key === "Tab" || n.keyCode === t.tab) && c(p.value, (e, t) => {
			let i = r({
				menuId: h.value,
				id: e,
				suffix: "panel"
			}), a = document.getElementById(i);
			if (a && a.contains(document.activeElement)) return D({
				EVENT: n,
				PANEL_ELEMENT: a,
				panelIndex: t,
				panelId: e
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
//#endregion
export { l as default };
