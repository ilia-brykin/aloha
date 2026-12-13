import { computed as e, onBeforeUnmount as t, onUpdated as n, ref as r, toRef as i, watch as a } from "vue";
//#region src/ATooltip/compositionAPI/DescribedbyAPI.js
var o = "a[href], button, input, select, textarea, [tabindex]:not([tabindex=\"-1\"]), [contenteditable=\"true\"]";
function s(s, { componentRef: c = r(void 0), descriptionId: l = r(""), focusedElement: u = r(void 0), isTitleVisible: d = r(!1), titleId: f = r("") }) {
	let p = i(s, "isHide"), m = i(s, "renderDescription"), h = i(s, "withoutAriaDescribedby"), g = e(() => m.value === "always" && !h.value && !p.value), _ = e(() => g.value ? l.value : f.value), v = e(() => h.value || p.value ? !1 : g.value || d.value), y, b, x = () => c.value?.$el || c.value, S = () => {
		let e = x();
		if (e?.matches) return u.value && e.contains(u.value) ? u.value : e.matches(o) ? e : e.querySelector(o) || e;
	}, C = (e) => (e.getAttribute("aria-describedby") || "").split(/\s+/).filter(Boolean), w = (e, t) => {
		let n = C(e);
		n.indexOf(t) === -1 && e.setAttribute("aria-describedby", [...n, t].join(" "));
	}, T = (e, t) => {
		let n = C(e).filter((e) => e !== t);
		n.length ? e.setAttribute("aria-describedby", n.join(" ")) : e.removeAttribute("aria-describedby");
	}, E = () => {
		let e = v.value ? S() : void 0, t = _.value;
		y && (y !== e || b !== t) && (T(y, b), y = void 0), e && (w(e, t), y = e, b = t);
	};
	return a([
		v,
		_,
		u,
		c
	], E, { flush: "post" }), n(E), t(() => {
		y && T(y, b);
	}), { isDescriptionRendered: g };
}
//#endregion
export { s as default };
