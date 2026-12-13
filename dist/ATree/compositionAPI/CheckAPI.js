import { computed as e, toRef as t } from "vue";
import { isArray as n } from "lodash-es";
//#region src/ATree/compositionAPI/CheckAPI.js
function r(r, { emit: i, getAncestors: a, getDescendants: o, getNode: s, nodesByKey: c }) {
	let l = t(r, "isCheckStrictly"), u = t(r, "modelValue"), d = e(() => new Set(n(u.value) ? u.value : [])), f = (e) => (e.children || []).some((e) => d.value.has(e.key) || f(e)), p = (e) => d.value.has(e.key) ? "true" : !l.value && f(e) ? "mixed" : "false", m = (e) => {
		i("update:modelValue", [...e]);
	};
	return {
		checkNode: ({ node: e, checked: t, $event: n }) => {
			if (!e || e.disabled) return;
			let r = new Set(d.value), s = t ?? d.value.has(e.key) === !1, c = [e];
			l.value || c.push(...o(e).filter((e) => !e.disabled)), c.forEach((e) => {
				s ? r.add(e.key) : r.delete(e.key);
			}), l.value || a(e).forEach((e) => {
				e.children.every((e) => e.disabled || r.has(e.key)) && !e.disabled ? r.add(e.key) : r.delete(e.key);
			}), m(r), i("check", {
				item: e.item,
				key: e.key,
				checked: s,
				checkedKeys: [...r],
				$event: n
			});
		},
		getCheckedItems: ({ isLeafOnly: e = !1 } = {}) => {
			let t = [];
			return c.value.forEach((n) => {
				d.value.has(n.key) && (!e || n.isLeaf) && t.push(n.item);
			}), t;
		},
		getCheckedState: p,
		getHalfCheckedKeys: () => {
			let e = [];
			return c.value.forEach((t) => {
				p(t) === "mixed" && e.push(t.key);
			}), e;
		},
		isNodeChecked: (e) => d.value.has(e) && !!s(e),
		setCheckedKeys: m
	};
}
//#endregion
export { r as default };
