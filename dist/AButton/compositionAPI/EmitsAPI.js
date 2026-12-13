//#region src/AButton/compositionAPI/EmitsAPI.js
function e(e, { emit: t }) {
	return { clickEmit: (e) => {
		t("click", e);
	} };
}
//#endregion
export { e as default };
