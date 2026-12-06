import { getTranslatedAttributes as e } from "../../../ATranslation/compositionAPI/UtilsAPI.js";
import { computed as t, toRef as n } from "vue";
//#region src/ui/ASlider/compositionAPI/AriaAttributesAPI.js
function r(r, { firstValue: i = t(() => 0), formatValueLocal: a = () => {}, htmlIdLocal: o = t(() => ""), maxValueDataLocal: s = t(() => 0), minValueDataLocal: c = t(() => 0), secondValue: l = t(() => 0) }) {
	let u = n(r, "label"), d = n(r, "labelScreenReader"), f = n(r, "range"), p = n(r, "rangeFirstButtonAriaLabel"), m = n(r, "rangeSecondButtonAriaLabel"), h = n(r, "rangeAriaLabel"), g = n(r, "vertical"), _ = t(() => c.value), v = t(() => f.value ? l.value : s.value), y = t(() => f.value && p.value ? e({
		attr: "aria-label",
		placeholder: p.value,
		extra: {
			min: a({ value: c.value }),
			max: a({ value: s.value })
		}
	}) : {}), b = t(() => i.value), x = t(() => s.value), S = t(() => f.value && m.value ? e({
		attr: "aria-label",
		placeholder: m.value,
		extra: {
			min: a({ value: c.value }),
			max: a({ value: s.value })
		}
	}) : {}), C = t(() => g.value ? "vertical" : "horizontal"), w = t(() => {
		if (u.value || d.value) return `${o.value}_label`;
	}), T = t(() => f.value ? "group" : void 0);
	return {
		buttonAriaLabelledby: w,
		buttonAriaOrientation: C,
		firstButtonAriaLabelObj: y,
		firstButtonAriaValueMax: v,
		firstButtonAriaValueMin: _,
		secondButtonAriaLabelObj: S,
		secondButtonAriaValueMax: x,
		secondButtonAriaValueMin: b,
		sliderAriaLabelObj: t(() => f.value && h.value ? e({
			attr: "aria-label",
			placeholder: h.value,
			extra: {
				min: a({ value: c.value }),
				max: a({ value: s.value })
			}
		}) : {}),
		sliderRole: T
	};
}
//#endregion
export { r as default };
