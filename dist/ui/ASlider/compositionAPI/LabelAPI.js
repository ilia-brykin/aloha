import { setFocusToElement as e } from "../../../utils/utilsDOM.js";
//#region src/ui/ASlider/compositionAPI/LabelAPI.js
function t() {
	return { clickLabel: ({ id: t }) => {
		e({ selector: `#${t}` });
	} };
}
//#endregion
export { t as default };
