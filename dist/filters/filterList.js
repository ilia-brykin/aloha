import { forEach as e, get as t, isArray as n, isFunction as r, isUndefined as i } from "lodash-es";
//#region src/filters/filterList.js
var a = o;
function o(r, { defaultValue: a = "", isChild: l = !1, isHtml: u = !0, isSimpleArray: d = !1, keyChildren: f = "", keyLabel: p = "", keyLabelCallback: m, lastSeparator: h, listClass: g = "", separator: _, separatorHtml: v = "", tag: y = "ul" } = {}) {
	if (!n(r) || !r.length) return a;
	let b = "";
	return u === !1 || u === "false" ? (i(_) && (_ = ", "), e(r, (a, c) => {
		let g = s({
			keyLabel: p,
			keyLabelCallback: m,
			index: c,
			item: a,
			isSimpleArray: d
		}), v;
		if (d) {
			if (n(g)) {
				let t = "";
				e(g, (e) => {
					n(e) ? v = e : t = e;
				}), g = t;
			}
		} else f && (v = t(a, f));
		!i(h) && c === r.length - 1 ? b += `${c !== 0 || l ? h : ""}${g}` : b += `${c !== 0 || l ? _ : ""}${g}`, v?.length && (b += o(v, {
			isChild: !0,
			isHtml: u,
			isSimpleArray: d,
			keyChildren: f,
			keyLabel: p,
			keyLabelCallback: m,
			separator: _
		}));
	}), b) : (e(r, (i, a) => {
		let c = r.length === a + 1, l = s({
			keyLabel: p,
			keyLabelCallback: m,
			index: a,
			item: i,
			isSimpleArray: d
		}), h, x = l;
		d ? n(l) && e(l, (e) => {
			n(e) ? h = e : x = e;
		}) : f && (h = t(i, f)), _ && !c && (x += _), h?.length && (x += o(h, {
			isChild: !0,
			isHtml: u,
			isSimpleArray: d,
			keyChildren: f,
			keyLabel: p,
			keyLabelCallback: m,
			listClass: g,
			tag: y
		})), v && !c && (x += v), b += `<li>${x}</li>`;
	}), `<${y}${c({ listClass: g })}>${b}</${y}>`);
}
function s({ keyLabel: e, keyLabelCallback: n, index: a, item: o, isSimpleArray: s }) {
	let c;
	return c = s ? o : r(n) ? n({
		item: o,
		itemIndex: a
	}) : e ? t(o, e) : o, i(c) && (c = ""), c;
}
function c({ listClass: e }) {
	return e ? ` class="${e}"` : "";
}
//#endregion
export { a as default };
