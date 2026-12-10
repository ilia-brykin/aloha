import { toRef as e } from "vue";
// src/ui/ATextarea/compositionAPI/ModelAPI.js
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
export { t as default };
