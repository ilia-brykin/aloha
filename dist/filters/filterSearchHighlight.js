import { escapeRegExp as e, isNil as t } from "lodash-es";
//#region src/filters/filterSearchHighlight.js
function n(n, { searchModel: a = "", searchClass: o = "a_search_highlight", tag: s = "mark", attributes: c = [], caseSensitive: l = !1, isHtml: u = !1 } = {}) {
	if (!n) return "";
	if (a === "" || t(a)) return n;
	let d = l ? "g" : "gi", f = new RegExp(e(a), d), p = c.length ? ` ${c.join(" ")}` : "";
	if (!u) return n.replace(f, (e) => r({
		value: e,
		tag: s,
		searchClass: o,
		attributesString: p
	}));
	let m = new DOMParser().parseFromString(n, "text/html");
	return i({
		node: m.body,
		tag: s,
		searchClass: o,
		re: f,
		attributesString: p
	}), m.body.innerHTML;
}
function r({ value: e, tag: t, searchClass: n, attributesString: r }) {
	return `<${t} class="${n}"${r}>${e}</${t}>`;
}
function i({ node: e, re: t, tag: n, searchClass: a, attributesString: o }) {
	if (e.nodeType === Node.TEXT_NODE) {
		if (e.nodeValue.match(t)) {
			let i = e.parentNode, s = e.nodeValue.replace(t, (e) => r({
				value: e,
				tag: n,
				searchClass: a,
				attributesString: o
			})), c = document.createElement("span");
			for (c.innerHTML = s; c.firstChild;) i.insertBefore(c.firstChild, e);
			i.removeChild(e);
		}
	} else e.nodeType === Node.ELEMENT_NODE && Array.from(e.childNodes).forEach((e) => i({
		node: e,
		re: t,
		tag: n,
		searchClass: a,
		attributesString: o
	}));
}
//#endregion
export { n as default };
