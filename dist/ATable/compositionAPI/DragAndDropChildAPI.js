import { computed as e, inject as t, ref as n, toRef as r } from "vue";
//#region src/ATable/compositionAPI/DragAndDropChildAPI.js
var i = "a_table__drag_element";
function a(a, { emit: o }, { classOverString: s = "", inDropdown: c = !1 }) {
	let l = r(a, "column"), u = r(a, "columnIndex"), d = r(a, "columnIndexDraggable"), f = t("isLoadingOptions"), p = t("isColumnsDnd"), m = n(null), h = e(() => d.value > u.value ? s : `${s}_right`), g = (e) => e.target?.classList ? e.target : m.value, _ = (e) => {
		let t = g(e);
		if (t?.classList?.add(i), c) {
			let e = t?.offsetHeight || 30;
			t?.parentElement?.style.setProperty("--a_table_draggable_li_height", `${e}px`);
		}
		e.dataTransfer && (e.dataTransfer.effectAllowed = "move"), o("dragstartParent", { columnIndex: u.value });
	}, v = (e) => {
		let t = g(e);
		t?.classList?.remove(h.value), t?.classList?.remove(i), o("dragendParent");
	}, y = () => {
		m.value && m.value.classList && m.value.classList.add(h.value), o("dragenterParent", { columnIndex: u.value });
	}, b = (e) => (e.preventDefault && e.preventDefault(), !1), x = () => {
		m.value && m.value.classList && m.value.classList.remove(h.value), o("dragleaveParent", { columnIndex: u.value });
	}, S = e(() => !!l.value.locked);
	return {
		attributesForRoot: e(() => {
			let e = { ref: "root" };
			return !S.value && p.value && (e.draggable = !f.value, e.onDragstart = _, e.onDragend = v, e.onDragenter = y, e.onDragover = b, e.onDragleave = x), e;
		}),
		isLocked: S,
		root: m
	};
}
//#endregion
export { a as default };
