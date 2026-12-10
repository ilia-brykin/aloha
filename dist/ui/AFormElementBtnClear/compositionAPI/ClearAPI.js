// src/ui/AFormElementBtnClear/compositionAPI/ClearAPI.js
function e({ emit: e }) {
	return { clearLocal: ({ $event: t }) => {
		t.stopPropagation(), t.preventDefault(), e("clear", t);
	} };
}
export { e as default };
