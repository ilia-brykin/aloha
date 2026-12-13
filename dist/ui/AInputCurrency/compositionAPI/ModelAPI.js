import { computed as e, ref as t, toRef as n } from "vue";
import { isNil as r, times as i } from "lodash-es";
//#region src/ui/AInputCurrency/compositionAPI/ModelAPI.js
function a(a, { adjustFloatPartAndDivider: o = () => {}, changeModel: s = () => {} }) {
	let c = n(a, "currencySymbol"), l = n(a, "currencySymbolPosition"), u = n(a, "decimalDivider"), d = n(a, "decimalPartLength"), f = n(a, "disabled"), p = n(a, "modelType"), m = n(a, "modelUndefined"), h = n(a, "modelValue"), g = n(a, "required"), _ = n(a, "skipRequiredModelInit"), v = n(a, "thousandDivider"), y = t(void 0), b = t(!1), x = t(void 0), S = e(() => r(y.value) || y.value === "" || !c.value ? y.value : l.value === "left" ? `${c.value} ${y.value}` : `${y.value} ${c.value}`), C = () => {
		y.value = o(h.value), x.value = h.value;
	}, w = e(() => Number(`${y.value}`.replaceAll(v.value, "").replace(u.value, "."))), T = e(() => !g.value || _.value ? m.value : d.value ? [
		"0",
		u.value,
		i(d.value, () => "0").join("")
	].join("") : "0"), E = ({ value: e, updateOutside: t = !1, trigger: n, triggerDetails: i } = {}) => {
		y.value = r(e) ? "" : e;
		let a;
		a = (!g.value || _.value) && r(e) ? T.value : p.value === "number" ? Number(`${e}`.replaceAll(v.value, "").replace(u.value, ".")) : e, t || (b.value = !0, x.value = a, s({
			model: a,
			trigger: n,
			triggerDetails: i
		}));
	};
	return {
		clearModel: () => {
			f.value || E({
				value: T.value,
				triggerDetails: "clear"
			});
		},
		displayValue: y,
		displayValueReadonly: S,
		initLocalVars: C,
		isInternalChange: b,
		localModel: x,
		modelNumber: w,
		modelUndefinedLocal: T,
		setCurrentValue: E
	};
}
//#endregion
export { a as default };
