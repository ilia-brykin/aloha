import { computed as e, toRef as t } from "vue";
//#region src/ui/ASwitch/compositionAPI/ModelAPI.js
function n(n) {
	let r = t(n, "modelValue"), i = t(n, "trueValue"), a = t(n, "falseValue"), o = e(() => r.value === i.value || r.value === "true"), s = e(() => r.value === a.value || r.value === "false");
	return {
		isModelDefault: e(() => !o.value && !s.value),
		isModelFalse: s,
		isModelTrue: o
	};
}
//#endregion
export { n as default };
