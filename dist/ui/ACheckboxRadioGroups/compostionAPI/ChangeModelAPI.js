//#region src/ui/ACheckboxRadioGroups/compostionAPI/ChangeModelAPI.js
function e({ emit: e }) {
	return { onChangeModelValue: (t) => {
		e("changeModelValue", t);
	} };
}
//#endregion
export { e as default };
