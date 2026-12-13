import { isBrowser as e } from "../utils/isBrowser.js";
import { getPropDefault as t } from "../plugins/AComponentsPlugin.js";
import { computed as n, nextTick as r, onBeforeUnmount as i, ref as a, unref as o, watch as s } from "vue";
//#region src/compositionAPI/VirtualListAPI.js
function c({ componentName: e, isVirtual: n = !1, virtualMinItems: r = 100, virtualOverscan: i = 5 }) {
	let a = (n, r, i) => ({
		type: n,
		required: !1,
		default: () => t({
			componentName: e,
			propName: r,
			defaultValue: i
		})
	});
	return {
		isVirtual: a(Boolean, "isVirtual", n),
		virtualItemSize: a(Number, "virtualItemSize", void 0),
		virtualMinItems: a(Number, "virtualMinItems", r),
		virtualOverscan: a(Number, "virtualOverscan", i)
	};
}
var l = 8e6;
function u({ count: t = a(0), enabled: c = a(!0), itemSize: u = a(28), listRef: d = a(void 0), overscan: f = a(5), pinnedIndexes: p = a([]), scrollRef: m = a(void 0) }) {
	let h = a(0), g = a(0), _ = a(0), v, y, b, x = n(() => Math.max(1, o(u) || 1)), S = n(() => Math.max(0, o(t) || 0)), C = n(() => S.value * x.value), w = n(() => Math.min(C.value, l)), T = n(() => g.value || x.value * 10), E = n(() => Math.max(0, w.value - T.value)), D = n(() => Math.max(0, C.value - T.value)), O = n(() => E.value > 0 ? D.value / E.value : 1), k = n(() => Math.min(Math.max(0, h.value - _.value), E.value)), A = n(() => k.value * O.value), j = n(() => {
		if (!o(c) || S.value === 0) return {
			start: 0,
			end: -1
		};
		let e = Math.floor(A.value / x.value), t = Math.ceil((A.value + T.value) / x.value), n = Math.max(0, o(f));
		return {
			start: Math.min(S.value - 1, Math.max(0, e - n)),
			end: Math.min(S.value - 1, Math.max(0, t + n))
		};
	}), M = n(() => k.value - A.value + j.value.start * x.value), N = n(() => o(c) ? o(p).filter((e) => e >= 0 && e < S.value && (e < j.value.start || e > j.value.end)).map((e) => ({
		index: e,
		top: M.value + (e - j.value.start) * x.value
	})) : []), P = (e) => !!e && e === e.window, F = (e) => P(e) ? e.scrollY : e.scrollTop, I = (e) => P(e) ? e.innerHeight : e.clientHeight, L = (e) => P(e) ? 0 : e.getBoundingClientRect().top, R = () => {
		v = void 0;
		let e = o(m);
		if (!e) return;
		h.value = F(e), g.value = I(e);
		let t = o(d);
		t && (_.value = t.getBoundingClientRect().top - L(e) + F(e));
	}, z = (e, t) => {
		P(e) ? e.scrollTo(0, t) : e.scrollTop = t;
	}, B = () => {
		v === void 0 && (v = typeof requestAnimationFrame == "function" ? requestAnimationFrame(R) : setTimeout(R, 16));
	}, V = () => {
		b?.removeEventListener("scroll", B), P(b) && b.removeEventListener("resize", B), y?.disconnect(), y = void 0, b = void 0, v !== void 0 && (typeof cancelAnimationFrame == "function" ? cancelAnimationFrame(v) : clearTimeout(v), v = void 0);
	}, H = (t) => {
		V(), e() && t && (b = t, t.addEventListener("scroll", B, { passive: !0 }), P(t) ? t.addEventListener("resize", B, { passive: !0 }) : typeof ResizeObserver < "u" && (y = new ResizeObserver(B), y.observe(t)), R());
	};
	return s(() => o(m), (e) => H(e), {
		flush: "post",
		immediate: !0
	}), i(V), {
		blockTop: M,
		itemSizeLocal: x,
		pageSize: () => Math.max(1, Math.floor(T.value / x.value) - 1),
		pinnedExtra: N,
		range: j,
		refresh: () => {
			R(), r().then(R);
		},
		scrollToIndex: (e, { align: t = "auto" } = {}) => {
			let n = o(m);
			if (!n || S.value === 0) return;
			R();
			let r = Math.min(S.value - 1, Math.max(0, e)), i = x.value, a = r * i, s = a - A.value, c = t;
			if (t === "auto") {
				if (s < 0) c = "start";
				else if (s > T.value - i) c = "end";
				else return;
			}
			let l;
			l = c === "start" ? a : c === "end" ? a + i - T.value : a - (T.value - i) / 2, l = Math.min(Math.max(0, l), D.value);
			let u = l / O.value;
			z(n, u === 0 && r === 0 ? 0 : _.value + u), h.value = F(n);
		},
		totalHeight: w
	};
}
//#endregion
export { u as default, c as getVirtualProps };
