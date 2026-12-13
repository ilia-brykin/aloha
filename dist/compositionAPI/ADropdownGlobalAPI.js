import { ref as e } from "vue";
//#region src/compositionAPI/ADropdownGlobalAPI.js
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
//#endregion
export { n as default };
