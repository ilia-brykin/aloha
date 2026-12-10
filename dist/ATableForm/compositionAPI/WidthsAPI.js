import { computed as e, toRef as t } from "vue";
// src/ATableForm/compositionAPI/WidthsAPI.js
function n(n) {
	let r = t(n, "widths");
	return { widthsLocal: e(() => ({
		actionsColumnSingle: 64,
		actionsColumnDouble: 112,
		dndColumn: 56,
		...r.value
	})) };
}
export { n as default };
