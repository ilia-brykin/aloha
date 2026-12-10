import { computed as e, ref as t, toRef as n } from "vue";
// src/ui/AValidatedJson/AValidatedJsonModalCreateOrUpdate/composiitionAPI/ErrorsAPI.js
function r(r) {
	let i = n(r, "errors"), a = t(void 0);
	return {
		deleteErrorsLocal: () => {
			a.value = void 0;
		},
		errorsComputed: e(() => ({
			...i.value || {},
			...a.value || {}
		})),
		errorsLocal: a
	};
}
export { r as default };
