import { isNil as e, isString as t } from "lodash-es";
//#region src/ui/AColorPicker/utils/colorUtils.js
var n = [
	"hex",
	"rgb",
	"hsl",
	"hsv"
];
function r(e, t, n) {
	return Math.min(n, Math.max(t, e));
}
function i(e, t = 0) {
	let n = 10 ** t;
	return Math.round(e * n) / n;
}
function a({ h: e, s: t, v: n }) {
	let r = t / 100, i = n / 100, a = (t) => {
		let n = (t + e / 60) % 6;
		return i - i * r * Math.max(0, Math.min(n, 4 - n, 1));
	};
	return {
		r: Math.round(a(5) * 255),
		g: Math.round(a(3) * 255),
		b: Math.round(a(1) * 255)
	};
}
function o({ r: e, g: t, b: n }) {
	let r = e / 255, i = t / 255, a = n / 255, o = Math.max(r, i, a), s = o - Math.min(r, i, a), c = 0;
	return s && (c = o === r ? (i - a) / s % 6 : o === i ? (a - r) / s + 2 : (r - i) / s + 4, c *= 60, c < 0 && (c += 360)), {
		h: c,
		s: o ? s / o * 100 : 0,
		v: o * 100
	};
}
function s({ h: e, s: t, l: n }) {
	let r = t / 100, i = n / 100, a = r * Math.min(i, 1 - i), o = (t) => {
		let n = (t + e / 30) % 12;
		return i - a * Math.max(-1, Math.min(n - 3, 9 - n, 1));
	};
	return {
		r: Math.round(o(0) * 255),
		g: Math.round(o(8) * 255),
		b: Math.round(o(4) * 255)
	};
}
function c({ r: e, g: t, b: n }) {
	let { h: r, s: i, v: a } = o({
		r: e,
		g: t,
		b: n
	}), s = a / 100, c = s * (1 - i / 100 / 2);
	return {
		h: r,
		s: (c === 0 || c === 1 ? 0 : (s - c) / Math.min(c, 1 - c)) * 100,
		l: c * 100
	};
}
function l(t) {
	if (e(t) || t === "") return 1;
	let n = String(t).trim(), i = parseFloat(n);
	if (!Number.isNaN(i)) return r(n.endsWith("%") ? i / 100 : i, 0, 1);
}
function u(e) {
	let t = /^#?([0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})$/i.exec(e);
	if (!t) return;
	let n = t[1];
	return n.length <= 4 && (n = n.split("").map((e) => e + e).join("")), {
		r: parseInt(n.slice(0, 2), 16),
		g: parseInt(n.slice(2, 4), 16),
		b: parseInt(n.slice(4, 6), 16),
		a: n.length === 8 ? i(parseInt(n.slice(6, 8), 16) / 255, 2) : 1
	};
}
function d(t) {
	let n = /^(rgba?|hsla?|hsva?)\(([^)]*)\)$/i.exec(t);
	if (!n) return;
	let i = n[1].toLowerCase().replace("a", ""), o = n[2].trim().split(/\s*[,/]\s*|\s+/).filter(Boolean);
	if (o.length < 3 || o.length > 4) return;
	let c = o.slice(0, 3).map((e) => parseFloat(e));
	if (c.some((e) => Number.isNaN(e))) return;
	let u = l(o[3]);
	if (e(u)) return;
	if (i === "rgb") {
		let [e, t, n] = o.slice(0, 3).map((e, t) => e.endsWith("%") ? c[t] * 2.55 : c[t]);
		return {
			r: Math.round(r(e, 0, 255)),
			g: Math.round(r(t, 0, 255)),
			b: Math.round(r(n, 0, 255)),
			a: u
		};
	}
	let d = (c[0] % 360 + 360) % 360, f = r(c[1], 0, 100), p = r(c[2], 0, 100);
	return {
		...i === "hsl" ? s({
			h: d,
			s: f,
			l: p
		}) : a({
			h: d,
			s: f,
			v: p
		}),
		a: u
	};
}
function f(e) {
	if (!t(e)) return;
	let n = e.trim().toLowerCase(), r = /^(rgb|hsl|hsv)a?\(/.exec(n);
	return r ? r[1] : u(n) ? "hex" : void 0;
}
function p(e) {
	if (!t(e)) return;
	let n = e.trim();
	if (n) return u(n) || d(n);
}
function m(e) {
	return Math.round(e).toString(16).padStart(2, "0");
}
function h({ r: e, g: t, b: n, a: r = 1 }, a = "hex", s = !1) {
	let l = s && r < 1, u = i(r, 2);
	if (a === "rgb") return l ? `rgba(${e}, ${t}, ${n}, ${u})` : `rgb(${e}, ${t}, ${n})`;
	if (a === "hsl") {
		let { h: r, s: i, l: a } = c({
			r: e,
			g: t,
			b: n
		}), o = `${Math.round(r)}, ${Math.round(i)}%, ${Math.round(a)}%`;
		return l ? `hsla(${o}, ${u})` : `hsl(${o})`;
	}
	if (a === "hsv") {
		let { h: r, s: i, v: a } = o({
			r: e,
			g: t,
			b: n
		}), s = `${Math.round(r)}, ${Math.round(i)}%, ${Math.round(a)}%`;
		return l ? `hsva(${s}, ${u})` : `hsv(${s})`;
	}
	return `#${m(e)}${m(t)}${m(n)}${l ? m(r * 255) : ""}`;
}
function g({ r: e, g: t, b: n, a: r = 1 }) {
	return r < 1 ? `rgba(${e}, ${t}, ${n}, ${i(r, 2)})` : `rgb(${e}, ${t}, ${n})`;
}
function _({ r: e, g: t, b: n }) {
	let [r, i, a] = [
		e,
		t,
		n
	].map((e) => {
		let t = e / 255;
		return t <= .03928 ? t / 12.92 : ((t + .055) / 1.055) ** 2.4;
	});
	return .2126 * r + .7152 * i + .0722 * a;
}
function v(e, t) {
	let n = _(e), r = _(t);
	return (Math.max(n, r) + .05) / (Math.min(n, r) + .05);
}
function y({ r: e, g: t, b: n, a: r = 1 }, i = {
	r: 255,
	g: 255,
	b: 255
}) {
	let a = {
		r: e * r + i.r * (1 - r),
		g: t * r + i.g * (1 - r),
		b: n * r + i.b * (1 - r)
	};
	return v(a, {
		r: 0,
		g: 0,
		b: 0
	}) >= v(a, {
		r: 255,
		g: 255,
		b: 255
	}) ? "#000" : "#fff";
}
function b(e, t) {
	return !e || !t ? !1 : e.r === t.r && e.g === t.g && e.b === t.b && i(e.a ?? 1, 2) === i(t.a ?? 1, 2);
}
//#endregion
export { n as COLOR_FORMATS, r as clamp, v as contrastRatio, f as detectColorFormat, h as formatColor, y as getContrastTextColor, s as hslToRgb, a as hsvToRgb, b as isSameColor, p as parseColor, c as rgbToHsl, o as rgbToHsv, g as toCssColor };
