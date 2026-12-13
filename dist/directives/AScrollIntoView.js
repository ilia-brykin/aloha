import { isNil as e, isPlainObject as t } from "lodash-es";
//#region src/directives/AScrollIntoView.js
var n = /* @__PURE__ */ new WeakMap(), r = /* @__PURE__ */ new WeakMap();
function i(n, r = {}) {
	let i = t(n) ? n : { enabled: e(n) ? !0 : !!n };
	return {
		behavior: i.behavior ?? (r.smooth ? "smooth" : "auto"),
		block: i.block ?? "nearest",
		delay: i.delay ?? 0,
		enabled: i.enabled ?? !0,
		inline: i.inline ?? "nearest",
		offset: i.offset ?? 0
	};
}
function a() {
	return typeof window < "u" && typeof window.matchMedia == "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function o(e, t) {
	if (typeof e.scrollIntoView != "function") return;
	let n = e.style.scrollMarginBlockStart;
	t.offset && (e.style.scrollMarginBlockStart = `${t.offset}px`), e.scrollIntoView({
		behavior: a() ? "auto" : t.behavior,
		block: t.block,
		inline: t.inline
	}), t.offset && (e.style.scrollMarginBlockStart = n);
}
function s(e, t) {
	clearTimeout(r.get(e)), t.delay > 0 ? r.set(e, setTimeout(() => o(e, t), t.delay)) : o(e, t);
}
var c = {
	mounted(e, t) {
		let r = i(t.value, t.modifiers);
		n.set(e, r.enabled), r.enabled && s(e, r);
	},
	updated(e, t) {
		let r = i(t.value, t.modifiers), a = n.get(e);
		n.set(e, r.enabled), r.enabled && !a && s(e, r);
	},
	beforeUnmount(e) {
		clearTimeout(r.get(e)), r.delete(e), n.delete(e);
	}
};
//#endregion
export { c as default };
