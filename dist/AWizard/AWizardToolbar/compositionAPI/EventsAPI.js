// src/AWizard/AWizardToolbar/compositionAPI/EventsAPI.js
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
export { e as default };
