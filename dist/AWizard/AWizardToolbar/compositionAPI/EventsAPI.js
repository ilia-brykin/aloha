//#region src/AWizard/AWizardToolbar/compositionAPI/EventsAPI.js
function e(e, { emit: t }) {
	return {
		goOneStepBack: () => {
			t("goOneStepBack");
		},
		goOneStepForward: () => {
			t("goOneStepForward");
		}
	};
}
//#endregion
export { e as default };
