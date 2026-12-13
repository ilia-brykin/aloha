//#region src/APagination/compositionAPI/EmitsAPI.js
function e(e, { emit: t }) {
	return {
		updateLimit: (e, n) => {
			t("update:limit", e, n);
		},
		updateOffset: (e) => {
			t("update:offset", e);
		}
	};
}
//#endregion
export { e as default };
