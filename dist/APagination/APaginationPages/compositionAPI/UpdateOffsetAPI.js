import { computed as e, ref as t, toRef as n, watch as r } from "vue";
//#region src/APagination/APaginationPages/compositionAPI/UpdateOffsetAPI.js
function i(i, { emit: a }, { currentItem: o = e(() => 1), maxItems: s = e(() => 1) }) {
	let c = n(i, "disabled"), l = n(i, "limit"), u = t(void 0), d = !1, f = (e) => {
		if (c.value || e === o.value || e < 1 || e > s.value) return;
		d = !0;
		let t = (e - 1) * l.value;
		a("update:offset", t), a("update:page", e), a("change", {
			limit: l.value,
			offset: t,
			page: e
		});
	};
	return r(o, () => {
		if (!d) return;
		d = !1;
		let e = u.value?.$el || u.value, t = document.activeElement, n = !t || t === document.body || t.disabled && e?.contains(t);
		e && n && (e.querySelector("[aria-current='page']") || e.querySelector("button:not([disabled])"))?.focus();
	}, { flush: "post" }), {
		goToPage: f,
		navRef: u,
		updateOffset: (e) => f(e),
		updateOffsetFirst: () => f(1),
		updateOffsetLast: () => f(s.value),
		updateOffsetNext: () => f(o.value + 1),
		updateOffsetPrevious: () => f(o.value - 1)
	};
}
//#endregion
export { i as default };
