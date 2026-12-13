import { computed as e, toRef as t } from "vue";
//#region src/ATableForm/compositionAPI/ColumnsAPI.js
function n(n, { isAddRowActive: r = e(() => !1) } = {}) {
	let i = t(n, "columns"), a = t(n, "isDeletable"), o = t(n, "isDeletableConfirm"), s = t(n, "isDragAndDrop"), c = t(n, "isEditable"), l = t(n, "rowView"), u = e(() => !!(c.value || a.value || o.value || r.value)), d = e(() => i.value.filter((e) => e.isRender !== !1));
	return {
		allColumnsLength: e(() => {
			let e = l.value === "list" ? 1 : d.value.length;
			return s.value && (e += 1), u.value && (e += 1), e;
		}),
		columnsVisible: d,
		hasActionsColumn: u
	};
}
//#endregion
export { n as default };
