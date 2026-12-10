import { toRef as e } from "vue";
// src/ui/ACheckbox/compositionAPI/ChangeAPI.js
function t(t, { changeModel: n = () => {} }) {
	let r = e(t, "disabled");
	return { onChangeModelValue: ({ model: e, $event: t }) => {
		r.value || setTimeout(() => {
			n({
				model: e,
				$event: t
			});
		});
	} };
}
export { t as default };
