import { setFocusToElement as e } from "../../../utils/utilsDOM.js";
import { computed as t, ref as n, toRef as r } from "vue";
//#region src/ui/ASlider/compositionAPI/DragAndDropAPI.js
function i(i, { dragging: a = n(!1), firstValue: o = t(() => 0), getPosition: s = () => {}, htmlIdLocal: c = t(() => ""), resetSize: l = () => {}, secondButtonHtmlId: u = t(() => ""), secondValue: d = t(() => 0), setPosition: f = () => {}, sliderSize: p = n(1) }) {
	let m = r(i, "disabled"), h = r(i, "vertical"), g = n(0), _ = n(0), v = n(!1), y = n(!1), b = n(!1), x = n(!1), S = n(0), C = n(0), w = n(0), T = n(0), E = (e) => {
		if (!a.value) return;
		l();
		let t;
		h.value ? (_.value = e.clientY, t = (T.value - _.value) / p.value * 100) : (g.value = e.clientX, t = (g.value - w.value) / p.value * 100), S.value = C.value + t, f({
			percent: S.value,
			isFirstButton: !0
		});
	}, D = (e) => {
		if (!a.value) return;
		l();
		let t;
		h.value ? (_.value = e.clientY, t = (T.value - _.value) / p.value * 100) : (g.value = e.clientX, t = (g.value - w.value) / p.value * 100), S.value = C.value + t, f({
			percent: S.value,
			isFirstButton: !1
		});
	}, O = () => {
		a.value && (setTimeout(() => {
			a.value = !1, v.value = !1, e({ selector: `#${c.value}` });
		}, 0), M());
	}, k = () => {
		a.value && (setTimeout(() => {
			a.value = !1, y.value = !1, e({ selector: `#${u.value}` });
		}, 0), N());
	}, A = () => {
		document.addEventListener("mousemove", E), document.addEventListener("mouseup", O), document.addEventListener("contextmenu", O);
	}, j = () => {
		document.addEventListener("mousemove", D), document.addEventListener("mouseup", k), document.addEventListener("contextmenu", k);
	};
	function M() {
		document.removeEventListener("mousemove", E), document.removeEventListener("mouseup", O), document.removeEventListener("contextmenu", O);
	}
	function N() {
		document.removeEventListener("mousemove", D), document.removeEventListener("mouseup", k), document.removeEventListener("contextmenu", k);
	}
	return {
		draggingFirst: v,
		draggingSecond: y,
		hoveringFirst: b,
		hoveringSecond: x,
		onButtonMouseDown: (e, t = !0) => {
			m.value || (e.preventDefault(), a.value = !0, t ? v.value = !0 : y.value = !0, h.value ? T.value = e.clientY : w.value = e.clientX, C.value = s(t ? { value: o.value } : { value: d.value }), t ? A() : j());
		},
		onButtonMouseEnter: (e) => {
			e ? b.value = !0 : x.value = !0;
		},
		onButtonMouseLeave: (e) => {
			e ? b.value = !1 : x.value = !1;
		},
		removeEventListenersFirstButton: M,
		removeEventListenersSecondButton: N
	};
}
//#endregion
export { i as default };
