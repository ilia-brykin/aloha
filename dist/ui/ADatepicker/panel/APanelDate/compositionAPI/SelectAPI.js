import { toRef as e } from "vue";
//#region src/ui/ADatepicker/panel/APanelDate/compositionAPI/SelectAPI.js
function t(t, { emit: n }) {
	let r = e(t, "disabledDate");
	return { selectDate: (e, { year: t, month: i, day: a }) => {
		e.stopPropagation();
		let o = new Date(t, i, a);
		r.value(o) || n("select", o);
	} };
}
//#endregion
export { t as default };
