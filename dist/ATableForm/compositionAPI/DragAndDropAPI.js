import { setFocusToElement as e } from "../../utils/utilsDOM.js";
import { computed as t, nextTick as n, ref as r, toRef as i } from "vue";
import { get as a, isFunction as o } from "lodash-es";
//#region src/ATableForm/compositionAPI/DragAndDropAPI.js
function s(s, { emit: c }, { isDndDisabled: l = t(() => !1) } = {}) {
	let u = i(s, "actionsDisabledCallback"), d = i(s, "focusAfterMove"), f = i(s, "id"), p = i(s, "isDragAndDrop"), m = i(s, "rows"), h = r(void 0), g = r(void 0), _ = r(void 0), v = r(void 0), y = (e) => {
		let t = a(u.value, "dnd");
		return o(t) ? !!t({
			row: m.value[e],
			rowIndex: e
		}) : !1;
	}, b = (e) => l.value || y(e), x = (e, t) => {
		let n = Math.min(e, t), r = Math.max(e, t);
		for (let e = n; e <= r; e++) if (b(e)) return !0;
		return !1;
	}, S = () => {
		v.value?.remove(), v.value = void 0;
	}, C = (e) => {
		let t = e.target?.closest?.("tr");
		if (!t) return;
		let n = t.getBoundingClientRect(), r = document.createElement("table"), i = document.createElement("tbody"), a = t.cloneNode(!0);
		r.className = "a_table_form__table", r.style.borderCollapse = "collapse", r.style.borderSpacing = "0", r.style.width = `${n.width}px`, r.style.tableLayout = "fixed", Array.from(t.children).forEach((e, t) => {
			let n = a.children[t];
			if (n) {
				let t = window.getComputedStyle(e);
				n.style.width = `${e.getBoundingClientRect().width}px`, n.style.backgroundColor = t.backgroundColor, n.style.borderTop = t.borderTop, n.style.borderRight = t.borderRight, n.style.borderBottom = t.borderBottom, n.style.borderLeft = t.borderLeft, n.style.color = t.color;
			}
		}), i.appendChild(a), r.appendChild(i);
		let o = document.createElement("div");
		return o.className = "a_table_form a_table_form__drag_preview", o.style.position = "fixed", o.style.top = "-10000px", o.style.left = "-10000px", o.style.pointerEvents = "none", o.style.zIndex = "9999", o.appendChild(r), document.body.appendChild(o), v.value = o, {
			element: o,
			offsetX: Math.min(e.offsetX || 0, n.width / 2),
			offsetY: Math.min(e.offsetY || 0, n.height / 2)
		};
	}, w = ({ focusId: e, fromIndex: t, toIndex: n, trigger: r }) => {
		if (!p.value || l.value || t === n || t < 0 || n < 0 || t >= m.value.length || n >= m.value.length || x(t, n)) return;
		let i = [...m.value], [a] = i.splice(t, 1);
		i.splice(n, 0, a), c("updateRows", {
			focusId: e,
			rows: i,
			trigger: r,
			fromIndex: t,
			toIndex: n
		}), c("moveRow", {
			focusId: e,
			fromIndex: t,
			row: a,
			toIndex: n
		});
	}, T = ({ fromIndex: e, rowIndex: t, position: n = "before" }) => {
		if (!p.value || l.value || e < 0 || t < 0 || e >= m.value.length || t >= m.value.length) return;
		let r = n === "after" ? t + 1 : t;
		e < r && --r, w({
			fromIndex: e,
			toIndex: r,
			trigger: "dnd"
		});
	}, E = ({ focusId: t }) => {
		d.value && n().then(() => {
			e({ selector: `#${t}` });
		});
	};
	return {
		canMoveRowDown: t(() => (e) => e < m.value.length - 1),
		canMoveRowUp: t(() => (e) => e > 0),
		dragOverPosition: _,
		dragOverRowIndex: g,
		draggedRowIndex: h,
		isDndDisabledForRow: b,
		isDndLockedForRow: y,
		onDragleave: (e, t) => {
			if (!p.value || b(t)) return;
			let n = e.relatedTarget;
			e.currentTarget?.contains?.(n) || g.value === t && (g.value = void 0, _.value = void 0);
		},
		moveRowDown: (e) => {
			let t = Math.min(m.value.length - 2, e + 1), n = `${f.value}_${t}_down`;
			w({
				focusId: n,
				fromIndex: e,
				toIndex: e + 1,
				trigger: "moveRowDown"
			}), E({ focusId: n });
		},
		moveRowUp: (e) => {
			let t = Math.max(1, e - 1), n = `${f.value}_${t}_up`;
			w({
				focusId: n,
				fromIndex: e,
				toIndex: e - 1,
				trigger: "moveRowUp"
			}), E({ focusId: n });
		},
		onDragend: () => {
			S(), h.value = void 0, g.value = void 0, _.value = void 0;
		},
		onDragover: (e, t) => {
			if (!p.value || b(t)) return;
			e.preventDefault();
			let n = e.currentTarget?.getBoundingClientRect?.();
			if (n) {
				let t = n.top + n.height / 2;
				_.value = e.clientY < t ? "before" : "after";
			} else _.value = "after";
			g.value = t;
		},
		onDragstart: (e, t) => {
			if (p.value && !b(t)) {
				if (e?.dataTransfer) {
					e.dataTransfer.effectAllowed = "move", e.dataTransfer.setData("text/plain", `${t}`), S();
					let n = C(e);
					n && e.dataTransfer.setDragImage(n.element, n.offsetX, n.offsetY);
				}
				h.value = t;
			}
		},
		onDrop: (e, t) => {
			p.value && !b(t) && (e.preventDefault(), h.value !== void 0 && (T({
				fromIndex: h.value,
				position: _.value || "after",
				rowIndex: t
			}), S(), h.value = void 0, g.value = void 0, _.value = void 0));
		}
	};
}
//#endregion
export { s as default };
