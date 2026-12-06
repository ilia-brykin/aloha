import { ref as e, toRef as t } from "vue";
//#region src/AVerticalScroll/compositionAPI/ScrollAPI.js
function n(n) {
	let r = t(n, "scrollDistance"), i = e(!1), a = e(!1), o = e(void 0), s = e(!1), c = e(void 0), l = e(void 0), u = () => {
		let e = c.value;
		a.value = e.scrollTop > 0, i.value = e.scrollTop < e.scrollHeight - e.clientHeight;
	}, d = () => {
		c?.value && (s.value = c.value.scrollHeight > c.value.clientHeight, s.value && u());
	};
	return {
		canScrollDown: i,
		canScrollUp: a,
		checkScroll: d,
		containerRef: o,
		hasScroll: s,
		onScroll: u,
		scrollContentChildRef: l,
		scrollContentRef: c,
		scrollDown: () => {
			c.value.scrollTop += r.value, d();
		},
		scrollUp: () => {
			c.value.scrollTop -= r.value, d();
		}
	};
}
//#endregion
export { n as default };
