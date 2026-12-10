import { computed as e, toRef as t } from "vue";
// src/AElement/compositionAPI/SwitchAPI.js
var n = "a_btn a_btn_switch";
function r(r) {
	let i = t(r, "isSwitch"), a = t(r, "modelSwitch");
	return {
		isSwitchActive: e(() => {
			if (i.value) return !!a.value;
		}),
		switchClass: e(() => {
			if (i.value) return a.value ? `${n} a_btn_switch_active` : n;
		})
	};
}
export { r as default };
