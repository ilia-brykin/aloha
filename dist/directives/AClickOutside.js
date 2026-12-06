import { unref as e } from "vue";
import { castArray as t, isFunction as n, isString as r } from "lodash-es";
//#region src/directives/AClickOutside.js
var i = 600, a = /* @__PURE__ */ new WeakMap();
function o(e) {
	return {
		enabled: e?.enabled ?? !0,
		exclude: t(e?.exclude ?? []),
		handler: n(e) ? e : e?.handler
	};
}
function s(t, i, a) {
	if (r(t)) return !!i?.closest?.(t);
	let o = e(t), s = o?.$el ?? o;
	return !s || !n(s.contains) ? !1 : s === i || s.contains(i) || a.includes(s);
}
function c(e, t) {
	let r = 0;
	return (a) => {
		if (a.type === "touchstart") r = Date.now();
		else if (Date.now() - r < i) return;
		let { enabled: o, exclude: c, handler: l } = t.options;
		if (!o || !n(l)) return;
		let u = a.target, d = n(a.composedPath) ? a.composedPath() : [];
		e === u || e.contains(u) || d.includes(e) || c.some((e) => s(e, u, d)) || l(a, e);
	};
}
function l(e, t) {
	let n = {
		eventNames: "ontouchend" in document ? ["touchstart", "click"] : ["click"],
		listener: void 0,
		options: o(t),
		timer: void 0
	};
	n.listener = c(e, n), n.timer = setTimeout(() => {
		n.timer = void 0, n.eventNames.forEach((e) => document.addEventListener(e, n.listener));
	}, 0), a.set(e, n);
}
function u(e) {
	let t = a.get(e);
	t && (clearTimeout(t.timer), t.eventNames.forEach((e) => document.removeEventListener(e, t.listener)), a.delete(e));
}
var d = {
	mounted(e, t) {
		l(e, t.value);
	},
	updated(e, t) {
		let n = a.get(e);
		n && (n.options = o(t.value));
	},
	beforeUnmount(e) {
		u(e);
	}
};
//#endregion
export { d as default };
