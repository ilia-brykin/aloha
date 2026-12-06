import { isFunction as e, isNil as t, isPlainObject as n, isString as r } from "lodash-es";
//#region src/directives/AFocus.js
var i = [
	"a[href]",
	"button:not([disabled])",
	"input:not([disabled]):not([type=\"hidden\"])",
	"select:not([disabled])",
	"textarea:not([disabled])",
	"[tabindex]:not([tabindex=\"-1\"])"
].join(","), a = /* @__PURE__ */ new WeakMap();
function o(e, i = {}) {
	let a = n(e) ? e : r(e) ? { selector: e } : { enabled: t(e) ? !0 : !!e };
	return {
		delay: a.delay ?? 0,
		enabled: a.enabled ?? !0,
		preventScroll: a.preventScroll ?? !1,
		select: a.select ?? !!i.select,
		selector: a.selector
	};
}
function s(e, t) {
	return t ? e.querySelector(t) : e.matches(i) ? e : e.querySelector(i);
}
function c(t, n) {
	let r = s(t, n.selector);
	r && r.isConnected && (r.focus({ preventScroll: n.preventScroll }), n.select && e(r.select) && r.select());
}
function l(e) {
	clearTimeout(a.get(e)), a.delete(e);
}
function u(e, t) {
	l(e), t.enabled && a.set(e, setTimeout(() => {
		a.delete(e), c(e, t);
	}, t.delay));
}
var d = {
	mounted(e, t) {
		u(e, o(t.value, t.modifiers));
	},
	updated(e, t) {
		let n = o(t.value, t.modifiers), r = o(t.oldValue, t.modifiers);
		n.enabled && !r.enabled ? u(e, n) : n.enabled || l(e);
	},
	beforeUnmount(e) {
		l(e);
	}
};
//#endregion
export { d as default };
