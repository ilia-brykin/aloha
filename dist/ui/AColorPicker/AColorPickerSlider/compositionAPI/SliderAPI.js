import e from "../../compositionAPI/PointerDragAPI.js";
import { getValueForKey as t } from "../../compositionAPI/KeyboardStepAPI.js";
import { computed as n, ref as r, toRef as i } from "vue";
//#region src/ui/AColorPicker/AColorPickerSlider/compositionAPI/SliderAPI.js
function a(a, { emit: o }) {
	let s = i(a, "largeStep"), c = i(a, "max"), l = i(a, "min"), u = i(a, "modelValue"), d = i(a, "step"), f = r(void 0), p = r(void 0), m = n(() => {
		let e = c.value - l.value;
		return e ? (u.value - l.value) / e * 100 : 0;
	}), h = n(() => ({ left: `${m.value}%` })), g = (e) => {
		o("update:modelValue", Math.round(e / d.value) * d.value);
	}, { onPointerDown: _ } = e(a, {
		elementRef: p,
		onStart: () => {
			f.value?.focus();
		},
		onMove: ({ x: e }) => g(l.value + e * (c.value - l.value))
	});
	return {
		onKeydown: (e) => {
			let n = t({
				key: e.key,
				shiftKey: e.shiftKey,
				value: u.value,
				min: l.value,
				max: c.value,
				step: d.value,
				largeStep: s.value
			});
			n !== void 0 && (e.preventDefault(), g(n));
		},
		onPointerDown: _,
		thumbRef: f,
		thumbStyle: h,
		trackRef: p
	};
}
//#endregion
export { a as default };
