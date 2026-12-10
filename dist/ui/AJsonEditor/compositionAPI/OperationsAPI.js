import { closeConfirm as e, openConfirm as t } from "../../../compositionAPI/AConfirmAPI.js";
import { convertType as n, getDefaultValue as r } from "../utils/types.js";
import { formatJson as i } from "../utils/format.js";
import { getAt as a, getUniqueKey as o, insertAt as s, isAncestor as c, isContainer as l, matchesPattern as u, moveSibling as d, parsePointer as f, removeAt as p, renameAt as m, setAt as h, toDotPath as ee, toPointer as g } from "../utils/jsonPointer.js";
import { getSchemaAt as _ } from "../utils/validate.js";
import { computed as v, ref as te, shallowRef as y, toRef as b } from "vue";
import { cloneDeep as x, isArray as S, isPlainObject as C } from "lodash-es";
// src/ui/AJsonEditor/compositionAPI/OperationsAPI.js
function w(x, { announce: w = () => {}, commit: E = () => {}, document: D = y(void 0), getHooks: O = () => [], translate: k = (e) => e }) {
	let re = b(x, "allowedTypes"), ie = b(x, "lockedKeys"), A = b(x, "maxDepth"), ae = b(x, "readonlyPaths"), oe = b(x, "rootName"), j = te(null), M = y(null), N = v(() => x.readonly || x.disabled), se = (e, t = []) => t.some((t) => {
		let n = f(t);
		return e.length >= n.length && u(e.slice(0, n.length), n);
	}), P = (e) => N.value || se(e, ae.value), F = (e) => !e.length || P(e) || (ie.value || []).some((t) => u(e, f(t))), I = (e) => !P(e) && x.allowAdd && l(a(D.value, e)) && (!A.value || e.length < A.value), L = (e) => e.length > 0 && I(e.slice(0, -1)), R = (e) => x.allowRemove && !F(e) && !P(e.slice(0, -1)), z = (e) => x.allowRename && !F(e) && C(a(D.value, e.slice(0, -1))), B = (e) => x.allowTypeChange && !P(e), V = (e) => x.allowMove && !F(e) && !P(e.slice(0, -1)), H = (e) => !P(e), U = v(() => re.value || [
		"string",
		"number",
		"boolean",
		"null",
		"object",
		"array"
	]), W = (e) => ee(e, k(oe.value)), G = (e, t) => [...O("beforeChange"), ...e ? O(e) : []].reduce(async (e, t) => {
		let n = await e;
		if (!n) return null;
		let r = await t(n);
		return r === !1 ? null : (r !== void 0 && r !== !0 && (n.operation === "rename" ? n.newKey = r : n.value = r), n);
	}, Promise.resolve(t)), K = (e) => {
		O("afterChange").forEach((t) => t(e));
	}, q = (e, t, n = {}) => ({
		document: D.value,
		key: t[t.length - 1],
		oldValue: a(D.value, t),
		operation: e,
		parent: a(D.value, t.slice(0, -1)),
		path: g(t),
		tokens: t,
		...n
	}), J = (e, t, { label: n, announcement: r, mergeKey: i, focusTokens: a }) => {
		let o = {
			path: W(a || e.tokens),
			...e.labelExtra
		};
		return E(t, {
			label: n,
			extra: o,
			mergeKey: i
		}), w(k(r || n, o)), K({
			...e,
			document: t
		}), a || e.tokens;
	}, ce = async (e, t, { mergeKey: n } = {}) => {
		if (!H(e)) return null;
		let r = await G("beforeSet", q("set", e, { value: t }));
		return r ? J(r, h(D.value, e, r.value), {
			label: "_A_JSON_EDITOR_HISTORY_SET_",
			mergeKey: n ? `set:${g(e)}` : void 0
		}) : null;
	}, le = (e) => {
		let t = [].concat(_(x.schema, e)?.type || [])[0];
		return r(t === "integer" ? "number" : t || "string");
	}, ue = (e, t) => Object.keys(_(x.schema, e)?.properties || {}).find((e) => !(e in t)) || o(t, k("_A_JSON_EDITOR_NEW_KEY_")), de = async (e, { position: t = "end", value: n, key: r } = {}) => {
		let i = t === "end" || t === "start", c = i ? e : e.slice(0, -1);
		if (!(i ? I(e) : L(e))) return null;
		let l = a(D.value, c), u = S(l) ? void 0 : r === void 0 ? ue(c, l) : o(l, r), d;
		S(l) && (d = t === "start" ? 0 : t === "before" ? e[e.length - 1] : t === "after" ? e[e.length - 1] + 1 : l.length);
		let f = [...c, S(l) ? d : u], p = await G("beforeAdd", q("add", f, {
			oldValue: void 0,
			value: n === void 0 ? le(f) : n
		}));
		if (!p) return null;
		let m = {};
		S(l) || (t === "before" ? m.beforeKey = e[e.length - 1] : t === "after" ? m.afterKey = e[e.length - 1] : t === "start" && (m.beforeKey = Object.keys(l)[0]));
		let h = s(D.value, c, {
			key: u,
			value: p.value,
			index: d,
			...m
		});
		return J(p, h, {
			label: "_A_JSON_EDITOR_HISTORY_ADD_",
			focusTokens: f
		});
	}, Y = (n) => (globalThis.document.fullscreenElement && globalThis.document.exitFullscreen?.(), new Promise((r) => {
		t({
			headerText: "_A_JSON_EDITOR_CONFIRM_REMOVE_HEADER_",
			bodyHtml: n,
			save: () => {
				e(), r(!0);
			},
			close: () => r(!1)
		});
	})), fe = (e) => {
		let t = a(D.value, e);
		return x.confirmRemove === !0 || x.confirmRemove === "containers" && l(t) ? Y(k("_A_JSON_EDITOR_CONFIRM_REMOVE_BODY_", { path: W(e) })) : !0;
	}, X = async (e) => {
		if (!R(e) || !await fe(e)) return null;
		let t = await G("beforeRemove", q("remove", e));
		if (!t) return null;
		let n = e.slice(0, -1), r = a(D.value, n), i = S(r) ? r.map((e, t) => t) : Object.keys(r), o = i.indexOf(e[e.length - 1]), s = n;
		i.length > 1 && (s = S(r) ? [...n, Math.min(o, i.length - 2)] : [...n, i[o + 1] ?? i[o - 1]]), j.value = { path: W(e) };
		let c = { path: W(e) };
		return E(p(D.value, e), {
			label: "_A_JSON_EDITOR_HISTORY_REMOVE_",
			extra: c
		}), w(k("_A_JSON_EDITOR_ANNOUNCE_REMOVED_", c)), K({
			...t,
			document: D.value
		}), s;
	}, pe = async (e, t) => {
		let n = `${t}`, r = e[e.length - 1];
		if (!z(e) || n === r) return { tokens: null };
		let i = a(D.value, e.slice(0, -1));
		if (!n) return { error: "_A_JSON_EDITOR_ERROR_KEY_EMPTY_" };
		if (n in i) return {
			error: "_A_JSON_EDITOR_ERROR_KEY_EXISTS_",
			extra: { key: n }
		};
		let o = await G("beforeRename", q("rename", e, { newKey: n }));
		if (!o) return { tokens: null };
		let s = [...e.slice(0, -1), `${o.newKey}`];
		return o.labelExtra = {
			from: r,
			to: o.newKey
		}, { tokens: J(o, m(D.value, e, `${o.newKey}`), {
			label: "_A_JSON_EDITOR_HISTORY_RENAME_",
			focusTokens: s
		}) };
	}, me = async (e, t) => {
		if (!B(e) || !U.value.includes(t)) return null;
		let r = a(D.value, e), i = await G("beforeTypeChange", q("type", e, {
			value: n(r, t),
			type: t
		}));
		return i ? (i.labelExtra = { type: k(`_A_JSON_EDITOR_TYPE_${t.toUpperCase()}_`) }, J(i, h(D.value, e, i.value), { label: "_A_JSON_EDITOR_HISTORY_TYPE_" })) : null;
	}, he = (e) => {
		if (!L(e)) return null;
		let t = a(D.value, e);
		return de(e, {
			position: "after",
			value: T(t),
			key: e[e.length - 1]
		});
	}, Z = async (e, t) => {
		if (!V(e)) return null;
		let n = d(D.value, e, t);
		if (n.document === D.value) return null;
		let r = await G("beforeMove", q("move", e, { direction: t }));
		return r ? J(r, n.document, {
			label: "_A_JSON_EDITOR_HISTORY_MOVE_",
			focusTokens: n.tokens
		}) : null;
	}, ge = async (e, t) => {
		if (!V(e) || !t.length || c(e, t) || g(e) === g(t) || !L(t)) return null;
		let n = a(D.value, e), r = await G("beforeMove", q("move", e, { target: g(t) }));
		if (!r) return null;
		let i = t, u = e.slice(0, -1), d = t.slice(0, -1);
		g(u) === g(d) && S(a(D.value, u)) && e[e.length - 1] < t[t.length - 1] && (i = [...d, t[t.length - 1] - 1]);
		let f = p(D.value, e), m = a(f, d);
		if (!l(m)) return null;
		let h = S(m) ? void 0 : o(m, `${e[e.length - 1]}`);
		f = s(f, d, S(m) ? {
			value: n,
			index: i[i.length - 1]
		} : {
			key: h,
			value: n,
			beforeKey: i[i.length - 1]
		});
		let ee = [...d, S(m) ? i[i.length - 1] : h];
		return J(r, f, {
			label: "_A_JSON_EDITOR_HISTORY_MOVE_",
			focusTokens: ee
		});
	}, _e = async (e, t = "asc") => {
		let n = a(D.value, e);
		if (!C(n) || P(e)) return null;
		let r = Object.keys(n).sort((e, t) => e.localeCompare(t));
		t === "desc" && r.reverse();
		let i = await G("beforeSet", q("sort", e, { value: Object.fromEntries(r.map((e) => [e, n[e]])) }));
		return i ? J(i, h(D.value, e, i.value), { label: "_A_JSON_EDITOR_HISTORY_SORT_" }) : null;
	}, Q = (e, t) => {
		let n = Math.min(e.length, t.length);
		for (let r = 0; r < n; r++) if (`${e[r]}` != `${t[r]}`) {
			let n = a(D.value, e.slice(0, r));
			if (S(n)) return e[r] - t[r];
			let i = Object.keys(n || {});
			return i.indexOf(e[r]) - i.indexOf(t[r]);
		}
		return e.length - t.length;
	}, ve = (e) => a(D.value, e.slice(0, -1)) !== void 0 && e[e.length - 1] in (a(D.value, e.slice(0, -1)) || {}), $ = (e) => {
		let t = e.filter((e) => e.length && ve(e));
		return t.filter((e) => !t.some((t) => c(t, e))).sort(Q);
	}, ye = async (e) => {
		let t = $(e).filter(R);
		if (!t.length) return null;
		if (t.length === 1) return X(t[0]);
		if ((x.confirmRemove === !0 || x.confirmRemove === "containers" && t.some((e) => l(a(D.value, e)))) && !await Y(k("_A_JSON_EDITOR_CONFIRM_REMOVE_MANY_BODY_", { count: t.length }))) return null;
		let n = await t.reduce(async (e, t) => {
			let n = await e;
			return await G("beforeRemove", q("remove", t)) ? [...n, t] : n;
		}, Promise.resolve([]));
		if (!n.length) return null;
		let r = n.slice().reverse().reduce((e, t) => p(e, t), D.value), i = { count: n.length };
		return j.value = { path: n.slice(0, 3).map(W).join(", ") + (n.length > 3 ? ", …" : "") }, E(r, {
			label: "_A_JSON_EDITOR_HISTORY_REMOVE_MANY_",
			extra: i
		}), w(k("_A_JSON_EDITOR_ANNOUNCE_REMOVED_MANY_", i)), n.forEach((e) => K({
			...q("remove", e),
			document: r
		})), n[0].slice(0, -1);
	}, be = async (e) => {
		let t = e.slice().sort((e, t) => Q(t.tokens, e.tokens)), n = 0, r = await t.reduce(async (e, t) => {
			let r = await e, i = { tokens: t.tokens };
			if ("value" in t) {
				let e = H(t.tokens) && await G("beforeSet", q("set", t.tokens, { value: t.value }));
				e ? i.value = e.value : n++;
			}
			if ("newKey" in t) {
				let e = a(D.value, t.tokens.slice(0, -1)), r = C(e) && !Object.prototype.hasOwnProperty.call(e, t.newKey) && z(t.tokens) && await G("beforeRename", q("rename", t.tokens, { newKey: t.newKey }));
				r && r.newKey !== t.tokens[t.tokens.length - 1] ? i.newKey = `${r.newKey}` : n++;
			}
			return "value" in i || "newKey" in i ? [...r, i] : r;
		}, Promise.resolve([]));
		if (!r.length) return w(k("_A_JSON_EDITOR_ANNOUNCE_REPLACED_", {
			count: 0,
			skipped: n
		})), {
			count: 0,
			skipped: n
		};
		let i = D.value, o = 0, s = r.reduce((e, t) => {
			let r = e;
			return "value" in t && (r = h(r, t.tokens, t.value), o++), "newKey" in t && (Object.prototype.hasOwnProperty.call(a(r, t.tokens.slice(0, -1)), t.newKey) ? n++ : (r = m(r, t.tokens, t.newKey), o += "value" in t ? 0 : 1)), r;
		}, i), c = {
			count: o,
			skipped: n
		};
		return E(s, {
			label: "_A_JSON_EDITOR_HISTORY_REPLACE_",
			extra: c
		}), w(k(n ? "_A_JSON_EDITOR_ANNOUNCE_REPLACED_SKIPPED_" : "_A_JSON_EDITOR_ANNOUNCE_REPLACED_", c)), K({
			operation: "replace",
			document: s,
			oldDocument: i,
			changes: r
		}), c;
	}, xe = async (e, t) => {
		let n = $(e);
		if (n.length < 2) return n.length ? Z(n[0], t) : null;
		let r = g(n[0].slice(0, -1));
		if (n.some((e) => g(e.slice(0, -1)) !== r || !V(e))) return null;
		let i = t < 0 ? n : n.slice().reverse(), a = D.value, o = [];
		for (let e of i) {
			let n = d(a, e, t);
			if (n.document === a) return null;
			a = n.document, o.push(n.tokens);
		}
		let s = await G("beforeMove", q("move", n[0], {
			direction: t,
			paths: n.map(g)
		}));
		if (!s) return null;
		let c = { count: n.length };
		return E(a, {
			label: "_A_JSON_EDITOR_HISTORY_MOVE_MANY_",
			extra: c
		}), w(k("_A_JSON_EDITOR_HISTORY_MOVE_MANY_", c)), K({
			...s,
			document: a
		}), t < 0 ? o : o.slice().reverse();
	}, Se = (e, { cut: t = !1 } = {}) => {
		let n = $(e);
		if (!n.length) return null;
		M.value = { items: n.map((e) => ({
			key: e[e.length - 1],
			value: a(D.value, e)
		})) };
		let r = M.value.items.map((e) => e.value);
		return ne(i(r.length === 1 ? r[0] : r)), w(n.length === 1 ? k("_A_JSON_EDITOR_ANNOUNCE_COPIED_", { path: W(n[0]) }) : k("_A_JSON_EDITOR_ANNOUNCE_COPIED_MANY_", { count: n.length })), t ? n.length === 1 ? X(n[0]) : ye(n) : null;
	};
	return {
		add: de,
		canAddInside: I,
		canAddSibling: L,
		canChangeType: B,
		canEditValue: H,
		canMove: V,
		canRemove: R,
		canRename: z,
		changeType: me,
		clipboard: M,
		copyNode: (e, t) => Se([e], t),
		copyNodes: Se,
		duplicate: he,
		isReadonly: P,
		isReadonlyAll: N,
		lastRemoved: j,
		loadChildren: async (e) => {
			let t = O("loadChildren");
			if (!t.length) return;
			let n = await t[0]({
				path: g(e),
				tokens: e,
				value: a(D.value, e),
				document: D.value
			});
			n !== void 0 && E(h(D.value, e, n), {
				label: "_A_JSON_EDITOR_HISTORY_LOAD_",
				extra: { path: W(e) }
			});
		},
		move: Z,
		moveBefore: ge,
		moveMany: xe,
		paste: async (e, { isExpanded: t = !1 } = {}) => {
			let n = M.value?.items || [];
			if (!n.length) return null;
			let r = a(D.value, e), i = l(r) && (t || !e.length);
			if (!(i ? I(e) : L(e))) return null;
			let c = i ? e : e.slice(0, -1), u = {
				document: D.value,
				lastTokens: null,
				afterKey: i ? void 0 : e[e.length - 1],
				count: 0
			}, d = await n.reduce(async (e, t) => {
				let n = await e, r = a(n.document, c), i = S(r) ? void 0 : o(r, Number.isInteger(t.key) ? k("_A_JSON_EDITOR_NEW_KEY_") : `${t.key}`), l;
				S(r) && (l = n.afterKey === void 0 ? r.length : n.afterKey + 1);
				let u = [...c, S(r) ? l : i], d = await G("beforeAdd", {
					...q("add", u),
					document: n.document,
					oldValue: void 0,
					value: T(t.value)
				});
				return d ? {
					document: s(n.document, c, S(r) ? {
						value: d.value,
						index: l
					} : {
						key: i,
						value: d.value,
						afterKey: n.afterKey
					}),
					lastTokens: u,
					afterKey: S(r) ? l : i,
					count: n.count + 1
				} : n;
			}, Promise.resolve(u));
			if (!d.count) return null;
			let f = {
				count: d.count,
				path: W(c)
			};
			return E(d.document, {
				label: "_A_JSON_EDITOR_HISTORY_PASTE_",
				extra: f
			}), w(k("_A_JSON_EDITOR_HISTORY_PASTE_", f)), K({
				operation: "paste",
				path: g(c),
				tokens: c,
				document: D.value
			}), d.lastTokens;
		},
		pathText: W,
		remove: X,
		removeMany: ye,
		replaceMany: be,
		rename: pe,
		replaceDocument: (e, { label: t = "_A_JSON_EDITOR_HISTORY_CODE_", mergeKey: n, extra: r } = {}) => {
			E(e, {
				label: t,
				mergeKey: n,
				extra: r
			});
		},
		runAction: async (e, t) => {
			let n = await e.run({
				value: a(D.value, t),
				path: g(t),
				tokens: t,
				document: D.value
			});
			if (n === void 0) return null;
			let r = await G("beforeSet", q("action", t, {
				value: n,
				action: e.id
			}));
			return r ? (r.labelExtra = { action: k(e.label) }, J(r, h(D.value, t, r.value), { label: "_A_JSON_EDITOR_HISTORY_ACTION_" })) : null;
		},
		setValue: ce,
		sortKeys: _e,
		typesAllowed: U
	};
}
function T(e) {
	return x(e);
}
function ne(e) {
	try {
		navigator.clipboard?.writeText?.(e)?.catch?.(() => {});
	} catch {}
}
export { w as default, ne as writeClipboardText };
