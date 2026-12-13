import { ref as e } from "vue";
//#region src/ATable/compositionAPI/FocusTableAPI.js
function t({ tableRef: t = e(void 0) }) {
	return {
		scrollToTable: () => {
			if (t.value && t.value?.getBoundingClientRect) {
				let e = t.value.getBoundingClientRect().top + window.scrollY - window.innerHeight / 2;
				e < 0 && (e = 0), document.documentElement.scrollTop = e;
			}
		},
		setFocusToTable: () => {
			t.value && (t.value.setAttribute("tabindex", "-1"), t.value.focus(), t.value.removeAttribute("tabindex"));
		}
	};
}
//#endregion
export { t as default };
