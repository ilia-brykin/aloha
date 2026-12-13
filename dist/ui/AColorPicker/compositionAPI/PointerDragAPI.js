import { clamp as e } from "../utils/colorUtils.js";
import { onBeforeUnmount as t, ref as n, toRef as r } from "vue";
//#region src/ui/AColorPicker/compositionAPI/PointerDragAPI.js
function i(i, { elementRef: a = n(void 0), onMove: o = () => {}, onStart: s = () => {} }) {
	let c = r(i, "disabled"), l = n(!1), u = (t) => {
		let n = a.value.getBoundingClientRect();
		return {
			x: n.width ? e((t.clientX - n.left) / n.width, 0, 1) : 0,
			y: n.height ? e((t.clientY - n.top) / n.height, 0, 1) : 0
		};
	}, d = (e) => {
		l.value && (e.preventDefault(), o(u(e)));
	}, f = () => {
		window.removeEventListener("pointermove", d), window.removeEventListener("pointerup", p), window.removeEventListener("pointercancel", p);
	};
	function p() {
		l.value = !1, f();
	}
	return t(f), {
		isDragging: l,
		onPointerDown: (e) => {
			c.value || e.button > 0 || !a.value || (e.preventDefault(), l.value = !0, s(), o(u(e)), window.addEventListener("pointermove", d), window.addEventListener("pointerup", p), window.addEventListener("pointercancel", p));
		}
	};
}
//#endregion
export { i as default };
