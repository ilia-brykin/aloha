import { isDev as e } from "../../../utils/isDev.js";
import { toPrecision as t } from "../../../utils/utilsMath.js";
import { computed as n, toRef as r } from "vue";
import { isNil as i, isNumber as a, isUndefined as o } from "lodash-es";
//#region src/ui/AInputNumber/compositionAPI/VerifyAPI.js
function s(s, { changeModel: c = () => {}, minLocal: l = n(() => void 0) }) {
	let u = r(s, "modelUndefined"), d = r(s, "stepStrictly"), f = r(s, "step"), p = r(s, "precision"), m = r(s, "max"), h = r(s, "modelValue"), g = (e) => {
		if (i(e)) return 0;
		let t = e.toString(), n = t.indexOf("."), r = 0;
		return n !== -1 && (r = t.length - n - 1), r;
	}, _ = n(() => {
		let t = g(f.value);
		return o(p.value) ? Math.max(g(h.value), t) : (t > p.value && e() && console.warn("AInputNumber", "precision should not be less than the decimal places of step"), p.value);
	});
	return {
		ensurePrecision: ({ value: e, currentValue: n, coefficient: r = 1 }) => a(e) ? t(e + f.value * r, _.value) : n,
		verifyValue: (e, n) => {
			let r = Number(e);
			return i(e) || Number.isNaN(r) ? null : (e === "" && (r = u.value), d.value && (r = t(Math.round(r / f.value) * f.value, p.value)), o(p.value) || (r = t(r, p.value)), r > m.value ? (r = m.value, n && c({ model: r })) : r < l.value && (r = l.value, n && c({ model: r })), r);
		}
	};
}
//#endregion
export { s as default };
