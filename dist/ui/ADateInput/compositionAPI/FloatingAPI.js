import e from "../../../compositionAPI/AFloatingAPI.js";
import { onMounted as t, ref as n, toRef as r } from "vue";
//#region src/ui/ADateInput/compositionAPI/FloatingAPI.js
function i(i, { floatingRef: a = n(void 0), onReferenceHidden: o = () => {} }) {
	let s = r(i, "getReference"), c = r(i, "inBody"), { startFloating: l } = e(i, {}, {
		floatingRef: a,
		getReference: () => s.value?.(),
		onReferenceHidden: () => o()
	});
	t(() => {
		c.value && l();
	});
}
//#endregion
export { i as default };
