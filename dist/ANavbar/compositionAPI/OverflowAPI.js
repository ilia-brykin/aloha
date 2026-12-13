import { computed as e, nextTick as t, onBeforeUnmount as n, onMounted as r, ref as i, toRef as a, watch as o } from "vue";
//#region src/ANavbar/compositionAPI/OverflowAPI.js
var s = 48;
function c(c, { isBar: l = e(() => !0), listRef: u = i(void 0) }) {
	let d = a(c, "data"), f = a(c, "overflow"), p = i(Infinity), m = [], h = s, g, _ = e(() => l.value && f.value === "more"), v = () => u.value ? Array.from(u.value.querySelectorAll(":scope > .a_navbar__item_top")) : [], y = () => {
		m = v().map((e) => e.offsetWidth);
	}, b = () => {
		let e = u.value;
		if (!_.value || !e) {
			p.value = Infinity;
			return;
		}
		p.value === Infinity && y();
		let t = e.clientWidth, n = parseFloat(getComputedStyle(e).columnGap) || 0, r = m.reduce((e, t) => e + t + n, -n);
		if (!t || r <= t) {
			p.value = Infinity;
			return;
		}
		let i = h, a = 0;
		for (; a < m.length && i + m[a] + n <= t;) i += m[a] + n, a++;
		p.value = a;
	}, x = () => {
		let e = u.value?.querySelector(":scope > .a_navbar__more");
		e?.offsetWidth && e.offsetWidth !== h && (h = e.offsetWidth, b());
	}, S = async () => {
		p.value = Infinity, await t(), b(), await t(), x();
	};
	return r(() => {
		typeof ResizeObserver < "u" && (g = new ResizeObserver(b)), u.value && g?.observe(u.value), S(), document.fonts?.ready.then(S);
	}), o(u, (e, t) => {
		t && g?.unobserve(t), e && (g?.observe(e), S());
	}), o([d, _], S, { deep: !0 }), n(() => g?.disconnect()), {
		calculate: b,
		isMoreMode: _,
		measure: S,
		visibleCount: p
	};
}
//#endregion
export { c as default };
