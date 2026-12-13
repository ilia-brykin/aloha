import { computed as e, nextTick as t, ref as n, toRef as r } from "vue";
//#region src/ATree/compositionAPI/FocusAPI.js
function i(i, { isNodeExpanded: a, isNodeVisible: o, rootNodes: s, scrollToKey: c = () => !1 }) {
	let l = r(i, "selected"), u = n(void 0), d = /* @__PURE__ */ new Map(), f = ({ key: e, element: t }) => {
		t ? d.set(e, t) : d.delete(e);
	}, p = e(() => {
		let e = [], t = (n) => {
			n.forEach((n) => {
				o(n) && (e.push(n), n.children && a(n) && t(n.children));
			});
		};
		return t(s.value), e;
	});
	return {
		focusNode: async ({ key: e }) => {
			u.value = e;
			let n = c(e);
			await t();
			let r = d.get(e);
			r && r.focus(n ? { preventScroll: !0 } : void 0);
		},
		focusedKey: u,
		onFocusNode: ({ node: e }) => {
			u.value = e.key;
		},
		setElement: f,
		tabbableKey: e(() => {
			let e = p.value.map((e) => e.key);
			return e.includes(u.value) ? u.value : e.includes(l.value) ? l.value : e[0];
		}),
		visibleNodes: p
	};
}
//#endregion
export { i as default };
