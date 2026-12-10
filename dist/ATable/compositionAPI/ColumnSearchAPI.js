import { ref as e } from "vue";
// src/ATable/compositionAPI/ColumnSearchAPI.js
function t() {
	let t = e("");
	return {
		searchColumnModel: t,
		updateSearchColumnModel: (e) => {
			t.value = e;
		}
	};
}
export { t as default };
