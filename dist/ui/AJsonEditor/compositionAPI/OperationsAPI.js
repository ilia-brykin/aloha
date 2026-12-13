import { formatJson as e } from "../utils/format.js";
import { getAt as t, getUniqueKey as n, insertAt as r, isAncestor as i, isContainer as a, matchesPattern as o, moveSibling as s, parsePointer as c, removeAt as l, renameAt as u, setAt as d, toDotPath as f, toPointer as p } from "../utils/jsonPointer.js";
import { convertType as m, getDefaultValue as h } from "../utils/types.js";
import { getSchemaAt as g } from "../utils/validate.js";
import { closeConfirm as ee, openConfirm as te } from "../../../compositionAPI/AConfirmAPI.js";
import { computed as _, ref as ne, shallowRef as v, toRef as y } from "vue";
import { cloneDeep as b, isArray as x, isPlainObject as S } from "lodash-es";
//#region src/ui/AJsonEditor/compositionAPI/OperationsAPI.js
function C(b, { announce: C = () => {}, commit: E = () => {}, document: D = v(void 0), getHooks: O = () => [], translate: k = (e) => e }) {
	let re = y(b, "allowedTypes"), ie = y(b, "lockedKeys"), A = y(b, "maxDepth"), ae = y(b, "readonlyPaths"), oe = y(b, "rootName"), j = ne(null), M = v(null), N = _(() => b.readonly || b.disabled), se = (e, t = []) => t.some((t) => {
		let n = c(t);
		return e.length >= n.length && o(e.slice(0, n.length), n);
	}), P = (e) => N.value || se(e, ae.value), F = (e) => !e.length || P(e) || (ie.value || []).some((t) => o(e, c(t))), I = (e) => !P(e) && b.allowAdd && a(t(D.value, e)) && (!A.value || e.length < A.value), L = (e) => e.length > 0 && I(e.slice(0, -1)), R = (e) => b.allowRemove && !F(e) && !P(e.slice(0, -1)), z = (e) => b.allowRename && !F(e) && S(t(D.value, e.slice(0, -1))), B = (e) => b.allowTypeChange && !P(e), V = (e) => b.allowMove && !F(e) && !P(e.slice(0, -1)), H = (e) => !P(e), U = _(() => re.value || [
		"string",
		"number",
		"boolean",
		"null",
		"object",
		"array"
	]), W = (e) => f(e, k(oe.value)), G = (e, t) => [...O("beforeChange"), ...e ? O(e) : []].reduce(async (e, t) => {
		let n = await e;
		if (!n) return null;
		let r = await t(n);
		return r === !1 ? null : (r !== void 0 && r !== !0 && (n.operation === "rename" ? n.newKey = r : n.value = r), n);
	}, Promise.resolve(t)), K = (e) => {
		O("afterChange").forEach((t) => t(e));
	}, q = (e, n, r = {}) => ({
		document: D.value,
		key: n[n.length - 1],
		oldValue: t(D.value, n),
		operation: e,
		parent: t(D.value, n.slice(0, -1)),
		path: p(n),
		tokens: n,
		...r
	}), J = (e, t, { label: n, announcement: r, mergeKey: i, focusTokens: a }) => {
		let o = {
			path: W(a || e.tokens),
			...e.labelExtra
		};
		return E(t, {
			label: n,
			extra: o,
			mergeKey: i
		}), C(k(r || n, o)), K({
			...e,
			document: t
		}), a || e.tokens;
	}, ce = async (e, t, { mergeKey: n } = {}) => {
		if (!H(e)) return null;
		let r = await G("beforeSet", q("set", e, { value: t }));
		return r ? J(r, d(D.value, e, r.value), {
			label: "_A_JSON_EDITOR_HISTORY_SET_",
			mergeKey: n ? `set:${p(e)}` : void 0
		}) : null;
	}, le = (e) => {
		let t = [].concat(g(b.schema, e)?.type || [])[0];
		return h(t === "integer" ? "number" : t || "string");
	}, ue = (e, t) => Object.keys(g(b.schema, e)?.properties || {}).find((e) => !(e in t)) || n(t, k("_A_JSON_EDITOR_NEW_KEY_")), de = async (e, { position: i = "end", value: a, key: o } = {}) => {
		let s = i === "end" || i === "start", c = s ? e : e.slice(0, -1);
		if (!(s ? I(e) : L(e))) return null;
		let l = t(D.value, c), u = x(l) ? void 0 : o === void 0 ? ue(c, l) : n(l, o), d;
		x(l) && (d = i === "start" ? 0 : i === "before" ? e[e.length - 1] : i === "after" ? e[e.length - 1] + 1 : l.length);
		let f = [...c, x(l) ? d : u], p = await G("beforeAdd", q("add", f, {
			oldValue: void 0,
			value: a === void 0 ? le(f) : a
		}));
		if (!p) return null;
		let m = {};
		x(l) || (i === "before" ? m.beforeKey = e[e.length - 1] : i === "after" ? m.afterKey = e[e.length - 1] : i === "start" && (m.beforeKey = Object.keys(l)[0]));
		let h = r(D.value, c, {
			key: u,
			value: p.value,
			index: d,
			...m
		});
		return J(p, h, {
			label: "_A_JSON_EDITOR_HISTORY_ADD_",
			focusTokens: f
		});
	}, Y = (e) => (globalThis.document.fullscreenElement && globalThis.document.exitFullscreen?.(), new Promise((t) => {
		te({
			headerText: "_A_JSON_EDITOR_CONFIRM_REMOVE_HEADER_",
			bodyHtml: e,
			save: () => {
				ee(), t(!0);
			},
			close: () => t(!1)
		});
	})), fe = (e) => {
		let n = t(D.value, e);
		return b.confirmRemove === !0 || b.confirmRemove === "containers" && a(n) ? Y(k("_A_JSON_EDITOR_CONFIRM_REMOVE_BODY_", { path: W(e) })) : !0;
	}, X = async (e) => {
		if (!R(e) || !await fe(e)) return null;
		let n = await G("beforeRemove", q("remove", e));
		if (!n) return null;
		let r = e.slice(0, -1), i = t(D.value, r), a = x(i) ? i.map((e, t) => t) : Object.keys(i), o = a.indexOf(e[e.length - 1]), s = r;
		a.length > 1 && (s = x(i) ? [...r, Math.min(o, a.length - 2)] : [...r, a[o + 1] ?? a[o - 1]]), j.value = { path: W(e) };
		let c = { path: W(e) };
		return E(l(D.value, e), {
			label: "_A_JSON_EDITOR_HISTORY_REMOVE_",
			extra: c
		}), C(k("_A_JSON_EDITOR_ANNOUNCE_REMOVED_", c)), K({
			...n,
			document: D.value
		}), s;
	}, pe = async (e, n) => {
		let r = `${n}`, i = e[e.length - 1];
		if (!z(e) || r === i) return { tokens: null };
		let a = t(D.value, e.slice(0, -1));
		if (!r) return { error: "_A_JSON_EDITOR_ERROR_KEY_EMPTY_" };
		if (r in a) return {
			error: "_A_JSON_EDITOR_ERROR_KEY_EXISTS_",
			extra: { key: r }
		};
		let o = await G("beforeRename", q("rename", e, { newKey: r }));
		if (!o) return { tokens: null };
		let s = [...e.slice(0, -1), `${o.newKey}`];
		return o.labelExtra = {
			from: i,
			to: o.newKey
		}, { tokens: J(o, u(D.value, e, `${o.newKey}`), {
			label: "_A_JSON_EDITOR_HISTORY_RENAME_",
			focusTokens: s
		}) };
	}, me = async (e, n) => {
		if (!B(e) || !U.value.includes(n)) return null;
		let r = t(D.value, e), i = await G("beforeTypeChange", q("type", e, {
			value: m(r, n),
			type: n
		}));
		return i ? (i.labelExtra = { type: k(`_A_JSON_EDITOR_TYPE_${n.toUpperCase()}_`) }, J(i, d(D.value, e, i.value), { label: "_A_JSON_EDITOR_HISTORY_TYPE_" })) : null;
	}, he = (e) => {
		if (!L(e)) return null;
		let n = t(D.value, e);
		return de(e, {
			position: "after",
			value: w(n),
			key: e[e.length - 1]
		});
	}, Z = async (e, t) => {
		if (!V(e)) return null;
		let n = s(D.value, e, t);
		if (n.document === D.value) return null;
		let r = await G("beforeMove", q("move", e, { direction: t }));
		return r ? J(r, n.document, {
			label: "_A_JSON_EDITOR_HISTORY_MOVE_",
			focusTokens: n.tokens
		}) : null;
	}, ge = async (e, o) => {
		if (!V(e) || !o.length || i(e, o) || p(e) === p(o) || !L(o)) return null;
		let s = t(D.value, e), c = await G("beforeMove", q("move", e, { target: p(o) }));
		if (!c) return null;
		let u = o, d = e.slice(0, -1), f = o.slice(0, -1);
		p(d) === p(f) && x(t(D.value, d)) && e[e.length - 1] < o[o.length - 1] && (u = [...f, o[o.length - 1] - 1]);
		let m = l(D.value, e), h = t(m, f);
		if (!a(h)) return null;
		let g = x(h) ? void 0 : n(h, `${e[e.length - 1]}`);
		m = r(m, f, x(h) ? {
			value: s,
			index: u[u.length - 1]
		} : {
			key: g,
			value: s,
			beforeKey: u[u.length - 1]
		});
		let ee = [...f, x(h) ? u[u.length - 1] : g];
		return J(c, m, {
			label: "_A_JSON_EDITOR_HISTORY_MOVE_",
			focusTokens: ee
		});
	}, _e = async (e, n = "asc") => {
		let r = t(D.value, e);
		if (!S(r) || P(e)) return null;
		let i = Object.keys(r).sort((e, t) => e.localeCompare(t));
		n === "desc" && i.reverse();
		let a = await G("beforeSet", q("sort", e, { value: Object.fromEntries(i.map((e) => [e, r[e]])) }));
		return a ? J(a, d(D.value, e, a.value), { label: "_A_JSON_EDITOR_HISTORY_SORT_" }) : null;
	}, Q = (e, n) => {
		let r = Math.min(e.length, n.length);
		for (let i = 0; i < r; i++) if (`${e[i]}` != `${n[i]}`) {
			let r = t(D.value, e.slice(0, i));
			if (x(r)) return e[i] - n[i];
			let a = Object.keys(r || {});
			return a.indexOf(e[i]) - a.indexOf(n[i]);
		}
		return e.length - n.length;
	}, ve = (e) => t(D.value, e.slice(0, -1)) !== void 0 && e[e.length - 1] in (t(D.value, e.slice(0, -1)) || {}), $ = (e) => {
		let t = e.filter((e) => e.length && ve(e));
		return t.filter((e) => !t.some((t) => i(t, e))).sort(Q);
	}, ye = async (e) => {
		let n = $(e).filter(R);
		if (!n.length) return null;
		if (n.length === 1) return X(n[0]);
		if ((b.confirmRemove === !0 || b.confirmRemove === "containers" && n.some((e) => a(t(D.value, e)))) && !await Y(k("_A_JSON_EDITOR_CONFIRM_REMOVE_MANY_BODY_", { count: n.length }))) return null;
		let r = await n.reduce(async (e, t) => {
			let n = await e;
			return await G("beforeRemove", q("remove", t)) ? [...n, t] : n;
		}, Promise.resolve([]));
		if (!r.length) return null;
		let i = r.slice().reverse().reduce((e, t) => l(e, t), D.value), o = { count: r.length };
		return j.value = { path: r.slice(0, 3).map(W).join(", ") + (r.length > 3 ? ", …" : "") }, E(i, {
			label: "_A_JSON_EDITOR_HISTORY_REMOVE_MANY_",
			extra: o
		}), C(k("_A_JSON_EDITOR_ANNOUNCE_REMOVED_MANY_", o)), r.forEach((e) => K({
			...q("remove", e),
			document: i
		})), r[0].slice(0, -1);
	}, be = async (e) => {
		let n = e.slice().sort((e, t) => Q(t.tokens, e.tokens)), r = 0, i = await n.reduce(async (e, n) => {
			let i = await e, a = { tokens: n.tokens };
			if ("value" in n) {
				let e = H(n.tokens) && await G("beforeSet", q("set", n.tokens, { value: n.value }));
				e ? a.value = e.value : r++;
			}
			if ("newKey" in n) {
				let e = t(D.value, n.tokens.slice(0, -1)), i = S(e) && !Object.prototype.hasOwnProperty.call(e, n.newKey) && z(n.tokens) && await G("beforeRename", q("rename", n.tokens, { newKey: n.newKey }));
				i && i.newKey !== n.tokens[n.tokens.length - 1] ? a.newKey = `${i.newKey}` : r++;
			}
			return "value" in a || "newKey" in a ? [...i, a] : i;
		}, Promise.resolve([]));
		if (!i.length) return C(k("_A_JSON_EDITOR_ANNOUNCE_REPLACED_", {
			count: 0,
			skipped: r
		})), {
			count: 0,
			skipped: r
		};
		let a = D.value, o = 0, s = i.reduce((e, n) => {
			let i = e;
			return "value" in n && (i = d(i, n.tokens, n.value), o++), "newKey" in n && (Object.prototype.hasOwnProperty.call(t(i, n.tokens.slice(0, -1)), n.newKey) ? r++ : (i = u(i, n.tokens, n.newKey), o += "value" in n ? 0 : 1)), i;
		}, a), c = {
			count: o,
			skipped: r
		};
		return E(s, {
			label: "_A_JSON_EDITOR_HISTORY_REPLACE_",
			extra: c
		}), C(k(r ? "_A_JSON_EDITOR_ANNOUNCE_REPLACED_SKIPPED_" : "_A_JSON_EDITOR_ANNOUNCE_REPLACED_", c)), K({
			operation: "replace",
			document: s,
			oldDocument: a,
			changes: i
		}), c;
	}, xe = async (e, t) => {
		let n = $(e);
		if (n.length < 2) return n.length ? Z(n[0], t) : null;
		let r = p(n[0].slice(0, -1));
		if (n.some((e) => p(e.slice(0, -1)) !== r || !V(e))) return null;
		let i = t < 0 ? n : n.slice().reverse(), a = D.value, o = [];
		for (let e of i) {
			let n = s(a, e, t);
			if (n.document === a) return null;
			a = n.document, o.push(n.tokens);
		}
		let c = await G("beforeMove", q("move", n[0], {
			direction: t,
			paths: n.map(p)
		}));
		if (!c) return null;
		let l = { count: n.length };
		return E(a, {
			label: "_A_JSON_EDITOR_HISTORY_MOVE_MANY_",
			extra: l
		}), C(k("_A_JSON_EDITOR_HISTORY_MOVE_MANY_", l)), K({
			...c,
			document: a
		}), t < 0 ? o : o.slice().reverse();
	}, Se = (n, { cut: r = !1 } = {}) => {
		let i = $(n);
		if (!i.length) return null;
		M.value = { items: i.map((e) => ({
			key: e[e.length - 1],
			value: t(D.value, e)
		})) };
		let a = M.value.items.map((e) => e.value);
		return T(e(a.length === 1 ? a[0] : a)), C(i.length === 1 ? k("_A_JSON_EDITOR_ANNOUNCE_COPIED_", { path: W(i[0]) }) : k("_A_JSON_EDITOR_ANNOUNCE_COPIED_MANY_", { count: i.length })), r ? i.length === 1 ? X(i[0]) : ye(i) : null;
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
			let n = O("loadChildren");
			if (!n.length) return;
			let r = await n[0]({
				path: p(e),
				tokens: e,
				value: t(D.value, e),
				document: D.value
			});
			r !== void 0 && E(d(D.value, e, r), {
				label: "_A_JSON_EDITOR_HISTORY_LOAD_",
				extra: { path: W(e) }
			});
		},
		move: Z,
		moveBefore: ge,
		moveMany: xe,
		paste: async (e, { isExpanded: i = !1 } = {}) => {
			let o = M.value?.items || [];
			if (!o.length) return null;
			let s = t(D.value, e), c = a(s) && (i || !e.length);
			if (!(c ? I(e) : L(e))) return null;
			let l = c ? e : e.slice(0, -1), u = {
				document: D.value,
				lastTokens: null,
				afterKey: c ? void 0 : e[e.length - 1],
				count: 0
			}, d = await o.reduce(async (e, i) => {
				let a = await e, o = t(a.document, l), s = x(o) ? void 0 : n(o, Number.isInteger(i.key) ? k("_A_JSON_EDITOR_NEW_KEY_") : `${i.key}`), c;
				x(o) && (c = a.afterKey === void 0 ? o.length : a.afterKey + 1);
				let u = [...l, x(o) ? c : s], d = await G("beforeAdd", {
					...q("add", u),
					document: a.document,
					oldValue: void 0,
					value: w(i.value)
				});
				return d ? {
					document: r(a.document, l, x(o) ? {
						value: d.value,
						index: c
					} : {
						key: s,
						value: d.value,
						afterKey: a.afterKey
					}),
					lastTokens: u,
					afterKey: x(o) ? c : s,
					count: a.count + 1
				} : a;
			}, Promise.resolve(u));
			if (!d.count) return null;
			let f = {
				count: d.count,
				path: W(l)
			};
			return E(d.document, {
				label: "_A_JSON_EDITOR_HISTORY_PASTE_",
				extra: f
			}), C(k("_A_JSON_EDITOR_HISTORY_PASTE_", f)), K({
				operation: "paste",
				path: p(l),
				tokens: l,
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
		runAction: async (e, n) => {
			let r = await e.run({
				value: t(D.value, n),
				path: p(n),
				tokens: n,
				document: D.value
			});
			if (r === void 0) return null;
			let i = await G("beforeSet", q("action", n, {
				value: r,
				action: e.id
			}));
			return i ? (i.labelExtra = { action: k(e.label) }, J(i, d(D.value, n, i.value), { label: "_A_JSON_EDITOR_HISTORY_ACTION_" })) : null;
		},
		setValue: ce,
		sortKeys: _e,
		typesAllowed: U
	};
}
function w(e) {
	return b(e);
}
function T(e) {
	try {
		navigator.clipboard?.writeText?.(e)?.catch?.(() => {});
	} catch {}
}
//#endregion
export { C as default, T as writeClipboardText };
