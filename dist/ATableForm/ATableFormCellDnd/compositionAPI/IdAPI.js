import { computed as e, toRef as t } from "vue";
// src/ATableForm/ATableFormCellDnd/compositionAPI/IdAPI.js
function n(n) {
	let r = t(n, "id"), i = e(() => `${r.value}_up`);
	return {
		idBtnDown: e(() => `${r.value}_down`),
		idBtnUp: i
	};
}
export { n as default };
