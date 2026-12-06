import { getTranslatedText as e } from "../ATranslation/compositionAPI/UtilsAPI.js";
import { isNil as t, padStart as n, toNumber as r } from "lodash-es";
//#region src/filters/filterDuration.js
var i = {
	ms: 1 / 1e3,
	s: 1,
	m: 60,
	h: 3600,
	d: 86400
}, a = [
	{
		key: "d",
		seconds: i.d,
		placeholder: "_A_DURATION_DAYS_"
	},
	{
		key: "h",
		seconds: i.h,
		placeholder: "_A_DURATION_HOURS_"
	},
	{
		key: "m",
		seconds: i.m,
		placeholder: "_A_DURATION_MINUTES_"
	},
	{
		key: "s",
		seconds: i.s,
		placeholder: "_A_DURATION_SECONDS_"
	}
];
function o(o, { sourceUnits: s = "s", format: c = "long", maxUnits: l = 0, showDays: u = !0 } = {}) {
	if (t(o) || o === "" || !i[s]) return "";
	let d = r(o);
	if (!Number.isFinite(d)) return "";
	let f = Math.round(Math.abs(d) * i[s]), p = d < 0 && f > 0 ? "-" : "";
	if (c === "clock") return `${p}${[
		Math.floor(f / i.h),
		Math.floor(f % i.h / i.m),
		f % i.m
	].map((e) => n(e, 2, "0")).join(":")}`;
	let m = u ? a : a.slice(1), h = [];
	return m.forEach((t) => {
		let n = Math.floor(f / t.seconds);
		f -= n * t.seconds, n > 0 && h.push(`${n} ${e({ placeholder: t.placeholder })}`);
	}), h.length ? `${p}${(l > 0 ? h.slice(0, l) : h).join(" ")}` : `0 ${e({ placeholder: "_A_DURATION_SECONDS_" })}`;
}
//#endregion
export { o as default };
