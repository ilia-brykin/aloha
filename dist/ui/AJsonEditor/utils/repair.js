import { parseJson as e } from "./format.js";
//#region src/ui/AJsonEditor/utils/repair.js
function t(t) {
	let n = `${t ?? ""}`, r = [], i = "", a = 0, o = [], s = "start", c = !1, l = (e) => n.slice(0, e).split("\n").length, u = (e, t = a) => {
		r.push({
			message: e,
			line: l(t)
		});
	}, d = () => {
		s === "value" && (i = i.replace(/(\s*)$/, ",$1"), o.length ? u("_A_JSON_EDITOR_REPAIR_COMMA_ADDED_") : c || (c = !0, u("_A_JSON_EDITOR_REPAIR_ROOT_ARRAY_")));
	}, f = () => {
		s === "colon" && (i += "null", s = "value", u("_A_JSON_EDITOR_REPAIR_VALUE_ADDED_"));
	}, p = (e) => e === " " || e === "	" || e === "\n" || e === "\r", m = (e) => {
		let t = e;
		for (;;) {
			for (; t < n.length && p(n[t]);) t++;
			if (n.startsWith("//", t)) {
				let e = n.indexOf("\n", t);
				t = e === -1 ? n.length : e;
			} else if (n.startsWith("/*", t)) {
				let e = n.indexOf("*/", t + 2);
				t = e === -1 ? n.length : e + 2;
			} else return n[t];
		}
	}, h = () => {
		let e = n[a], t = {
			"\"": "\"",
			"'": "'",
			"“": "”",
			"‘": "’"
		}[e];
		e !== "\"" && u(e === "'" ? "_A_JSON_EDITOR_REPAIR_SINGLE_QUOTES_" : "_A_JSON_EDITOR_REPAIR_TYPOGRAPHIC_QUOTES_"), a++;
		let r = "\"";
		for (; a < n.length && n[a] !== t;) {
			let e = n[a];
			if (e === "\\") {
				let e = n[a + 1];
				r += e === "'" ? "'" : `\\${e ?? "\\"}`, a += 2;
			} else e === "\"" ? r += "\\\"" : e === "\n" ? (r += "\\n", u("_A_JSON_EDITOR_REPAIR_NEWLINE_")) : r += e === "	" ? "\\t" : e, a++;
		}
		return a >= n.length && u("_A_JSON_EDITOR_REPAIR_STRING_CLOSED_"), a++, `${r}"`;
	}, g = {
		true: "true",
		True: "true",
		TRUE: "true",
		false: "false",
		False: "false",
		FALSE: "false",
		null: "null",
		None: "null",
		NULL: "null",
		undefined: "null",
		NaN: "null",
		Infinity: "null"
	};
	for (; a < n.length;) {
		let e = n[a];
		if (p(e)) {
			i += e, a++;
			continue;
		}
		if (n.startsWith("//", a) || n.startsWith("/*", a)) {
			let e = n.startsWith("//", a), t = e ? n.indexOf("\n", a) : n.indexOf("*/", a + 2);
			u("_A_JSON_EDITOR_REPAIR_COMMENT_"), a = t === -1 ? n.length : t + (e ? 0 : 2);
			continue;
		}
		if (e === "{" || e === "[") {
			d(), o.push(e), i += e, s = "open", a++;
			continue;
		}
		if (e === "}" || e === "]") {
			if (f(), !o.length) {
				u("_A_JSON_EDITOR_REPAIR_BRACKET_REMOVED_"), a++;
				continue;
			}
			let t = o[o.length - 1] === "{" ? "}" : "]";
			e !== t && u("_A_JSON_EDITOR_REPAIR_BRACKET_FIXED_"), o.pop(), i += t, s = "value", a++;
			continue;
		}
		if (e === ",") {
			f();
			let e = m(a + 1);
			s === "comma" || s === "open" || e === "}" || e === "]" || e === void 0 ? u("_A_JSON_EDITOR_REPAIR_COMMA_REMOVED_") : (i += ",", s = "comma"), a++;
			continue;
		}
		if (e === ":") {
			i += ":", s = "colon", a++;
			continue;
		}
		if (e === "\"" || e === "'" || e === "“" || e === "‘") {
			d(), i += h(), s = o[o.length - 1] === "{" && m(a) === ":" && s !== "colon" ? "key" : "value";
			continue;
		}
		let t = /^[+-]?(\d+\.?\d*|\.\d+)([eE][+-]?\d+)?/.exec(n.slice(a));
		if (t && /[\d.]/.test(e === "+" || e === "-" ? n[a + 1] : e)) {
			d();
			let e = t[0];
			e.startsWith("+") && (e = e.slice(1), u("_A_JSON_EDITOR_REPAIR_NUMBER_")), /^-?\./.test(e) && (e = e.replace(".", "0."), u("_A_JSON_EDITOR_REPAIR_NUMBER_")), /\.(?![\d])/.test(e) && (e = e.replace(/\.(?![\d])/, ""), u("_A_JSON_EDITOR_REPAIR_NUMBER_")), i += e, s = "value", a += t[0].length;
			continue;
		}
		let r = /^-?[A-Za-z_$][\w$-]*/.exec(n.slice(a));
		if (r) {
			d();
			let e = r[0];
			if (a += e.length, o[o.length - 1] === "{" && s !== "colon" && m(a) === ":") i += JSON.stringify(e), u("_A_JSON_EDITOR_REPAIR_KEY_QUOTES_"), s = "key";
			else if (e === "-Infinity" || Object.prototype.hasOwnProperty.call(g, e)) {
				let t = e === "-Infinity" ? "null" : g[e];
				t !== e && u("_A_JSON_EDITOR_REPAIR_CONSTANT_"), i += t, s = "value";
			} else {
				let t = /^[^,:}\]\n"]*/.exec(n.slice(a))[0].replace(/\s+$/, "");
				a += t.length, i += JSON.stringify(`${e}${t}`), u("_A_JSON_EDITOR_REPAIR_TEXT_QUOTES_"), s = "value";
			}
		} else u("_A_JSON_EDITOR_REPAIR_CHAR_REMOVED_"), a++;
	}
	f(), o.length && (u("_A_JSON_EDITOR_REPAIR_BRACKET_CLOSED_", n.length), i = i.replace(/\s*$/, ""), s === "comma" && (i = i.replace(/,$/, "")), i += o.reverse().map((e) => e === "{" ? "}" : "]").join("")), c && (i = `[${i.trim()}]`);
	let _ = e(i);
	return _.error ? {
		error: _.error,
		text: i,
		changes: r
	} : {
		text: i,
		value: _.value,
		changes: r
	};
}
//#endregion
export { t as repairJson };
