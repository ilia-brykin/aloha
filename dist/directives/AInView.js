import { isFunction as e } from "lodash-es";
//#region src/directives/AInView.js
var t = /* @__PURE__ */ new WeakMap();
function n(t, n = {}) {
	return {
		handler: e(t) ? t : t?.handler,
		once: t?.once ?? !!n.once,
		root: t?.root ?? null,
		rootMargin: t?.rootMargin ?? "0px",
		threshold: t?.threshold ?? 0
	};
}
function r(e) {
	return JSON.stringify([e.threshold, e.rootMargin]);
}
function i(i, o, s) {
	if (typeof IntersectionObserver > "u") return;
	let c = n(o, s), l = {
		key: r(c),
		observer: void 0,
		options: c,
		root: c.root
	};
	l.observer = new IntersectionObserver((t) => {
		let n = t[t.length - 1];
		n && (e(l.options.handler) && l.options.handler({
			isIntersecting: n.isIntersecting,
			ratio: n.intersectionRatio,
			entry: n,
			el: i
		}), l.options.once && n.isIntersecting && a(i));
	}, {
		root: c.root,
		rootMargin: c.rootMargin,
		threshold: c.threshold
	}), l.observer.observe(i), t.set(i, l);
}
function a(e) {
	t.get(e)?.observer.disconnect(), t.delete(e);
}
var o = {
	mounted(e, t) {
		i(e, t.value, t.modifiers);
	},
	updated(e, o) {
		let s = t.get(e);
		if (!s) return;
		let c = n(o.value, o.modifiers);
		r(c) !== s.key || c.root !== s.root ? (a(e), i(e, o.value, o.modifiers)) : s.options = c;
	},
	beforeUnmount(e) {
		a(e);
	}
};
//#endregion
export { o as default };
