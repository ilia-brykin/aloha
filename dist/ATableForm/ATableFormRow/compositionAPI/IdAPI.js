import { computed as e, toRef as t } from "vue";
// src/ATableForm/ATableFormRow/compositionAPI/IdAPI.js
function n(n) {
	let r = t(n, "id"), i = t(n, "isHeader"), a = t(n, "isFooter"), o = t(n, "rowIndex");
	return { idTr: e(() => `${r.value}_${o.value}${i.value ? "_header" : ""}${a.value ? "_footer" : ""}`) };
}
export { n as default };
