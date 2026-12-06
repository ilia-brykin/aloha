import { computed as e, toRef as t } from "vue";
//#region src/ui/ASwitch/compositionAPI/LabelAPI.js
function n(n, { isModelFalse: r = e(() => !1), isModelTrue: i = e(() => !1) }) {
	let a = t(n, "trueLabel"), o = t(n, "falseLabel"), s = t(n, "defaultLabel"), c = t(n, "readonly"), l = t(n, "readonlyDefault");
	return { labelValueLocal: e(() => i.value ? a.value : r.value ? o.value : c.value ? l.value : s.value) };
}
//#endregion
export { n as default };
