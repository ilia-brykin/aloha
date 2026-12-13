import { computed as e, toRef as t } from "vue";
//#region src/ui/AInputCurrency/compositionAPI/IncreaseDecreaseAPI.js
function n(n, { adjustFloatPartAndDivider: r = () => {}, ensurePrecision: i = () => {}, setCurrentValue: a = () => {}, modelNumber: o = e(() => void 0) }) {
	let s = t(n, "decimalDivider"), c = t(n, "disabled"), l = t(n, "modelValue"), u = t(n, "max"), d = t(n, "min"), f = t(n, "step"), p = e(() => o.value <= d.value), m = e(() => o.value >= u.value), h = () => {
		a({ value: r(u.value) });
	}, g = () => {
		a({ value: r(d.value) });
	};
	return {
		increase: () => {
			if (c.value || m.value) return;
			let e = o.value, t = i({
				value: e,
				currentValue: l.value
			}).replace(".", s.value);
			e + f.value > u.value ? h() : a({ value: r(t) });
		},
		decrease: () => {
			if (c.value || p.value) return;
			let e = o.value, t = i({
				value: e,
				currentValue: l.value,
				coefficient: -1
			}).replace(".", s.value);
			e - f.value < d.value ? g() : a({ value: r(t) });
		}
	};
}
//#endregion
export { n as default };
