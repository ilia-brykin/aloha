import { ref as e } from "vue";
//#region src/ATable/compositionAPI/ColumnSearchAPI.js
function t() {
	let t = e("");
	return {
		searchColumnModel: t,
		updateSearchColumnModel: (e) => {
			t.value = e;
		}
	};
}
//#endregion
export { t as default };
