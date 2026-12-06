import { getTranslatedText as e } from "../ATranslation/compositionAPI/UtilsAPI.js";
import t from "./filterFloat.js";
import { isNil as n, round as r, toNumber as i } from "lodash-es";
//#region src/filters/filterNumberCompact.js
var a = [
	{
		value: 0xe8d4a51000,
		placeholder: "_A_NUMBER_COMPACT_TRILLION_"
	},
	{
		value: 1e9,
		placeholder: "_A_NUMBER_COMPACT_BILLION_"
	},
	{
		value: 1e6,
		placeholder: "_A_NUMBER_COMPACT_MILLION_"
	},
	{
		value: 1e3,
		placeholder: "_A_NUMBER_COMPACT_THOUSAND_"
	}
], o = ({ number: e, digits: n, suffix: i, isTrailingZeros: a }) => {
	let o = r(e, n);
	return t(o, {
		digits: !a && Number.isInteger(o) ? 0 : n,
		suffix: i
	});
};
function s(t, { digits: s = 1, minValue: c = 1e3, isTrailingZeros: l = !1 } = {}) {
	if (n(t) || t === "") return "";
	let u = i(t);
	if (!Number.isFinite(u)) return "";
	let d = Math.abs(u);
	if (d < Math.max(c, a[a.length - 1].value)) return o({
		number: u,
		digits: s,
		isTrailingZeros: !1
	});
	let f = a.findIndex((e) => d >= e.value);
	f > 0 && r(d / a[f].value, s) >= 1e3 && f--;
	let p = a[f];
	return o({
		number: u / p.value,
		digits: s,
		suffix: e({ placeholder: p.placeholder }),
		isTrailingZeros: l
	});
}
//#endregion
export { s as default };
