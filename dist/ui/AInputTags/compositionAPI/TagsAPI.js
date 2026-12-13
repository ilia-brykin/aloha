import e, { getTranslatedText as t } from "../../../ATranslation/compositionAPI/UtilsAPI.js";
import { computed as n, nextTick as r, onBeforeUnmount as i, ref as a, toRef as o } from "vue";
import { escapeRegExp as s, isArray as c, isFunction as l, isString as u } from "lodash-es";
//#region src/ui/AInputTags/compositionAPI/TagsAPI.js
var d = 700;
function f(f, { changeModel: ee = () => {}, getLabel: p = (e) => String(e), isInData: te = () => !0, textsLocal: m = n(() => ({})), toValue: ne = (e) => e }) {
	let re = o(f, "addOnBlur"), ie = o(f, "allowDuplicates"), ae = o(f, "alwaysTranslate"), h = o(f, "disabled"), oe = o(f, "isOnlyFromList"), g = o(f, "isSortable"), _ = o(f, "maxlength"), v = o(f, "maxTags"), y = o(f, "modelUndefined"), b = o(f, "modelValue"), x = o(f, "separators"), S = o(f, "transform"), C = o(f, "validator"), w = a(void 0), T = a(void 0), E = a(""), D = a(""), O = a(""), k = a(-1), A = a(-1), j, M, N = -1, { replaceText: P } = e(), F = n(() => c(b.value) ? b.value : []), se = n(() => !!v.value && F.value.length >= v.value), I = n(() => {
		let e = x.value.filter((e) => e.length === 1).map(s);
		return RegExp(`[${e.join("")}\\r\\n]`);
	}), L = (e, n) => {
		let r = t({
			placeholder: e,
			extra: n,
			alwaysTranslate: ae.value
		});
		return n ? P({
			text: r,
			object: n
		}) : r;
	}, R = (e, t) => L(m.value[e], t), z = async (e) => {
		D.value = "", await r(), D.value = e;
	}, B = (e) => {
		O.value = e, z(e);
	}, V = (e) => {
		ee({ model: e.length ? e : y.value });
	}, H = (e, t) => {
		let n = String(e).toLowerCase();
		return t.findIndex((e) => String(e).toLowerCase() === n);
	}, U = (e) => {
		clearTimeout(M), k.value = e, M = setTimeout(() => {
			k.value = -1;
		}, d);
	}, W = (e) => {
		if (!l(C.value)) return;
		let t = C.value({
			tag: e,
			tags: F.value.map(p)
		});
		return t === !1 ? R("invalid", { tag: e }) : u(t) && t ? L(t, { tag: e }) : void 0;
	}, G = (e, { atIndex: t = -1 } = {}) => {
		if (h.value) return !1;
		let n = [...F.value], r = [], i, a, o = !1;
		return e.forEach((e) => {
			let s = String(e).trim();
			if (l(S.value) && (s = String(S.value(s) ?? "").trim()), !s) return;
			if (_.value && s.length > _.value) {
				i = R("maxlength", {
					tag: s,
					max: _.value
				});
				return;
			}
			if (oe.value && !te(s)) {
				i = R("onlyFromList", { tag: s });
				return;
			}
			let c = W(s);
			if (c) {
				i = c;
				return;
			}
			let u = ne(s), d = H(u, n);
			!ie.value && d !== -1 ? (a = s, U(d)) : v.value && n.length >= v.value ? o = !0 : (t === -1 ? n.push(u) : n.splice(t + r.length, 0, u), r.push(s));
		}), r.length && (O.value = "", V(n)), o ? B(R("max", { max: v.value })) : i && !r.length ? B(i) : r.length ? z(R("added", { tag: r.join(", ") })) : a && B(R("duplicate", { tag: a })), !o && (r.length > 0 || !!a);
	}, K = () => {
		A.value = -1, j = void 0;
	}, q = () => {
		G([E.value], { atIndex: A.value }) && (E.value = "", K());
	}, J = () => {
		if (A.value === -1) return !1;
		let e = [...F.value];
		return e.splice(A.value, 0, j), V(e), E.value = "", K(), !0;
	}, Y = () => T.value ? Array.from(T.value.querySelectorAll(".a_input_tags__remove")) : [], X = (e) => {
		Y()[e]?.focus();
	}, Z = (e, { focusIndex: t } = {}) => {
		if (h.value) return;
		let n = F.value[e];
		V(F.value.filter((t, n) => n !== e)), z(R("removed", { tag: p(n) })), r(() => {
			t !== void 0 && Y()[t] ? X(t) : w.value?.focus();
		});
	}, ce = () => {
		if (h.value || !F.value.length) return;
		let e = F.value.length;
		V([]), z(R("removedAll", { count: e })), w.value?.focus();
	}, Q = (e) => {
		if (h.value || e < 0 || e >= F.value.length) return;
		let t = F.value[e];
		A.value = e, j = t, V(F.value.filter((t, n) => n !== e)), E.value = p(t), z(R("editing", { tag: p(t) })), r(() => {
			w.value?.focus(), w.value?.select?.();
		});
	}, $ = (e, t, { focus: n = !0 } = {}) => {
		let i = F.value.length, a = Math.min(Math.max(t, 0), i - 1);
		if (h.value || e === a || e < 0 || e >= i) return;
		let o = [...F.value], [s] = o.splice(e, 1);
		o.splice(a, 0, s), V(o), z(R("moved", {
			tag: p(s),
			position: a + 1,
			count: i
		})), n && r(() => X(a));
	};
	return i(() => clearTimeout(M)), {
		addInputValue: q,
		addTags: G,
		announcement: D,
		cancelEdit: J,
		editIndex: A,
		feedback: O,
		flashIndex: k,
		focus: () => {
			w.value?.focus();
		},
		inputRef: w,
		inputValue: E,
		isMaxReached: se,
		listRef: T,
		moveTag: $,
		onBlur: () => {
			re.value ? E.value.trim() && q() : J();
		},
		onDragover: (e) => {
			N !== -1 && e.preventDefault();
		},
		onDragstart: (e, t) => {
			N = t, e.dataTransfer?.setData("text/plain", String(t));
		},
		onDrop: (e, t) => {
			e.preventDefault(), $(N, t, { focus: !1 }), N = -1;
		},
		onInput: (e) => {
			E.value = e.target.value, O.value = "";
		},
		onKeydown: (e) => {
			e.key === "Escape" && J() ? (e.preventDefault(), e.stopPropagation()) : x.value.includes(e.key) ? E.value.trim() ? (e.preventDefault(), q()) : A.value !== -1 && e.key === "Enter" ? (e.preventDefault(), K()) : e.key !== "Enter" && e.preventDefault() : e.key === "Backspace" && !E.value && F.value.length ? Z(F.value.length - 1) : e.key === "ArrowLeft" && e.target.selectionEnd === 0 && Y().length && (e.preventDefault(), X(Y().length - 1));
		},
		onPaste: (e) => {
			let t = e.clipboardData?.getData("text") || "";
			if (!I.value.test(t)) return;
			e.preventDefault();
			let n = `${E.value}${t}`.split(I.value);
			G(n), E.value = "";
		},
		onTagKeydown: (e, t) => {
			let n = Y().length;
			g.value && e.altKey && (e.key === "ArrowLeft" || e.key === "ArrowRight") ? (e.preventDefault(), $(t, t + (e.key === "ArrowLeft" ? -1 : 1))) : e.key === "F2" ? (e.preventDefault(), Q(t)) : e.key === "ArrowLeft" ? (e.preventDefault(), X(Math.max(t - 1, 0))) : e.key === "ArrowRight" ? (e.preventDefault(), t + 1 < n ? X(t + 1) : w.value?.focus()) : e.key === "Home" || e.key === "End" ? (e.preventDefault(), X(e.key === "Home" ? 0 : n - 1)) : (e.key === "Backspace" || e.key === "Delete") && (e.preventDefault(), Z(t, { focusIndex: t > 0 ? t - 1 : 0 }));
		},
		removeAll: ce,
		removeTag: Z,
		startEdit: Q,
		tags: F,
		translate: R
	};
}
//#endregion
export { f as default };
