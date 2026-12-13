import e from "./filterFloat.js";
import { isNil as t, toNumber as n, toString as r } from "lodash-es";
//#region src/filters/filterPercent.js
function i(i, { digits: a = 2, digitGrouping: o = !0, isFraction: s = !1 } = {}) {
	if (t(i) || i === "") return "";
	let c = i;
	if (s) {
		let e = n(r(i).replace(",", "."));
		if (!Number.isFinite(e)) return i;
		c = e * 100;
	}
	return e(c, {
		suffix: "%",
		digits: a,
		digitGrouping: o
	});
}
//#endregion
export { i as default };
