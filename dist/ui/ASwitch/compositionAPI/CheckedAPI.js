import { computed as e } from "vue";
// src/ui/ASwitch/compositionAPI/CheckedAPI.js
function t({ isModelFalse: t = e(() => !1), isModelTrue: n = e(() => !1) }) {
	return { isChecked: e(() => {
		if (n.value) return !0;
		if (t.value) return !1;
	}) };
}
export { t as default };
