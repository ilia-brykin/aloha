import e from "../../../../AIcon/Icons/EyeClose.js";
import t from "../../../../AIcon/Icons/EyeOpen.js";
import { setFocusToElement as n } from "../../../../utils/utilsDOM.js";
import { computed as r, nextTick as i, ref as a, toRef as o } from "vue";
//#region src/ui/AValidatedJson/AValidatedJsonItem/compositionAPI/DetailsAPI.js
function s(s) {
	let c = o(s, "modelIndex"), l = o(s, "parentHtmlId"), u = a(!1), d = r(() => `${l.value}_btn_toggle_details_${c.value}`), f = r(() => u.value ? "_A_VALIDATED_JSON_BTN_DETAILS_HIDE_" : "_A_VALIDATED_JSON_BTN_DETAILS_SHOW_"), p = r(() => u.value ? e : t), m = r(() => `${l.value}_details_${c.value}`);
	return {
		btnToggleDetailsId: d,
		detailsId: m,
		iconBtnToggleDetails: p,
		isDetailsVisible: u,
		titleBtnToggleDetails: f,
		toggleDetails: () => {
			u.value = !u.value, u.value && i().then(() => {
				n({ selector: `#${m.value}` });
			});
		}
	};
}
//#endregion
export { s as default };
