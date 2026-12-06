import { isBrowser as e } from "../../utils/isBrowser.js";
import { isReducedMotion as t, resolveElement as n } from "../utils/utils.js";
import { toRef as r } from "vue";
//#region src/AScrollMenu/compositionAPI/ClickAPI.js
function i(i, { emit: a }, { getElementByItemId: o = () => void 0, lock: s = () => {} }) {
	let c = r(i, "isFocusAfterClick"), l = r(i, "isHashUpdate"), u = r(i, "offset"), d = r(i, "scrollBehavior"), f = r(i, "scrollContainer"), p = () => t() ? "auto" : d.value, m = (e, t) => {
		let r = n(f.value, globalThis.window), i = e.getBoundingClientRect();
		if (r === globalThis.window) {
			let e = i.top + (globalThis.scrollY || 0) - u.value;
			globalThis.scrollTo({
				top: Math.max(0, e),
				behavior: t
			});
			return;
		}
		let a = i.top - r.getBoundingClientRect().top + r.scrollTop - u.value;
		r.scrollTo({
			top: Math.max(0, a),
			behavior: t
		});
	}, h = (t) => {
		if (!l.value || !e() || globalThis.location.hash.startsWith("#/")) return;
		let n = `${globalThis.location.pathname}${globalThis.location.search}#${encodeURIComponent(t)}`;
		globalThis.history.replaceState(globalThis.history.state, "", n);
	}, g = (e, { behavior: t = p(), isInstant: n = !1 } = {}) => {
		let r = o(e);
		return r ? (s(e), m(r, n ? "auto" : t), h(e), c.value && (r.hasAttribute("tabindex") || r.setAttribute("tabindex", "-1"), r.focus({ preventScroll: !0 })), !0) : !1;
	};
	return {
		onClick: ({ item: e, event: t }) => {
			a("click", {
				item: e,
				event: t
			}), !t.defaultPrevented && (t.ctrlKey || t.metaKey || t.shiftKey || t.altKey || t.button > 0 || (t.preventDefault(), g(e.id)));
		},
		scrollTo: g
	};
}
//#endregion
export { i as default };
