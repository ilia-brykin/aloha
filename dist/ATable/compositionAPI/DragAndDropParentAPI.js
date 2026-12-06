import { computed as e, inject as t, ref as n } from "vue";
import { isNil as r } from "lodash-es";
//#region src/ATable/compositionAPI/DragAndDropParentAPI.js
function i({ classOver: i = "", classOverRight: a = "", classOverParent: o = "", inHeader: s = !1 }) {
	let c = n(void 0), l = n(void 0), u = n(void 0), d = t("changeColumnsOrdering"), f = e(() => !r(l.value)), p = ({ columnIndex: e }) => {
		l.value = e;
	}, m = ({ columnIndex: e }) => {
		u.value = e;
	}, h = ({ columnIndex: e }) => {
		u.value === e && (u.value = void 0);
	}, g = (e) => {
		if (!(r(l.value) || r(u.value))) return d({
			columnIndexDraggable: l.value,
			columnIndexOver: u.value,
			inHeader: s
		}), e.stopPropagation(), !1;
	}, _ = () => {
		c.value.querySelectorAll(`.${o}`).forEach((e) => {
			e.classList.remove(i), e.classList.remove(a);
		});
	};
	return {
		columnIndexDraggable: l,
		dragstart: p,
		dragenter: m,
		dragleave: h,
		dragend: () => {
			_(), l.value = void 0;
		},
		drop: g,
		isDragstart: f,
		root: c
	};
}
//#endregion
export { i as default };
