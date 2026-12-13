//#region src/utils/colors.js
function e(e, t, n) {
	function r(e) {
		return e.toString(16);
	}
	function i(e) {
		return parseInt(e, 16);
	}
	e = e.replace(/#/g, ""), t = t.replace(/#/g, ""), n = n === void 0 ? 50 : n;
	let a = "#";
	for (let o = 0; o <= 5; o += 2) {
		let s = i(e.substr(o, 2)), c = i(t.substr(o, 2)), l = r(Math.round(c + (s - c) * (n / 100)));
		for (; l.length < 2;) l = "0" + l;
		a += l;
	}
	return a;
}
function t(t, n) {
	return e("#ffffff", t, n);
}
function n(t, n) {
	return e("#000000", t, n);
}
function r(e) {
	let t = e.toString(16);
	return t.length === 1 ? `0${t}` : t;
}
function i(e, t, n) {
	return `#${r(e)}${r(t)}${r(n)}`;
}
function a(e, t = !1) {
	let n = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(e);
	if (!n) return null;
	let r = parseInt(n[1], 16), i = parseInt(n[2], 16), a = parseInt(n[3], 16);
	return t ? `${r}, ${i}, ${a}` : {
		r,
		g: i,
		b: a
	};
}
//#endregion
export { r as colorToHex, a as hexToRgb, n as mixBlack, e as mixColor, t as mixWhite, i as rgbToHex };
