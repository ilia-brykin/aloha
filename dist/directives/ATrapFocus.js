import { isNil as e, isPlainObject as t, isString as n } from "lodash-es";
//#region src/directives/ATrapFocus.js
var r = [
	"a[href]",
	"area[href]",
	"button:not([disabled])",
	"input:not([disabled]):not([type=\"hidden\"])",
	"select:not([disabled])",
	"textarea:not([disabled])",
	"summary",
	"audio[controls]",
	"video[controls]",
	"[contenteditable]:not([contenteditable=\"false\"])",
	"[tabindex]"
].join(","), i = /* @__PURE__ */ new WeakMap();
function a(r) {
	let i = t(r) ? r : n(r) ? { initialFocus: r } : { enabled: e(r) ? !0 : !!r };
	return {
		delay: i.delay ?? 0,
		enabled: i.enabled ?? !0,
		initialFocus: i.initialFocus,
		restoreFocus: i.restoreFocus ?? !0
	};
}
function o(e, t) {
	let n = e;
	for (; n && n !== t.parentElement;) {
		if (n.hidden) return !0;
		let t = window.getComputedStyle(n);
		if (t.display === "none" || n === e && t.visibility === "hidden") return !0;
		n = n.parentElement;
	}
	return !1;
}
function s(e) {
	return Array.from(e.querySelectorAll(r)).filter((t) => t.tabIndex >= 0 && !o(t, e));
}
function c(e) {
	e && typeof e.focus == "function" && e.focus({ preventScroll: !0 });
}
function l(e) {
	e.hasAttribute("tabindex") || (e.setAttribute("tabindex", "-1"), i.get(e).hasOwnTabindex = !0), c(e);
}
function u(e, t) {
	if (e.key !== "Tab" || e.defaultPrevented) return;
	let n = s(t);
	if (!n.length) {
		e.preventDefault(), l(t);
		return;
	}
	let r = n[0], i = n[n.length - 1], a = document.activeElement;
	e.shiftKey ? (a === r || a === t || !t.contains(a)) && (e.preventDefault(), c(i)) : (a === i || !t.contains(a)) && (e.preventDefault(), c(r));
}
function d(e, t) {
	if (t.initialFocus === !1) return;
	let n = t.initialFocus ? e.querySelector(t.initialFocus) : s(e)[0];
	n ? c(n) : l(e);
}
function f(e, t) {
	let n = {
		handler: (t) => u(t, e),
		hasOwnTabindex: !1,
		options: t,
		previous: document.activeElement,
		timer: void 0
	};
	i.set(e, n), e.addEventListener("keydown", n.handler), t.delay > 0 ? n.timer = setTimeout(() => d(e, t), t.delay) : d(e, t);
}
function p(e) {
	let t = i.get(e);
	t && (clearTimeout(t.timer), e.removeEventListener("keydown", t.handler), t.hasOwnTabindex && e.removeAttribute("tabindex"), i.delete(e), t.options.restoreFocus && t.previous && t.previous.isConnected && c(t.previous));
}
var m = {
	mounted(e, t) {
		let n = a(t.value);
		n.enabled && f(e, n);
	},
	updated(e, t) {
		let n = a(t.value), r = i.get(e);
		n.enabled && !r ? f(e, n) : !n.enabled && r ? p(e) : r && (r.options = n);
	},
	beforeUnmount(e) {
		p(e);
	}
};
//#endregion
export { m as default, s as getFocusableElements };
