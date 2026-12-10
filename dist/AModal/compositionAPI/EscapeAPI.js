import e from "../../compositionAPI/APopupAPI.js";
import { toRef as t } from "vue";
// src/AModal/compositionAPI/EscapeAPI.js
function n(n) {
	let r = t(n, "close"), i = t(n, "useEscape"), { isOnePopupOpen: a } = e();
	return { pressEscape: (e) => {
		i.value && !a.value && (r.value(), e.preventDefault(), e.stopPropagation());
	} };
}
export { n as default };
