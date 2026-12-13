import e from "../../../utils/autosize.js";
import { ref as t, toRef as n } from "vue";
//#region src/ui/ATextarea/compositionAPI/AutosizeAPI.js
function r(r) {
	let i = n(r, "isScalable"), a = t(!1), o = t(void 0);
	return {
		destroyAutosize: () => {
			a.value &&= (e.destroy(o.value), !1);
		},
		initAutosize: () => {
			i.value && (e(o.value), a.value = !0);
		},
		textareaRef: o,
		updateAutosize: () => {
			i.value && a.value && setTimeout(() => {
				e.update(o.value);
			});
		}
	};
}
//#endregion
export { r as default };
