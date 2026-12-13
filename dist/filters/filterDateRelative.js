import e from "../ATranslation/compositionAPI/ATranslationAPI.js";
import { diffDates as t, toDate as n } from "../utils/utilsDate.js";
import { isNil as r } from "lodash-es";
//#region src/filters/filterDateRelative.js
var i = [
	{
		unit: "year",
		seconds: 31536e3
	},
	{
		unit: "month",
		seconds: 2592e3
	},
	{
		unit: "week",
		seconds: 604800
	},
	{
		unit: "day",
		seconds: 86400
	},
	{
		unit: "hour",
		seconds: 3600
	},
	{
		unit: "minute",
		seconds: 60
	},
	{
		unit: "second",
		seconds: 1
	}
];
function a(a, { now: o = /* @__PURE__ */ new Date(), numeric: s = "auto", locale: c } = {}) {
	if (r(a) || a === "") return "";
	let l = n(a);
	if (!l) return a;
	let u = t(l, n(o) || /* @__PURE__ */ new Date(), "seconds"), { unit: d, seconds: f } = i.find((e) => Math.abs(u) >= e.seconds) || i[i.length - 1], { language: p } = e();
	return new Intl.RelativeTimeFormat(c || p.value || void 0, { numeric: s }).format(Math.trunc(u / f), d);
}
//#endregion
export { a as default };
