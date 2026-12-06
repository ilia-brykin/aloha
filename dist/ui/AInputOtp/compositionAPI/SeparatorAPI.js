import { Comment as e, toRef as t } from "vue";
import { isFunction as n } from "lodash-es";
//#region src/ui/AInputOtp/compositionAPI/SeparatorAPI.js
function r(r, { slots: i }) {
	let a = t(r, "length"), o = t(r, "separator");
	return { getSeparator: ({ index: t }) => {
		if (!(t >= a.value - 1)) {
			if (i.separator) {
				let n = i.separator({ index: t }) || [];
				return n.some((t) => t.type !== e) ? n : void 0;
			}
			return n(o.value) ? o.value({ index: t }) : o.value || void 0;
		}
	} };
}
//#endregion
export { r as default };
