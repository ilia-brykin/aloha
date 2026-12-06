import e from "../../const/AKeysCode.js";
import { toRef as t } from "vue";
import { isArray as n } from "lodash-es";
//#region src/AElement/compositionAPI/KeydownAPI.js
function r(r, { attrs: i }) {
	let a = t(r, "preventKeyboardRepeat");
	return { onKeydown: (t) => {
		if (a.value && t.repeat && (t.keyCode === e.enter || t.keyCode === e.space)) {
			t.preventDefault(), t.stopPropagation();
			return;
		}
		let r = i.onKeydown;
		n(r) ? r.forEach((e) => e?.(t)) : r?.(t);
	} };
}
//#endregion
export { r as default };
