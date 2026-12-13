import { computed as e, toRef as t } from "vue";
//#region src/AScale/compositionAPI/ClassAPI.js
function n(n) {
	let r = t(n, "value"), i = t(n, "classNegative"), a = t(n, "classPositive"), o = t(n, "classNeutral");
	return { cssClass: e(() => {
		if (r.value === 0) {
			if (o.value) return o.value;
		} else if (r.value < 0) {
			if (i.value) return i.value;
		} else if (a.value) return a.value;
	}) };
}
//#endregion
export { n as default };
