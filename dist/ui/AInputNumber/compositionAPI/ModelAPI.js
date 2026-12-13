import { computed as e, ref as t, toRef as n } from "vue";
import { isNil as r, isNumber as i, isUndefined as a } from "lodash-es";
//#region src/ui/AInputNumber/compositionAPI/ModelAPI.js
function o(o, { verifyValue: s = () => {}, changeModel: c = () => {} }) {
	let l = n(o, "precision"), u = n(o, "modelValue"), d = t(null), f = t(null);
	return {
		currentValue: f,
		displayValue: e(() => {
			if (d.value !== null) return d.value;
			let e = f.value;
			if (r(e)) return "";
			if (i(e)) {
				if (Number.isNaN(e)) return "";
				a(l.value) || (e = e.toFixed(l.value));
			}
			return e;
		}),
		initCurrentValue: () => {
			f.value = u.value;
		},
		setCurrentValue: (e, t = !0) => {
			let n = f.value, r = s(e);
			n !== r && (t ? (d.value = null, c({ model: r }), f.value = r) : c({ model: r }));
		},
		userInput: d
	};
}
//#endregion
export { o as default };
