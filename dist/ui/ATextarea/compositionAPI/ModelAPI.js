import { toRef as e } from "vue";
//#region src/ui/ATextarea/compositionAPI/ModelAPI.js
function t(t, { changeModel: n = () => {}, updateAutosize: r = () => {} }) {
	let i = e(t, "disabled"), a = e(t, "modelUndefined");
	return {
		clearModel: () => {
			i.value || (n({ model: a.value }), r());
		},
		onInput: (e) => {
			if (i.value) return;
			let t = e.target.value;
			n({ model: t });
		}
	};
}
//#endregion
export { t as default };
