//#region src/AModalWizard/compositionAPI/EmitsAPI.js
function e({ emit: e }, { scrollToTop: t = () => {} } = {}) {
	return {
		changeStepLocal: (n) => {
			t(), e("changeStep", n);
		},
		goStepBackLocal: (t) => {
			e("goStepBack", t);
		},
		goStepForwardLocal: (t) => {
			e("goStepForward", t);
		}
	};
}
//#endregion
export { e as default };
