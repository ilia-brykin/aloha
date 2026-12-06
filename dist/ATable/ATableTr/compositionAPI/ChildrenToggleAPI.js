import { computed as e, ref as t, toRef as n } from "vue";
//#region src/ATable/ATableTr/compositionAPI/ChildrenToggleAPI.js
function r(r, { hasChildren: i = e(() => !1) }) {
	let a = n(r, "isOneOfParentsClose"), o = n(r, "isTreeCollapsible"), s = n(r, "isTreeOpened"), c = t(!1), l = e(() => {
		if (i.value) return c.value;
	}), u = e(() => ({
		a_table__row_has_children: i.value,
		a_table__row_hide: a.value,
		a_table__row_level_open: i.value && c.value
	}));
	return {
		ariaExpanded: l,
		initIsChildrenOpen: () => {
			(!o.value || s.value) && (c.value = !0);
		},
		isOneOfParentsCloseForChildren: e(() => !(!a.value && c.value)),
		rowClassChildren: u,
		toggleChildren: () => {
			c.value = !c.value;
		}
	};
}
//#endregion
export { r as default };
