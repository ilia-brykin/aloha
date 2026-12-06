import { ref as e, toRef as t } from "vue";
//#region src/AModalWizard/compositionAPI/ScrollAPI.js
function n(n) {
	let r = t(n, "scrollToTopOnStepChange"), i = e(void 0);
	return {
		modalBodyRef: i,
		scrollToTop: () => {
			r.value && i.value?.modalRef?.querySelector(".a_modal_body")?.scrollTo?.({
				top: 0,
				behavior: "auto"
			});
		}
	};
}
//#endregion
export { n as default };
