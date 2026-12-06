import { ref as e, toRef as t } from "vue";
import { cloneDeep as n } from "lodash-es";
//#region src/ui/AValidatedJson/AValidatedJsonModalCreateOrUpdate/composiitionAPI/ModelAPI.js
function r(r) {
	let i = t(r, "currentModel"), a = t(r, "isCreate"), o = e({});
	return {
		initModel: () => {
			a.value || (o.value = n(i.value));
		},
		model: o,
		updateModel: (e) => {
			o.value = n(e);
		}
	};
}
//#endregion
export { r as default };
