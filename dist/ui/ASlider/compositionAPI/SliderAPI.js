import e from "../../../const/AKeyId.js";
import { computed as t, nextTick as n, ref as r, toRef as i, watch as a } from "vue";
import { findIndex as o, isArray as s, isNil as c } from "lodash-es";
//#region src/ui/ASlider/compositionAPI/SliderAPI.js
function l(l, { changeModel: u = () => {}, dataLocal: d = t(() => []), maxValueDataLocal: f = t(() => 0), minValueDataLocal: p = t(() => 0) }) {
	let m = i(l, "disabled"), h = i(l, "height"), g = i(l, "modelValue"), _ = i(l, "range"), v = i(l, "rangeAllowCross"), y = i(l, "vertical"), b = r(!1), x = r(null), S = r(null), C = r(null), w = r(1), T = t(() => d.value.length - 1), E = t(() => T.value / 100), D = ({ value: t }) => {
		if (!d.value.length) return 0;
		let n = o(d.value, (n) => n[e] === t);
		return n === -1 ? 0 : n / T.value * 100;
	}, O = t(() => _.value ? s(g.value) ? g.value : [] : g.value), k = t(() => _.value ? O.value[0] : O.value), A = t(() => _.value ? O.value[1] : 0), j = t(() => _.value ? Math.min(k.value, A.value) : p.value), M = t(() => _.value ? Math.max(k.value, A.value) : k.value), N = () => {
		C.value && (w.value = C.value[`client${y.value ? "Height" : "Width"}`]);
	}, P = ({ index: t, isFirstButton: n = !0 }) => {
		if (c(t) || t === -1) return;
		t < 0 ? t = 0 : t > T.value && (t = T.value);
		let r = d.value?.[t][e];
		if (_.value) {
			let e = [...O.value];
			n ? e[0] = r : e[1] = r, _.value && !v.value && (n && r > e[1] ? e[0] = e[1] : !n && r < e[0] && (e[1] = e[0])), u({ model: e });
		} else u({ model: r });
	}, F = ({ percent: e, isFirstButton: t = !0 }) => {
		if (e === null || isNaN(e)) return;
		e < 0 ? e = 0 : e > 100 && (e = 100);
		let n = (e * E.value).toFixed();
		P({
			index: n,
			isFirstButton: t
		});
	};
	return a(() => [y.value, h.value], () => {
		n(N);
	}), {
		dragging: b,
		firstButtonRef: x,
		firstValue: k,
		getPosition: D,
		initSlider: () => {
			N(), _.value && (!s(O.value) || O.value.length !== 2) && u({ model: [p.value, f.value] });
		},
		maxValue: M,
		minValue: j,
		modelValueLocal: O,
		onButtonKeyDown: (t, n = !0) => {
			if (m.value) return;
			let r = !0, i, a = n ? k.value : A.value, s = o(d.value, (t) => t[e] === a);
			switch (t.key) {
				case "ArrowLeft":
				case "ArrowDown":
					i = s - 1;
					break;
				case "ArrowRight":
				case "ArrowUp":
					i = s + 1;
					break;
				case "Home":
					i = 0;
					break;
				case "End":
					i = T.value;
					break;
				case "PageDown":
					i = s - 4;
					break;
				case "PageUp":
					i = s + 4;
					break;
				default: r = !1;
			}
			r && (t.preventDefault(), i !== s && P({
				index: i,
				isFirstButton: n
			}));
		},
		onMarkerClick: (e) => {
			if (m.value || b.value) return;
			let t = e;
			if (_.value) {
				let e = D({ value: k.value }), n = D({ value: A.value });
				Math.abs(t - e) <= Math.abs(t - n) ? F({
					percent: t,
					isFirstButton: !0
				}) : F({
					percent: t,
					isFirstButton: !1
				});
			} else F({
				percent: t,
				isFirstButton: !0
			});
		},
		onSliderClick: (e) => {
			if (m.value || b.value) return;
			N();
			let t;
			if (y.value) t = (C.value.getBoundingClientRect().bottom - e.clientY) / w.value * 100;
			else {
				let n = C.value.getBoundingClientRect().left;
				t = (e.clientX - n) / w.value * 100;
			}
			if (_.value) {
				let e = D({ value: k.value }), n = D({ value: A.value });
				Math.abs(t - e) <= Math.abs(t - n) ? F({
					percent: t,
					isFirstButton: !0
				}) : F({
					percent: t,
					isFirstButton: !1
				});
			} else F({
				percent: t,
				isFirstButton: !0
			});
		},
		resetSize: N,
		secondButtonRef: S,
		secondValue: A,
		setPosition: F,
		sliderRef: C,
		sliderSize: w
	};
}
//#endregion
export { l as default };
