import { isFunction as e } from "lodash-es";
//#region src/directives/AOnHooks.js
var t = {
	created(t, n) {
		e(n.value?.created) && n.value.created(t, n);
	},
	beforeMount(t, n) {
		e(n.value?.beforeMount) && n.value.beforeMount(t, n);
	},
	mounted(t, n) {
		e(n.value?.mounted) && n.value.mounted(t, n);
	},
	beforeUnmount(t, n) {
		e(n.value?.beforeUnmount) && n.value.beforeUnmount(t, n);
	},
	unmounted(t, n) {
		e(n.value?.unmounted) && n.value.unmounted(t, n);
	}
};
//#endregion
export { t as default };
