import { toRef as e } from "vue";
// src/AElement/compositionAPI/ClickAPI.js
function t(t, { emit: n }) {
	let r = e(t, "prevent"), i = e(t, "stop"), a = e(t, "disabled"), o = e(t, "ariaDisabled");
	return { onClick: (e) => {
		r.value && e.preventDefault(), i.value && e.stopPropagation(), a.value || o.value || n("click", {
			props: t,
			$event: e
		});
	} };
}
export { t as default };
