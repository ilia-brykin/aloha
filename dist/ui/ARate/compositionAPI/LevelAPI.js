import { computed as e, toRef as t } from "vue";
import { isArray as n, isPlainObject as r, isString as i, keys as a, sortBy as o, toNumber as s } from "lodash-es";
//#region src/ui/ARate/compositionAPI/LevelAPI.js
var c = [
	"low",
	"medium",
	"high"
];
function l({ source: e, value: t, level: l }) {
	if (i(e)) return e;
	if (n(e)) return e[c.indexOf(l)] ?? e[e.length - 1];
	if (r(e)) {
		let n = o(a(e).map(s));
		return e[n.find((e) => t <= e) ?? n[n.length - 1]];
	}
}
function u(n, { colorsLocal: r = e(() => void 0), iconsLocal: i = e(() => void 0), valueDisplayed: a = e(() => 0) }) {
	let o = t(n, "highThreshold"), s = t(n, "lowThreshold"), c = e(() => a.value <= s.value ? "low" : a.value >= o.value ? "high" : "medium");
	return {
		colorCurrent: e(() => l({
			source: r.value,
			value: a.value,
			level: c.value
		})),
		iconFillCurrent: e(() => l({
			source: i.value,
			value: a.value,
			level: c.value
		})),
		level: c
	};
}
//#endregion
export { u as default, l as getValueForLevel };
