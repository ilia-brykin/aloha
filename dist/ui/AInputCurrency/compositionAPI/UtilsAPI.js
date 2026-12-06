import { toRef as e } from "vue";
import { isNil as t, times as n } from "lodash-es";
//#region src/ui/AInputCurrency/compositionAPI/UtilsAPI.js
function r(r) {
	let i = e(r, "decimalDivider"), a = e(r, "decimalPartLength"), o = e(r, "modelType"), s = e(r, "thousandDivider"), c = ({ value: e, thousandDivider: t }) => e.replaceAll(t, "").replaceAll("-", "").split("").reverse().join("").match(/.{1,3}/g).join(t).split("").reverse().join(""), l = (e) => {
		let t = `${e}`, n = o.value === "number" && i.value !== "." && /^-?\d+\.\d+$/.test(t);
		return typeof e == "number" || n ? t.replace(".", i.value) : t;
	};
	return {
		adjustFloatPartAndDivider: (e) => {
			if (t(e)) return "";
			if (i.value) {
				let t = l(e).split(i.value), r = t[0], o = r[0] === "-" ? "-" : "", u = o ? r.slice(1) : r, d = s.value ? c({
					value: u,
					thousandDivider: s.value
				}) : u, f = t.length > 1 ? t[1] : "", p = f.length, m = `${f}${n(a.value - p, () => "0").join("")}`;
				return `${o}${d}${m ? i.value : ""}${m}`;
			}
			return e;
		},
		getCleanIntValue: c,
		normalizeValueFromModel: l
	};
}
//#endregion
export { r as default };
