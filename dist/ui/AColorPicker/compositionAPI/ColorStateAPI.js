import { detectColorFormat as e, formatColor as t, getContrastTextColor as n, hsvToRgb as r, parseColor as i, rgbToHsv as a, toCssColor as o } from "../utils/colorUtils.js";
import { computed as s, ref as c, toRef as l } from "vue";
import { isEqual as u } from "lodash-es";
//#region src/ui/AColorPicker/compositionAPI/ColorStateAPI.js
var d = {
	r: 255,
	g: 0,
	b: 0,
	a: 1
};
function f(f, { currentFormat: p = c("hex") } = {}) {
	let m = l(f, "modelValue"), h = l(f, "panelDefaultColor"), g = l(f, "showAlpha"), _ = c({
		h: 0,
		s: 100,
		v: 100,
		a: 1
	}), v = c(void 0), y = s(() => i(m.value)), b = s(() => y.value ? o(y.value) : void 0), x = s(() => y.value ? n(y.value) : void 0), S = s(() => ({
		...r(_.value),
		a: g.value ? _.value.a : 1
	})), C = s(() => v.value && v.value.format === p.value && u(v.value.hsva, _.value) ? v.value.text : t(S.value, p.value, g.value)), w = s(() => o(S.value)), T = s(() => o({
		...S.value,
		a: 1
	})), E = s(() => `hsl(${_.value.h}, 100%, 50%)`), D = s(() => `linear-gradient(to right, transparent, ${T.value})`), O = s(() => Math.round(_.value.a * 100)), k = ({ r: e, g: t, b: n, a: r = 1 }) => {
		let i = a({
			r: e,
			g: t,
			b: n
		}), o = i.s === 0 || i.v === 0;
		_.value = {
			h: o ? _.value.h : Math.round(i.h),
			s: Math.round(i.s),
			v: Math.round(i.v),
			a: g.value ? r : 1
		};
	};
	return {
		alphaBackground: D,
		alphaPercent: O,
		cssColorLocal: w,
		cssColorOpaqueLocal: T,
		hsva: _,
		hueCssColor: E,
		modelColor: y,
		modelCssColor: b,
		modelTextColor: x,
		rgbaLocal: S,
		setAlphaPercent: (e) => {
			_.value = {
				..._.value,
				a: e / 100
			};
		},
		setColor: k,
		setColorFromModel: () => {
			k(y.value || i(h.value) || d);
			let t = !!y.value && (g.value || y.value.a === 1);
			v.value = t ? {
				format: e(m.value),
				hsva: { ..._.value },
				text: m.value.trim()
			} : void 0;
		},
		setHue: (e) => {
			_.value = {
				..._.value,
				h: e
			};
		},
		setSaturationBrightness: ({ saturation: e, brightness: t }) => {
			_.value = {
				..._.value,
				s: e,
				v: t
			};
		},
		valueLocal: C
	};
}
//#endregion
export { f as default };
