import { computed as e, toRef as t } from "vue";
import { cloneDeep as n } from "lodash-es";
//#region src/ui/ADatepickerRange/compositionAPI/ModelAPI.js
function r(r, { changeModel: i = () => ({}) }) {
	let a = t(r, "keyFrom"), o = t(r, "keyUntil"), s = t(r, "modelValue");
	return {
		changeModelFrom: (e) => {
			let t = n(s.value) || {};
			t[a.value] = e, i({ model: t });
		},
		changeModelUntil: (e) => {
			let t = n(s.value) || {};
			t[o.value] = e, i({ model: t });
		},
		modelValueFrom: e(() => s.value?.[a.value]),
		modelValueUntil: e(() => s.value?.[o.value])
	};
}
//#endregion
export { r as default };
