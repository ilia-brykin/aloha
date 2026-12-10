import { isReducedMotion as e, resolveElement as t } from "../utils/utils.js";
import { isBrowser as n } from "../../utils/isBrowser.js";
import { toRef as r } from "vue";
// src/AScrollMenu/compositionAPI/ClickAPI.js
function i(i, { emit: a }, { getElementByItemId: o = () => void 0, lock: s = () => {} }) {
	let c = r(i, "isFocusAfterClick"), l = r(i, "isHashUpdate"), u = r(i, "offset"), d = r(i, "scrollBehavior"), f = r(i, "scrollContainer"), p = () => e() ? "auto" : d.value, m = (e, n) => {
		let r = t(f.value, globalThis.window), i = e.getBoundingClientRect();
		if (r === globalThis.window) {
			let e = i.top + (globalThis.scrollY || 0) - u.value;
			globalThis.scrollTo({
				top: Math.max(0, e),
				behavior: n
			});
			return;
		}
		let a = i.top - r.getBoundingClientRect().top + r.scrollTop - u.value;
		r.scrollTo({
			top: Math.max(0, a),
			behavior: n
		});
	}, h = (e) => {
		if (!l.value || !n() || globalThis.location.hash.startsWith("#/")) return;
		let t = `${globalThis.location.pathname}${globalThis.location.search}#${encodeURIComponent(e)}`;
		globalThis.history.replaceState(globalThis.history.state, "", t);
	}, g = (e, { behavior: t = p(), isInstant: n = !1 } = {}) => {
		let r = o(e);
		return r ? (s(e), m(r, n ? "auto" : t), h(e), c.value && (r.hasAttribute("tabindex") || r.setAttribute("tabindex", "-1"), r.focus({ preventScroll: !0 })), !0) : !1;
	};
	return {
		onClick: ({ item: e, event: t }) => {
			a("click", {
				item: e,
				event: t
			}), t.defaultPrevented || t.ctrlKey || t.metaKey || t.shiftKey || t.altKey || t.button > 0 || (t.preventDefault(), g(e.id));
		},
		scrollTo: g
	};
}
export { i as default };
