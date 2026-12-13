import { computed as e, ref as t, toRef as n } from "vue";
//#region src/ATable/ATableTr/compositionAPI/ChildrenToggleAPI.js
function r(r, { emit: i }, { hasChildren: a = e(() => !1) }) {
	let o = n(r, "isOneOfParentsClose"), s = n(r, "isTreeCollapsible"), c = n(r, "isTreeOpened"), l = n(r, "virtualTreeOpen"), u = t(!1), d = e(() => l.value !== void 0), f = e(() => d.value ? l.value : u.value), p = e(() => {
		if (a.value) return f.value;
	}), m = e(() => ({
		a_table__row_has_children: a.value,
		a_table__row_hide: o.value,
		a_table__row_level_open: a.value && f.value
	}));
	return {
		ariaExpanded: p,
		initIsChildrenOpen: () => {
			(!s.value || c.value) && (u.value = !0);
		},
		isOneOfParentsCloseForChildren: e(() => !(!o.value && f.value)),
		rowClassChildren: m,
		toggleChildren: () => {
			d.value ? i("toggleVirtualTree") : u.value = !u.value;
		}
	};
}
//#endregion
export { r as default };
