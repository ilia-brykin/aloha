import { computed as e, onBeforeUnmount as t, ref as n, toRef as r, watch as i } from "vue";
//#region src/APagination/APaginationPages/compositionAPI/LoadMoreAPI.js
function a(a, { emit: o }, { offsetLocal: s = e(() => 0) }) {
	let c = r(a, "disabled"), l = r(a, "limit"), u = r(a, "mode"), d = r(a, "totalCount"), f = l.value, p = n(void 0), m = n(void 0), h = !1, g, _ = e(() => Math.min(s.value + l.value, d.value)), v = e(() => d.value ? s.value + 1 : 0), y = e(() => _.value >= d.value), b = () => {
		c.value || y.value || (h = !0, o("update:limit", l.value + f, { loadMore: !0 }));
	}, x = () => m.value?.$el || m.value, S = () => {
		g?.disconnect(), g = void 0;
	}, C = () => {
		S();
		let e = x();
		u.value === "infinite" && e && typeof IntersectionObserver < "u" && (g = new IntersectionObserver((e) => {
			!h && e.some((e) => e.isIntersecting) && b();
		}, { rootMargin: "200px" }), g.observe(e));
	};
	return i([m, u], C, { flush: "post" }), i(_, () => {
		if (!h) return;
		h = !1;
		let e = document.activeElement;
		y.value && (!e || e === document.body) && p.value?.focus(), C();
	}, { flush: "post" }), t(S), {
		countShown: _,
		countShownStart: v,
		isAllShown: y,
		loadMore: b,
		loadMoreButtonRef: m,
		loadMoreStatusRef: p
	};
}
//#endregion
export { a as default };
