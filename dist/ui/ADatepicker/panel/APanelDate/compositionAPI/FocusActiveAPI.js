import { setFocusToElement as e } from "../../../../../utils/utilsDOM.js";
import { computed as t } from "vue";
// src/ui/ADatepicker/panel/APanelDate/compositionAPI/FocusActiveAPI.js
function n({ idForFocus: n = t(() => ""), setDefaultDayForFocusButton: r = () => {}, setListenerForPressButtons: i = () => {} }) {
	return { setFocusToActiveDay: () => {
		setTimeout(() => {
			r(), e({ selector: `#${n.value}` }), i();
		});
	} };
}
export { n as default };
