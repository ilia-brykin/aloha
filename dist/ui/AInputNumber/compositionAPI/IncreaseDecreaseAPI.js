import { computed as e, ref as t, toRef as n } from "vue";
import { isNumber as r } from "lodash-es";
//#region src/ui/AInputNumber/compositionAPI/IncreaseDecreaseAPI.js
function i(i, { currentValue: a = t(0), displayValue: o = e(() => ""), ensurePrecision: s = () => {}, setCurrentValue: c = () => {}, minLocal: l = e(() => void 0) }) {
	let u = n(i, "disabled"), d = n(i, "modelValue"), f = n(i, "max"), p = n(i, "readonly"), m = e(() => r(d.value) && d.value <= l.value), h = e(() => r(d.value) && d.value >= f.value);
	return {
		increase: () => {
			p.value || u.value || h.value || c(s({
				value: Number(o.value) || 0,
				currentValue: a.value
			}));
		},
		decrease: () => {
			p.value || u.value || m.value || c(s({
				value: Number(o.value) || 0,
				currentValue: a.value,
				coefficient: -1
			}));
		}
	};
}
//#endregion
export { i as default };
