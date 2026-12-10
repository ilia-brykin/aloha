import { computed as e, toRef as t } from "vue";
// src/AScale/compositionAPI/DegreeAPI.js
function n(n) {
	let r = t(n, "value"), i = t(n, "maxDegree");
	return { degree: e(() => i.value * r.value / 100) };
}
export { n as default };
