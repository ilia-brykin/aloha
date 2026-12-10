import { computed as e, toRef as t } from "vue";
// src/AModalWizard/compositionAPI/IdsAPI.js
function n(n) {
	let r = t(n, "id");
	return {
		footerId: e(() => `${r.value}_footer`),
		wizardId: e(() => `${r.value}_wizard`)
	};
}
export { n as default };
