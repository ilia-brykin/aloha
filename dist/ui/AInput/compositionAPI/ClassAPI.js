import { computed as e, toRef as t } from "vue";
//#region src/ui/AInput/compositionAPI/ClassAPI.js
function n(n, { isErrors: r = e(() => !1), isBtnShowPasswordVisible: i = e(() => !1), isClearButtonLocal: a = e(() => !1) }) {
	let o = t(n, "errorIcon"), s = t(n, "iconAppend");
	return {
		hasErrorIcon: e(() => !!(r.value && o.value)),
		inputClassBtns: e(() => {
			let e = [
				s.value,
				i.value,
				a.value
			].filter(Boolean).length;
			if (e === 3) return "a_form_element_with_three_btns";
			if (e === 2) return "a_form_element_with_two_btns";
			if (e === 1) return "a_form_element_with_one_btn";
		})
	};
}
//#endregion
export { n as default };
