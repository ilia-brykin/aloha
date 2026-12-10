// src/AButton/compositionAPI/EmitsAPI.js
function e(e, { emit: t }) {
	return { clickEmit: (e) => {
		t("click", e);
	} };
}
export { e as default };
