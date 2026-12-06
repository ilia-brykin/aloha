import { isBrowser as e } from "../../utils/isBrowser.js";
import { resolveElement as t } from "../../AScrollMenu/utils/utils.js";
import { onBeforeUnmount as n, onMounted as r, ref as i, toRef as a, watch as o } from "vue";
//#region src/ABackToTop/compositionAPI/VisibleAPI.js
function s(s, { emit: c }) {
	let l = a(s, "offset"), u = a(s, "scrollContainer"), d = i(!1), f, p, m = () => !f || f === globalThis.window ? globalThis.scrollY || document.documentElement.scrollTop || 0 : f.scrollTop, h = () => {
		p = void 0;
		let e = m() > l.value;
		e !== d.value && (d.value = e, c("change", e));
	}, g = () => {
		p === void 0 && (p = typeof requestAnimationFrame == "function" ? requestAnimationFrame(h) : setTimeout(h, 16));
	}, _ = () => {
		f?.removeEventListener("scroll", g), p !== void 0 && (typeof cancelAnimationFrame == "function" ? cancelAnimationFrame(p) : clearTimeout(p), p = void 0), f = void 0;
	}, v = () => {
		_(), e() && (f = t(u.value, globalThis.window), f.addEventListener("scroll", g, { passive: !0 }), h());
	};
	return r(v), n(_), o(u, v), o(l, h), {
		getTarget: () => f,
		isVisible: d
	};
}
//#endregion
export { s as default };
