import e from "../../compositionAPI/PointerDragAPI.js";
import { getValueForKey as t } from "../../compositionAPI/KeyboardStepAPI.js";
import { computed as n, ref as r, toRef as i } from "vue";
//#region src/ui/AColorPicker/AColorPickerSaturation/compositionAPI/SaturationAPI.js
function a(a, { emit: o }) {
	let s = i(a, "brightness"), c = i(a, "hue"), l = i(a, "saturation"), u = r(void 0), d = r(void 0), f = n(() => ({ "--a_color_picker_hue": `hsl(${c.value}, 100%, 50%)` })), p = n(() => ({
		left: `${l.value}%`,
		top: `${100 - s.value}%`
	})), m = ({ s: e = l.value, v: t = s.value }) => {
		o("change", {
			saturation: Math.round(e),
			brightness: Math.round(t)
		});
	}, { onPointerDown: h } = e(a, {
		elementRef: u,
		onStart: () => {
			d.value?.focus();
		},
		onMove: ({ x: e, y: t }) => m({
			s: e * 100,
			v: (1 - t) * 100
		})
	});
	return {
		areaRef: u,
		areaStyle: f,
		onKeydown: (e) => {
			let n = [
				"ArrowLeft",
				"ArrowRight",
				"Home",
				"End"
			].includes(e.key), r = t({
				key: e.key,
				shiftKey: e.shiftKey,
				value: n ? l.value : s.value,
				min: 0,
				max: 100
			});
			r !== void 0 && (e.preventDefault(), m(n ? { s: r } : { v: r }));
		},
		onPointerDown: h,
		thumbRef: d,
		thumbStyle: p
	};
}
//#endregion
export { a as default };
