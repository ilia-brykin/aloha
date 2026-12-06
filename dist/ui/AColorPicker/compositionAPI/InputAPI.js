import { parseColor as e } from "../utils/colorUtils.js";
import { computed as t, ref as n, watch as r } from "vue";
//#region src/ui/AColorPicker/compositionAPI/InputAPI.js
function i({ setColor: i = () => {}, valueLocal: a = t(() => "") }) {
	let o = n(void 0), s = n("");
	r(a, (e) => {
		s.value = e, o.value = void 0;
	}, { immediate: !0 });
	let c = ({ model: e }) => {
		s.value = e;
	}, l = () => {
		if (s.value === a.value) return o.value = void 0, !0;
		let t = e(s.value);
		return t ? (i(t), s.value = a.value, o.value = void 0, !0) : (o.value = "_A_COLOR_PICKER_INVALID_", !1);
	};
	return {
		applyInput: l,
		inputErrors: o,
		inputText: s,
		onInputChange: c,
		onInputKeydown: (e) => {
			e.key === "Enter" && (e.preventDefault(), l());
		}
	};
}
//#endregion
export { i as default };
