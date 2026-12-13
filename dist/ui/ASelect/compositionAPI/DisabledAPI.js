import { computed as e, toRef as t } from "vue";
//#region src/ui/ASelect/compositionAPI/DisabledAPI.js
function n(n) {
	let r = t(n, "disabled"), i = t(n, "exclusiveOptionValue"), a = t(n, "isExclusiveOptionEnabled"), o = t(n, "modelValue"), s = e(() => a.value ? o.value && o.value.indexOf(i.value) !== -1 : !1), c = e(() => s.value || r.value), l = e(() => c.value || void 0);
	return {
		disabledAttribut: e(() => r.value || void 0),
		disabledLocal: c,
		disabledLocalAttribut: l,
		isExclusiveOptionSelected: s
	};
}
//#endregion
export { n as default };
