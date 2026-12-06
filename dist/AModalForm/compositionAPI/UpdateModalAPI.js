//#region src/AModalForm/compositionAPI/UpdateModalAPI.js
function e({ emit: e }) {
	return {
		changeLocal: (t) => {
			e("change", t);
		},
		updateModelLocal: (t) => {
			e("update:modelValue", t);
		}
	};
}
//#endregion
export { e as default };
