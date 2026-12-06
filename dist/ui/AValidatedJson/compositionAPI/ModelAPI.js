import { toRef as e } from "vue";
import { cloneDeep as t, isNil as n } from "lodash-es";
//#region src/ui/AValidatedJson/compositionAPI/ModelAPI.js
function r(r, { emit: i }) {
	let a = e(r, "modelValue"), o = e(r, "change"), s = e(r, "id"), c = ({ value: e }) => n(e) ? void 0 : e;
	return {
		onChange: ({ currentModel: e, id: n, model: r, fullModel: l }) => {
			let u = c({ value: t(e || r) });
			u !== a.value && (i("update:modelValue", l), o.value({
				currentModel: u,
				model: u,
				id: n ? `${s.value}.${n}` : s.value,
				$event: null
			}));
		},
		checkUndefinedValue: c
	};
}
//#endregion
export { r as default };
