import { setFocusToElement as e } from "../../../utils/utilsDOM.js";
// src/ui/ASlider/compositionAPI/LabelAPI.js
function t() {
	return { clickLabel: ({ id: t }) => {
		e({ selector: `#${t}` });
	} };
}
export { t as default };
