import { isArray as e, isFunction as t, isPlainObject as n } from "lodash-es";
//#region src/ui/AJsonEditor/utils/format.js
var r = {
	emptyContainers: "{}",
	escapeSlashes: !1,
	escapeUnicode: !1,
	indent: 2,
	inlineArrays: !1,
	inlineObjects: !1,
	lineEnding: "lf",
	maxLineLength: 80,
	minify: !1,
	numberFormat: void 0,
	sortKeys: !1,
	spaceAfterColon: !0,
	trailingNewline: !1
};
function i(e, t) {
	let n = JSON.stringify(e);
	return t.escapeUnicode && (n = n.replace(/[\u007f-￿]/g, (e) => `\\u${e.charCodeAt(0).toString(16).padStart(4, "0")}`)), t.escapeSlashes && (n = n.replace(/\//g, "\\/")), n;
}
function a(e, n) {
	if (!n) return e;
	let r = t(n) ? n : (e, t) => e.localeCompare(t), i = e.slice().sort(([e], [t]) => r(e, t));
	return n === "desc" ? i.reverse() : i;
}
function o(o, s = {}) {
	let c = {
		...r,
		...s
	}, l = c.minify ? "" : c.indent === "tab" ? "	" : " ".repeat(c.indent), u = c.spaceAfterColon && !c.minify ? ": " : ":", d = c.minify ? "" : "\n", f = c.emptyContainers === "{ }" && !c.minify ? " " : "", p = (e) => c.minify || !e ? 0 : e === !0 ? c.maxLineLength : e, m = (r, o) => {
		if (r == null) return "null";
		if (typeof r == "bigint") return `${r}`;
		if (typeof r == "number") return Number.isFinite(r) ? t(c.numberFormat) ? `${c.numberFormat(r)}` : `${r}` : "null";
		if (typeof r == "boolean") return `${r}`;
		if (typeof r == "string") return i(r, c);
		let s = e(r);
		if (!s && !n(r)) return i(`${r}`, c);
		let [h, g] = s ? ["[", "]"] : ["{", "}"], _ = s ? r.map((e) => [null, e]) : a(Object.entries(r), c.sortKeys);
		if (!_.length) return `${h}${f}${g}`;
		let v = _.map(([e, t]) => {
			let n = m(t, o + 1);
			return e === null ? n : `${i(e, c)}${u}${n}`;
		}), y = p(s ? c.inlineArrays : c.inlineObjects), b = _.every(([, e]) => typeof e != "object" || !e);
		if (y && b) {
			let e = s ? `[${v.join(", ")}]` : `{ ${v.join(", ")} }`;
			if (e.length + l.length * o <= y) return e;
		}
		let x = l.repeat(o + 1);
		return `${h}${d}${v.map((e) => `${x}${e}`).join(`,${d}`)}${d}${l.repeat(o)}${g}`;
	}, h = m(o, 0);
	return c.trailingNewline && !c.minify && (h += "\n"), c.lineEnding === "crlf" ? h.replace(/\n/g, "\r\n") : h;
}
function s(e) {
	return o(e, { minify: !0 });
}
function c(e) {
	let t = `${e}`, n = 0, r = () => {
		throw n;
	}, i = () => {
		for (; n < t.length && " 	\n\r".includes(t[n]);) n++;
	}, a = (e) => {
		for (let i of e) t[n] !== i && r(), n++;
	}, o = () => {
		for (a("\""); n < t.length && t[n] !== "\"";) t[n] === "\\" ? n++ : t.charCodeAt(n) < 32 && r(), n++;
		a("\"");
	}, s = () => {
		i();
		let e = t[n];
		if (e === "{") {
			if (n++, i(), t[n] === "}") {
				n++;
				return;
			}
			for (;;) if (i(), o(), i(), a(":"), s(), i(), t[n] === ",") n++;
			else {
				a("}");
				return;
			}
		} else if (e === "[") {
			if (n++, i(), t[n] === "]") {
				n++;
				return;
			}
			for (;;) if (s(), i(), t[n] === ",") n++;
			else {
				a("]");
				return;
			}
		} else if (e === "\"") o();
		else if (e === "t") a("true");
		else if (e === "f") a("false");
		else if (e === "n") a("null");
		else {
			let e = /^-?(0|[1-9]\d*)(\.\d+)?([eE][+-]?\d+)?/.exec(t.slice(n));
			e || r(), n += e[0].length;
		}
	};
	try {
		s(), i(), n < t.length && r();
	} catch (e) {
		return e;
	}
	return t.length;
}
function l(e) {
	return `${e}`.replace(/^-/, "").replace(/e.*$/i, "").replace(".", "").replace(/^0+/, "").replace(/0+$/, "");
}
function u(e) {
	let t = Number(e);
	return !Number.isFinite(t) || l(e) !== l(`${t}`);
}
function d(e) {
	return /^-?\d+$/.test(e);
}
function f(e, { bigNumbers: t } = {}) {
	try {
		if (!t) return {
			value: JSON.parse(e),
			unsafe: []
		};
		let n = /* @__PURE__ */ new Map(), r = 0, i = JSON.parse(e, function(e, i, a) {
			if (typeof i != "number") return i;
			if (!a || a.source === void 0) return Number.isInteger(i) && !Number.isSafeInteger(i) && r++, i;
			let o = a.source;
			return u(o) ? t === "string" ? o : t === "bigint" && d(o) ? BigInt(o) : (n.has(this) || n.set(this, /* @__PURE__ */ new Set()), n.get(this).add(e), i) : i;
		}), a = [];
		if (n.size) {
			let e = (t, r) => {
				if (typeof t != "object" || !t) return;
				let i = n.get(t);
				Object.keys(t).forEach((n) => {
					let o = `${r}/${n.replace(/~/g, "~0").replace(/\//g, "~1")}`;
					i?.has(n) && a.push({ pointer: o }), e(t[n], o);
				});
			};
			n.forEach((e, t) => {
				e.has("") && t[""] === i && Object.keys(t).length === 1 && a.push({ pointer: "" });
			}), e(i, "");
		}
		for (let e = 0; e < r; e++) a.push({ pointer: null });
		return {
			value: i,
			unsafe: a
		};
	} catch (t) {
		let n = c(e), r = `${e}`.slice(0, n).split("\n");
		return { error: {
			message: t.message || "",
			line: r.length,
			column: r[r.length - 1].length + 1,
			position: n
		} };
	}
}
//#endregion
export { r as DEFAULT_FORMAT_OPTIONS, c as findJsonErrorPosition, o as formatJson, u as isUnsafeNumber, s as minifyJson, f as parseJson };
