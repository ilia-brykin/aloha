import { computed as e, toRef as t } from "vue";
import { cloneDeep as n } from "lodash-es";
//#region src/ui/AInputNumberRange/compositionAPI/ModelAPI.js
function r(r, { changeModel: i = () => ({}) }) {
	let a = t(r, "keyMax"), o = t(r, "keyMin"), s = t(r, "modelValue"), c = e(() => s.value?.[o.value]);
	return {
		changeModelMax: ({ model: e }) => {
			let t = n(s.value);
			t[a.value] = e, i({ model: t });
		},
		changeModelMin: ({ model: e }) => {
			let t = n(s.value);
			t[o.value] = e, i({ model: t });
		},
		modelValueMax: e(() => s.value?.[a.value]),
		modelValueMin: c
	};
}
//#endregion
export { r as default };
