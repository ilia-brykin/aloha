import { ref as e } from "vue";
// src/compositionAPI/ADropdownGlobalAPI.js
var t = e(!1);
function n() {
	return {
		closeDropdownGlobal: () => {
			t.value = !1;
		},
		isDropdownGlobalOpen: t,
		openDropdownGlobal: () => {
			t.value = !0;
		}
	};
}
export { n as default };
