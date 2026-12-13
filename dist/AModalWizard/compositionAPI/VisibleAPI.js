import { nextTick as e, ref as t } from "vue";
//#region src/AModalWizard/compositionAPI/VisibleAPI.js
function n() {
	let n = t(void 0);
	return {
		initWizard: () => {
			e().then(() => {
				n.value = !0;
			});
		},
		isWizardVisible: n
	};
}
//#endregion
export { n as default };
