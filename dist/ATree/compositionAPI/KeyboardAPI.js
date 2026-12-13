import { toRef as e } from "vue";
import { toLower as t } from "lodash-es";
//#region src/ATree/compositionAPI/KeyboardAPI.js
function n(n, { checkNode: r, focusNode: i, isNodeExpanded: a, openNode: o, closeNode: s, rootNodes: c, selectNode: l, visibleNodes: u }) {
	let d = e(n, "isCheckbox"), f = ({ node: e, offset: t }) => {
		let n = u.value, r = n[n.findIndex((t) => t.key === e.key) + t];
		r && i({ key: r.key });
	}, p = ({ node: e, char: n }) => {
		let r = u.value, a = r.findIndex((t) => t.key === e.key), o = [...r.slice(a + 1), ...r.slice(0, a + 1)].find((e) => t(String(e.label)).startsWith(n));
		o && i({ key: o.key });
	};
	return { onKeydown: async ({ $event: e, node: n }) => {
		if (e.target !== e.currentTarget) return;
		let m = e.key, h = !0;
		switch (m) {
			case "ArrowDown":
				f({
					node: n,
					offset: 1
				});
				break;
			case "ArrowUp":
				f({
					node: n,
					offset: -1
				});
				break;
			case "ArrowRight":
				if (n.isLeaf) break;
				a(n) ? n.children?.length && i({ key: n.children[0].key }) : await o({
					node: n,
					$event: e
				});
				break;
			case "ArrowLeft":
				!n.isLeaf && a(n) ? s({
					node: n,
					$event: e
				}) : n.parent && i({ key: n.parent.key });
				break;
			case "Home":
				u.value.length && i({ key: u.value[0].key });
				break;
			case "End":
				u.value.length && i({ key: u.value[u.value.length - 1].key });
				break;
			case "Enter":
				l({
					node: n,
					$event: e
				});
				break;
			case " ":
				d.value ? r({
					node: n,
					$event: e
				}) : l({
					node: n,
					$event: e
				});
				break;
			case "*": {
				let t = n.parent ? n.parent.children : c.value;
				await Promise.all(t.filter((e) => !e.isLeaf).map((t) => o({
					node: t,
					$event: e
				})));
				break;
			}
			default: m.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey && /\S/.test(m) ? p({
				node: n,
				char: t(m)
			}) : h = !1;
		}
		h && (e.preventDefault(), e.stopPropagation());
	} };
}
//#endregion
export { n as default };
