import { computed as e, toRef as t } from "vue";
import { forEach as n, isArray as r, isEmpty as i, isPlainObject as a } from "lodash-es";
//#region src/ui/AErrors/compositionAPI/ErrorsAPI.js
function o(e) {
	if (a(e)) {
		let t = 0;
		return n(e, (e) => {
			t += o(e);
		}), t;
	}
	if (r(e)) {
		if (e.some((e) => a(e) || r(e))) {
			let t = 0;
			return n(e, (e) => {
				t += o(e);
			}), t;
		}
		return +!!e.length;
	}
	return +!!e;
}
function s(n) {
	let r = t(n, "errors"), a = e(() => !i(r.value));
	return {
		errorsCount: e(() => o(r.value)),
		hasErrors: a
	};
}
//#endregion
export { o as countErrors, s as default };
