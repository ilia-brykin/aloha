import { toPointer as e, walk as t } from "../utils/jsonPointer.js";
import { getAncestorPointers as n } from "../utils/flatten.js";
import { computed as r, ref as i, toRef as a, watch as o } from "vue";
import { escapeRegExp as s, isArray as c, isPlainObject as l } from "lodash-es";
//#region src/ui/AJsonEditor/compositionAPI/SearchAPI.js
function u(u, { document: d = i(void 0) }) {
	let f = a(u, "searchIn"), p = a(u, "searchCaseSensitive"), m = a(u, "searchRegex"), h = a(u, "searchFilter"), g = i(""), _ = i({
		caseSensitive: p.value,
		filter: h.value,
		regex: m.value,
		searchIn: f.value
	}), v = i(-1), y = r(() => {
		let e = g.value;
		if (!e) return null;
		let t = _.value.caseSensitive ? "g" : "gi";
		try {
			return new RegExp(_.value.regex ? e : s(e), t);
		} catch {
			return null;
		}
	}), b = r(() => !!g.value && _.value.regex && !y.value), x = (e) => y.value ? (y.value.lastIndex = 0, y.value.test(`${e}`)) : !1, S = r(() => {
		if (!y.value || d.value === void 0) return [];
		let n = [], r = _.value.searchIn !== "values", i = _.value.searchIn !== "keys";
		return t(d.value, (t, a) => {
			if (!a.length) return;
			let o = a[a.length - 1], s = !c(t) && !l(t), u = r && !Number.isInteger(o) && x(o), d = i && s && x(t === null ? "null" : t);
			(u || d) && n.push({
				pointer: e(a),
				tokens: a,
				inKey: u,
				inValue: d,
				value: t
			});
		}), n;
	}), C = r(() => {
		if (!_.value.filter || !y.value) return null;
		let e = /* @__PURE__ */ new Set([""]);
		return S.value.forEach((t) => {
			e.add(t.pointer), n(t.tokens).forEach((t) => e.add(t));
		}), e;
	}), w = "";
	o(S, () => {
		let e = JSON.stringify([g.value, _.value]), t = e !== w;
		w = e;
		let n = S.value.length;
		v.value = n ? t ? 0 : Math.min(Math.max(v.value, 0), n - 1) : -1;
	});
	let T = (e, t) => (y.value.lastIndex = 0, _.value.regex ? e.replace(y.value, t) : e.replace(y.value, () => t));
	return {
		currentIndex: v,
		currentMatch: r(() => S.value[v.value] || null),
		filterSet: C,
		getHighlightParts: (e) => {
			let t = `${e}`;
			if (!y.value || !t) return [{ text: t }];
			let n = [], r = 0;
			y.value.lastIndex = 0;
			for (let e of t.matchAll(y.value)) {
				if (!e[0]) break;
				e.index > r && n.push({ text: t.slice(r, e.index) }), n.push({
					text: e[0],
					isMatch: !0
				}), r = e.index + e[0].length;
			}
			return r < t.length && n.push({ text: t.slice(r) }), n;
		},
		getReplacements: (e, { all: t = !1 } = {}) => y.value ? (t ? S.value : [S.value[v.value]].filter(Boolean)).map((t) => {
			let n = { tokens: t.tokens };
			if (t.inValue && typeof t.value == "string") {
				let r = T(t.value, e);
				r !== t.value && (n.value = r);
			}
			if (t.inKey) {
				let r = t.tokens[t.tokens.length - 1], i = T(r, e);
				i !== r && (n.newKey = i);
			}
			return n;
		}).filter((e) => "value" in e || "newKey" in e) : [],
		isRegexInvalid: b,
		matches: S,
		moveMatch: (e) => {
			let t = S.value.length;
			return t ? (v.value = (v.value + e + t) % t, S.value[v.value]) : null;
		},
		query: g,
		searchOptions: _
	};
}
//#endregion
export { u as default };
