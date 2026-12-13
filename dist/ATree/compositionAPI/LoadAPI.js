import { ref as e, toRef as t } from "vue";
//#region src/ATree/compositionAPI/LoadAPI.js
function n(n, { emit: r, loadedChildren: i }) {
	let a = t(n, "load"), o = e(/* @__PURE__ */ new Set()), s = ({ key: e, isLoading: t }) => {
		let n = new Set(o.value);
		t ? n.add(e) : n.delete(e), o.value = n;
	};
	return {
		loadChildren: async ({ node: e }) => {
			if (!e?.isLazy || e.isLoaded || o.value.has(e.key)) return !0;
			s({
				key: e.key,
				isLoading: !0
			});
			try {
				let t = await a.value({
					item: e.item,
					key: e.key,
					level: e.level
				});
				return i.value = {
					...i.value,
					[e.key]: t || []
				}, !0;
			} catch (t) {
				return r("load-error", {
					item: e.item,
					key: e.key,
					error: t
				}), !1;
			} finally {
				s({
					key: e.key,
					isLoading: !1
				});
			}
		},
		loadingKeys: o
	};
}
//#endregion
export { n as default };
