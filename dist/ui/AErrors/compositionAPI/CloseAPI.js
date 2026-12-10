// src/ui/AErrors/compositionAPI/CloseAPI.js
function e({ emit: e }) {
	return { close: () => {
		e("close");
	} };
}
export { e as default };
