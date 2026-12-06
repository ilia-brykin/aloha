import { ref as e, toRef as t } from "vue";
//#region src/ui/AInput/compositionAPI/ModelAPI.js
function n(n, { changeModel: r = () => {}, inputRef: i = e(void 0) }) {
	let a = t(n, "disabled"), o = t(n, "type");
	return { onInput: (e) => {
		if (a.value) return;
		let t = e.target.value;
		o.value === "integer" && (t = t.replace(/\D/g, ""), t !== "" && (t = +t), i.value.value = t), o.value === "number" && t !== "" && (t = +t), r({ model: t });
	} };
}
//#endregion
export { n as default };
