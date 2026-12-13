import { computed as e, toRef as t } from "vue";
//#region src/AScale/compositionAPI/SizesAPI.js
function n(n) {
	let r = t(n, "viewBoxWidth"), i = t(n, "viewBoxHeight"), a = t(n, "pipesWidth"), o = t(n, "standHeight"), s = e(() => `0 0 ${r.value} ${i.value}`), c = e(() => r.value / 2), l = e(() => i.value - a.value);
	return {
		centerX: c,
		viewBoxLocal: s,
		yStandBottom: l,
		yStandTop: e(() => l.value - o.value + 1)
	};
}
//#endregion
export { n as default };
