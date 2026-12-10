import { computed as e, toRef as t } from "vue";
// src/AWizard/AWizardTab/compositionAPI/ContentIdAPI.js
function n(n) {
	let r = t(n, "id"), i = t(n, "stepIndex");
	return { contentId: e(() => `${r.value}_${i.value}_content`) };
}
export { n as default };
