import { computed as e, toRef as t } from "vue";
// src/AWizard/AWizardStep/compositionAPI/AttributesAPI.js
function n(n) {
	let r = t(n, "id"), i = t(n, "stepIndex"), a = e(() => `${r.value}_step_text_${i.value}`);
	return {
		stepStatusTextId: e(() => `${r.value}_step_status_text_${i.value}`),
		stepTextId: a
	};
}
export { n as default };
