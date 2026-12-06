import { forEachRight as e, isNil as t, isUndefined as n, padStart as r, repeat as i, round as a, size as o, toNumber as s, toString as c } from "lodash-es";
//#region src/filters/filterFloat.js
function l(l, { suffix: u = "", digits: d = 2, digitGrouping: f = !0 } = {}) {
	if (t(l)) return "";
	let p = c(l);
	if (p.split(",").length - 1 > 1) return l;
	p = p.replace(",", ".").replace(/[.](?=.*[.])/g, "");
	let m = s(p);
	if (m === 0) return `0${d > 0 ? "," : ""}${i("0", d)}${u ? ` ${u}` : ""}`;
	if (!m) return l;
	m = a(m, d), p = c(m);
	let h = p.split("."), g = "";
	if (h[1]) for (let e = 0; e < d; e++) {
		let t = n(h[1][e]) ? "0" : h[1][e];
		g = `${g}${t}`;
	}
	else g = r("", d, "0");
	let _ = c(h[0] || "0"), v = !1;
	_.startsWith("-") && (_ = _.substring(1), v = !0);
	let y = 0, b = "";
	return e(_, (e) => {
		y > 0 && y % 3 == 0 && f && (b += "."), y++, b += e;
	}), `${v ? "-" : ""}${b.split("").reverse().join("")}${o(g) > 0 ? "," : ""}${g}${u ? ` ${u}` : ""}`;
}
//#endregion
export { l as default };
