import { computed as e, toRef as t } from "vue";
//#region src/AScale/AScaleStand/compositionAPI/SizesAPI.js
function n(n) {
	let r = t(n, "centerX"), i = t(n, "standWidth"), a = t(n, "pipesWidth");
	return {
		xTop: e(() => r.value - a.value / 2),
		xBottom: e(() => r.value - i.value / 2)
	};
}
//#endregion
export { n as default };
