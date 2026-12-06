import { computed as e, toRef as t } from "vue";
//#region src/ui/ASlider/compositionAPI/MarksAPI.js
function n(n) {
	let r = t(n, "marks"), i = t(n, "max"), a = t(n, "min");
	return { markList: e(() => r.value ? Object.keys(r.value).map(parseFloat).sort((e, t) => e - t).filter((e) => e <= i.value && e >= a.value).map((e) => ({
		point: e,
		position: (e - a.value) * 100 / (i.value - a.value),
		mark: r.value[e]
	})) : []) };
}
//#endregion
export { n as default };
