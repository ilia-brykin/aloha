import { computed as e, nextTick as t, ref as n, toRef as r } from "vue";
//#region src/ATree/compositionAPI/FocusAPI.js
function i(i, { isNodeExpanded: a, isNodeVisible: o, rootNodes: s }) {
	let c = r(i, "selected"), l = n(void 0), u = /* @__PURE__ */ new Map(), d = ({ key: e, element: t }) => {
		t ? u.set(e, t) : u.delete(e);
	}, f = e(() => {
		let e = [], t = (n) => {
			n.forEach((n) => {
				o(n) && (e.push(n), n.children && a(n) && t(n.children));
			});
		};
		return t(s.value), e;
	});
	return {
		focusNode: async ({ key: e }) => {
			l.value = e, await t();
			let n = u.get(e);
			n && n.focus();
		},
		focusedKey: l,
		onFocusNode: ({ node: e }) => {
			l.value = e.key;
		},
		setElement: d,
		tabbableKey: e(() => {
			let e = f.value.map((e) => e.key);
			return e.includes(l.value) ? l.value : e.includes(c.value) ? c.value : e[0];
		}),
		visibleNodes: f
	};
}
//#endregion
export { i as default };
