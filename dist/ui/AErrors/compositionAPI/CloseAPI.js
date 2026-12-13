//#region src/ui/AErrors/compositionAPI/CloseAPI.js
function e({ emit: e }) {
	return { close: () => {
		e("close");
	} };
}
//#endregion
export { e as default };
