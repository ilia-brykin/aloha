import { ref as e, toRef as t, watch as n } from "vue";
import { isUndefined as r } from "lodash-es";
// src/ADisclosure/compositionAPI/IsOpenAPI.js
function i(i) {
	let a = t(i, "isOpenDefault"), o = t(i, "modelValue"), s = e(void 0);
	return n(o, (e) => {
		r(e) || (s.value = e);
	}), {
		initIsOpen: () => {
			s.value = r(o.value) ? a.value : o.value;
		},
		isOpen: s
	};
}
export { i as default };
