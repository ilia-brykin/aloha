//#region src/ui/AValidatedJson/compositionAPI/EventsAPI.js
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
		}
	};
}
//#endregion
export { e as default };
