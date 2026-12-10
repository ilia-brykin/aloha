// src/ui/ASelectStyle/compositionAPI/EventsAPI.js
function e({ emit: e }) {
	return {
		blur: (t) => {
			e("blur", t);
		},
		focus: (t) => {
			e("focus", t);
		},
		open: (t) => {
			e("open", t);
		},
		updateModelValue: (t) => {
			e("update:modelValue", t);
		}
	};
}
export { e as default };
