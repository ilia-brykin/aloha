import { isFunction as e } from "lodash-es";
//#region src/directives/AResize.js
var t = /* @__PURE__ */ new WeakMap();
function n(t) {
	return {
		box: t?.box ?? "content-box",
		handler: e(t) ? t : t?.handler,
		immediate: t?.immediate ?? !0
	};
}
function r(e, t) {
	let n = t === "border-box" ? e.borderBoxSize : t === "device-pixel-content-box" ? e.devicePixelContentBoxSize : e.contentBoxSize, r = Array.isArray(n) ? n[0] : n;
	return r ? {
		width: r.inlineSize,
		height: r.blockSize
	} : {
		width: e.contentRect.width,
		height: e.contentRect.height
	};
}
function i(i, a) {
	if (typeof ResizeObserver > "u") return;
	let o = n(a), s = {
		options: o,
		skipFirst: !o.immediate,
		observer: void 0
	};
	s.observer = new ResizeObserver((t) => {
		let n = t[t.length - 1];
		n && (s.skipFirst ? s.skipFirst = !1 : e(s.options.handler) && s.options.handler({
			...r(n, s.options.box),
			entry: n,
			el: i
		}));
	}), s.observer.observe(i, { box: o.box }), t.set(i, s);
}
function a(e) {
	t.get(e)?.observer.disconnect(), t.delete(e);
}
var o = {
	mounted(e, t) {
		i(e, t.value);
	},
	updated(e, r) {
		let o = t.get(e);
		if (!o) return;
		let s = n(r.value);
		s.box === o.options.box ? o.options = s : (a(e), i(e, r.value));
	},
	beforeUnmount(e) {
		a(e);
	}
};
//#endregion
export { o as default };
