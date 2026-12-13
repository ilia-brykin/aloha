import { COLOR_FORMATS as e, detectColorFormat as t } from "../utils/colorUtils.js";
import { computed as n, ref as r, toRef as i } from "vue";
import { isArray as a, uniq as o } from "lodash-es";
//#region src/ui/AColorPicker/compositionAPI/FormatAPI.js
function s(s) {
	let c = i(s, "colorFormats"), l = i(s, "modelValue"), u = n(() => {
		let t = a(c.value) ? c.value : [c.value], n = o(t).filter((t) => e.indexOf(t) !== -1);
		return n.length ? n : ["hex"];
	}), d = r(u.value[0]), f = n(() => u.value.length > 1), p = n(() => {
		let e = u.value.indexOf(d.value);
		return u.value[(e + 1) % u.value.length];
	});
	return {
		colorFormatsLocal: u,
		currentFormat: d,
		isFormatSwitch: f,
		nextFormat: p,
		setFormatFromModel: () => {
			let e = t(l.value);
			d.value = u.value.indexOf(e) === -1 ? u.value[0] : e;
		},
		switchFormat: () => {
			d.value = p.value;
		}
	};
}
//#endregion
export { s as default };
