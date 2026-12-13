import { computed as e, toRef as t } from "vue";
//#region src/AScale/compositionAPI/DegreeAPI.js
function n(n) {
	let r = t(n, "value"), i = t(n, "maxDegree");
	return { degree: e(() => i.value * r.value / 100) };
}
//#endregion
export { n as default };
