import { computed as e, toRef as t } from "vue";
//#region src/ui/AInputNumber/compositionAPI/NumberAttributesAPI.js
function n(n) {
	let r = t(n, "max"), i = t(n, "min"), a = t(n, "step"), o = t(n, "type"), s = e(() => o.value === "number");
	return {
		inputType: e(() => s.value ? "number" : "text"),
		isTypeNumber: s,
		numberAttributes: e(() => s.value ? {
			max: r.value,
			min: i.value,
			step: a.value
		} : {})
	};
}
//#endregion
export { n as default };
