import e from "../AErrorsText/AErrorsText.js";
import t from "../AFormHelpText/AFormHelpText.js";
import n from "../AFormLabelDescription/AFormLabelDescription.js";
import r from "./AJsonEditorCode/AJsonEditorCode.js";
import i from "./AJsonEditorErrorSummary/AJsonEditorErrorSummary.js";
import a from "./AJsonEditorStatusBar/AJsonEditorStatusBar.js";
import o from "./AJsonEditorToolbar/AJsonEditorToolbar.js";
import s from "./AJsonEditorTree/AJsonEditorTree.js";
import ee from "../ALabel/ALabel.js";
import c from "./compositionAPI/DocumentAPI.js";
import l from "./compositionAPI/ExpandAPI.js";
import te from "./compositionAPI/OperationsAPI.js";
import ne from "./compositionAPI/PluginsAPI.js";
import re from "./compositionAPI/SearchAPI.js";
import ie from "../compositionApi/UIExcludeRenderAttributesAPI.js";
import ae from "../compositionApi/UiAPI.js";
import oe from "../compositionApi/UiStyleHideAPI.js";
import se from "./compositionAPI/ValidationAPI.js";
import ce from "./compositionAPI/VariablesAPI.js";
import { getTranslatedText as le } from "../../ATranslation/compositionAPI/UtilsAPI.js";
import { DEFAULT_FORMAT_OPTIONS as ue, formatJson as de, minifyJson as fe } from "./utils/format.js";
import { flattenRows as pe } from "./utils/flatten.js";
import { getAt as u, normalizeTokens as me, parsePointer as he, setAt as ge, toPointer as d } from "./utils/jsonPointer.js";
import { getPropDefault as _e } from "../../plugins/AComponentsPlugin.js";
import { resolveVariables as ve } from "./utils/variables.js";
import { computed as f, h as p, nextTick as m, onBeforeUnmount as ye, onMounted as be, provide as xe, ref as h, watch as g } from "vue";
import { isNil as Se, uniqueId as _ } from "lodash-es";
// src/ui/AJsonEditor/AJsonEditor.js
var Ce = Object.keys(ue), v = (e = !1) => ({
	type: Boolean,
	required: !1,
	default: e
}), y = () => ({
	type: Function,
	required: !1,
	default: void 0
}), b = (e, t = void 0) => ({
	type: e,
	required: !1,
	default: t
}), x = (e, t, n) => ({
	type: e,
	required: !1,
	default: () => _e({
		componentName: "AJsonEditor",
		propName: t,
		defaultValue: typeof n == "function" ? n() : n
	})
}), S = {
	name: "AJsonEditor",
	inheritAttrs: !1,
	props: {
		alwaysTranslate: v(),
		change: b(Function, () => {}),
		dependencies: b([Array, Object]),
		disabled: v(),
		errors: b([String, Array]),
		errorsClass: b([String, Object]),
		excludeRenderAttributes: b(Array, () => []),
		extra: b(Object),
		hideHelpTextWithoutTranslation: v(),
		hideLabelDescriptionWithoutTranslation: v(),
		helpText: b(String),
		htmlId: b(String),
		id: b([String, Number], () => _("a_json_editor_")),
		idPrefix: b(String),
		isHide: v(),
		isRender: v(!0),
		label: b([String, Number]),
		labelClass: b([String, Object]),
		labelDescription: b(String),
		labelScreenReader: b([String, Number]),
		modelDependencies: b(Object, () => ({})),
		modelUndefined: b([
			Array,
			Object,
			String,
			Number,
			Boolean
		], null),
		modelValue: {
			required: !1,
			default: void 0
		},
		readonly: v(),
		required: v(),
		type: b(String, "jsonEditor"),
		modelType: {
			type: String,
			required: !1,
			default: "object",
			validator: (e) => ["object", "string"].includes(e)
		},
		resetValue: {
			required: !1,
			default: void 0
		},
		rootName: b(String, "_A_JSON_EDITOR_ROOT_"),
		mode: {
			type: String,
			required: !1,
			default: "tree",
			validator: (e) => [
				"tree",
				"code",
				"split"
			].includes(e)
		},
		modes: x(Array, "modes", () => [
			"tree",
			"code",
			"split"
		]),
		bigNumbers: {
			...x(String, "bigNumbers", "warn"),
			validator: (e) => [
				"bigint",
				"string",
				"warn"
			].includes(e)
		},
		arrayPageSize: x(Number, "arrayPageSize", 100),
		density: {
			...x(String, "density", "normal"),
			validator: (e) => ["compact", "normal"].includes(e)
		},
		displayFormatters: b(Object, () => ({})),
		expandLevel: b(Number, 1),
		expandedPaths: b(Array, () => []),
		height: b(String),
		maxHeight: x(String, "maxHeight", "32rem"),
		pathFormat: {
			...x(String, "pathFormat", "dot"),
			validator: (e) => ["dot", "pointer"].includes(e)
		},
		rowHeight: x(Number, "rowHeight", 32),
		allowFullscreen: x(Boolean, "allowFullscreen", !0),
		multilineStrings: x(Boolean, "multilineStrings", !0),
		multilineMaxRows: x(Number, "multilineMaxRows", 8),
		selectable: x(Boolean, "selectable", !0),
		showCounts: x(Boolean, "showCounts", !0),
		showGuides: x(Boolean, "showGuides", !0),
		showHistory: x(Boolean, "showHistory", !0),
		showIndexes: x(Boolean, "showIndexes", !0),
		showStatusBar: x(Boolean, "showStatusBar", !0),
		showToolbar: x(Boolean, "showToolbar", !0),
		showTypes: x(Boolean, "showTypes", !0),
		stringMaxLength: x(Number, "stringMaxLength", 120),
		virtualThreshold: x(Number, "virtualThreshold", 300),
		allowAdd: v(!0),
		allowMove: v(!0),
		allowRemove: v(!0),
		allowRename: v(!0),
		allowTypeChange: v(!0),
		allowedTypes: b(Array),
		confirmRemove: x([Boolean, String], "confirmRemove", !1),
		hiddenPaths: b(Array, () => []),
		lockedKeys: b(Array, () => []),
		maxDepth: b(Number),
		readonlyPaths: b(Array, () => []),
		undoLimit: x(Number, "undoLimit", 100),
		searchable: v(!0),
		allowReplace: x(Boolean, "allowReplace", !0),
		searchCaseSensitive: v(),
		searchDebounce: b(Number, 200),
		searchFilter: v(),
		searchIn: {
			type: String,
			required: !1,
			default: "both",
			validator: (e) => [
				"keys",
				"values",
				"both"
			].includes(e)
		},
		searchRegex: v(),
		allowUnknownVariables: v(),
		showResolved: v(),
		variablePattern: b(Object),
		variableValues: b(Object),
		variables: b([Array, Function]),
		blockInvalidSave: v(!0),
		errorSummaryPosition: {
			type: String,
			required: !1,
			default: "top",
			validator: (e) => ["top", "bottom"].includes(e)
		},
		maxErrors: b(Number),
		rules: b(Object),
		schema: b(Object),
		showErrorSummary: v(!0),
		validateOn: {
			type: String,
			required: !1,
			default: "change",
			validator: (e) => [
				"change",
				"blur",
				"submit",
				"none"
			].includes(e)
		},
		emptyContainers: b(String),
		escapeSlashes: b(Boolean, void 0),
		escapeUnicode: b(Boolean, void 0),
		formatOn: {
			type: String,
			required: !1,
			default: "none",
			validator: (e) => ["none", "blur"].includes(e)
		},
		formatOptions: x(Object, "formatOptions", () => ({})),
		indent: b([Number, String]),
		inlineArrays: b([Boolean, Number], void 0),
		inlineObjects: b([Boolean, Number], void 0),
		lineEnding: b(String),
		maxLineLength: b(Number),
		minify: b(Boolean, void 0),
		numberFormat: y(),
		sortKeys: b([
			Boolean,
			String,
			Function
		], void 0),
		spaceAfterColon: b(Boolean, void 0),
		trailingNewline: b(Boolean, void 0),
		afterChange: y(),
		beforeAdd: y(),
		beforeChange: y(),
		beforeMove: y(),
		beforeRemove: y(),
		beforeRename: y(),
		beforeSet: y(),
		beforeTypeChange: y(),
		getNodeActions: y(),
		getValueType: y(),
		loadChildren: y(),
		onSelect: y(),
		parse: y(),
		stringify: y(),
		validateDocument: y(),
		validateNode: y(),
		plugins: b(Array, () => []),
		keyboardHint: b(String, "_A_JSON_EDITOR_KEYBOARD_HINT_")
	},
	emits: [
		"collapse",
		"expand",
		"fullscreen",
		"selectionChange",
		"modeChange",
		"search",
		"select",
		"update:modelValue",
		"validate"
	],
	setup(e, t) {
		let { attributesToExcludeFromRender: n } = ie(e), { componentStyleHide: r } = oe(e), { changeModel: i, errorsId: a, helpTextId: o, htmlIdLocal: s, isErrors: ee, labelDescriptionId: _e } = ae(e, t), p = (t, n) => le({
			placeholder: t,
			extra: {
				...e.extra || {},
				...n || {}
			}
		}), _ = f(() => {
			let t = {
				...ue,
				...e.formatOptions
			};
			return Ce.forEach((n) => {
				Se(e[n]) || (t[n] = e[n]);
			}), t;
		}), { canRedo: v, canReset: y, canUndo: b, commit: x, document: S, goToHistory: we, history: Te, historyIndex: Ee, modelParseError: De, parseText: Oe, redo: ke, reset: Ae, undo: je, unsafeNumbers: Me } = c(e, {
			changeModel: i,
			formatOptions: _
		}), { findVariables: Ne, hasVariables: Pe, variablePattern: C, variablesByName: Fe, variablesList: Ie } = ce(e), { getHooks: w, pluginActions: Le, pluginToolbar: Re, resolveType: ze } = ne(e, { variablePattern: C }), { collapse: Be, collapseAll: Ve, expand: He, expandAll: Ue, expanded: We, expandPath: T, expandPointers: Ge, expandToLevel: Ke, isExpanded: E, pageLimits: qe, showMore: Je } = l(e, { document: S }), { currentIndex: Ye, currentMatch: Xe, filterSet: Ze, getHighlightParts: Qe, getReplacements: $e, isRegexInvalid: et, matches: D, moveMatch: tt, query: O, searchOptions: nt } = re(e, { document: S }), k = h(""), A = (e) => {
			k.value = k.value === e ? `${e} ` : e;
		}, { add: rt, canAddInside: it, canAddSibling: at, canChangeType: ot, canEditValue: st, canMove: ct, canRemove: lt, canRename: ut, changeType: dt, clipboard: ft, copyNodes: j, duplicate: pt, isReadonly: mt, isReadonlyAll: M, lastRemoved: ht, loadChildren: gt, move: _t, moveBefore: vt, moveMany: yt, paste: bt, pathText: xt, remove: St, removeMany: Ct, rename: wt, replaceDocument: Tt, replaceMany: Et, runAction: Dt, setValue: Ot, sortKeys: kt, typesAllowed: At } = te(e, {
			announce: A,
			commit: x,
			document: S,
			getHooks: w,
			translate: p
		}), jt = h(null), Mt = f(() => jt.value || De.value), { errorCountsInside: Nt, errors: N, errorsByPointer: Pt, isValid: Ft, validate: P } = se(e, t, {
			codeError: Mt,
			document: S,
			getHooks: w,
			hasVariablesProp: f(() => !!e.variables),
			resolveType: ze,
			unsafeNumbers: Me,
			variablePattern: C,
			variablesByName: Fe
		}), F = h(e.mode);
		g(() => e.mode, (e) => {
			F.value = e;
		});
		let I = (n) => {
			e.modes.includes(n) && n !== F.value && (F.value = n, t.emit("modeChange", { mode: n }));
		}, L = h(e.showResolved);
		g(() => e.showResolved, (e) => {
			L.value = e;
		});
		let It = f(() => {
			if (L.value && S.value !== void 0) return ve(S.value, e.variableValues || {}, C.value);
		}), Lt = f(() => p(e.rootName)), Rt = f(() => S.value === void 0 ? [] : pe(S.value, {
			expanded: We.value,
			filter: Ze.value,
			hiddenPaths: e.hiddenPaths,
			pageLimits: qe.value,
			pageSize: e.arrayPageSize,
			rootName: Lt.value
		})), R = h(""), z = h(null), B = () => {}, zt = (e) => {
			B = e;
		}, V = (e) => me(S.value, he(e)), H = (e, { focus: n = !1 } = {}) => {
			let r = R.value !== e;
			if (R.value = e, r) {
				let n = V(e), r = u(S.value, n);
				t.emit("select", {
					path: e,
					tokens: n,
					value: r
				}), w("onSelect").forEach((t) => t({
					path: e,
					tokens: n,
					value: r
				}));
			}
			n && m(() => B(e));
		}, U = (e) => {
			let t = Array.isArray(e) ? e : V(e);
			F.value === "code" && I("tree"), T(t), H(d(t), { focus: !0 });
		}, Bt = (e, t = "value", n = {}) => {
			z.value = {
				pointer: e,
				part: t,
				error: null,
				...n
			};
		}, Vt = ({ focus: e = !0 } = {}) => {
			let t = z.value?.pointer;
			z.value = null, e && t !== void 0 && H(t, { focus: !0 });
		}, W = (e) => (e && (T(e), H(d(e), { focus: !0 })), e), Ht = async (e, { expandOnly: n, collapseOnly: r } = {}) => {
			E(e) && !n ? (Be(e), t.emit("collapse", { path: e })) : !E(e) && !r && (await gt(V(e)), He(e), t.emit("expand", { path: e }));
		}, Ut = () => {
			Ue(), A(p("_A_JSON_EDITOR_ANNOUNCE_EXPANDED_ALL_"));
		}, Wt = () => {
			Ve(), H(""), A(p("_A_JSON_EDITOR_ANNOUNCE_COLLAPSED_ALL_"));
		}, G = h(/* @__PURE__ */ new Set()), K = h(null), Gt = f(() => Rt.value.filter((e) => !e.isMore && e.tokens.length)), q = (e) => {
			G.value = new Set(e), t.emit("selectionChange", { paths: [...G.value] }), G.value.size && A(p("_A_JSON_EDITOR_ANNOUNCE_SELECTED_", { count: G.value.size }));
		}, Kt = (e) => G.value.has(e), qt = (t) => {
			if (!e.selectable || t === "") return;
			let n = new Set(G.value);
			n.has(t) ? n.delete(t) : n.add(t), K.value = t, q(n);
		}, Jt = (t) => {
			if (!e.selectable) return;
			let n = Gt.value.map((e) => e.pointer), r = n.indexOf(K.value ?? R.value), i = n.indexOf(t);
			if (i === -1) return;
			let a = r === -1 ? i : Math.min(r, i), o = r === -1 ? i : Math.max(r, i);
			K.value === null && (K.value = n[r] ?? t), q(n.slice(a, o + 1));
		}, Yt = () => {
			e.selectable && q(Gt.value.map((e) => e.pointer));
		}, J = ({ silent: e = !1 } = {}) => {
			K.value = null, G.value.size && (G.value = /* @__PURE__ */ new Set(), t.emit("selectionChange", { paths: [] }), e || A(p("_A_JSON_EDITOR_ANNOUNCE_SELECTION_CLEARED_")));
		}, Y = (e) => {
			let t = d(e);
			return G.value.size && G.value.has(t) ? [...G.value].map(V).filter((e) => u(S.value, e) !== void 0) : [e];
		}, X = h(!1), Z = h(void 0), Xt = () => !!Z.value?.requestFullscreen && globalThis.document.fullscreenEnabled !== !1, Zt = (e) => {
			e !== X.value && (Xt() && (e ? Z.value.requestFullscreen()?.catch?.(() => {
				X.value = !0;
			}) : globalThis.document.fullscreenElement && globalThis.document.exitFullscreen()), X.value = e, globalThis.document.documentElement.classList.toggle("a_json_editor_fullscreen_open", e && !Xt()), t.emit("fullscreen", { isFullscreen: e }), A(p(e ? "_A_JSON_EDITOR_ANNOUNCE_FULLSCREEN_ON_" : "_A_JSON_EDITOR_ANNOUNCE_FULLSCREEN_OFF_")));
		}, Qt = () => {
			X.value && globalThis.document.fullscreenElement !== Z.value && Xt() && (X.value = !1, t.emit("fullscreen", { isFullscreen: !1 }));
		};
		be(() => globalThis.document.addEventListener("fullscreenchange", Qt)), ye(() => {
			globalThis.document.removeEventListener("fullscreenchange", Qt), globalThis.document.documentElement.classList.remove("a_json_editor_fullscreen_open");
		});
		let Q = (e, t) => {
			if (e()) {
				z.value = null;
				let e = Te.value[Ee.value];
				A(p(t, { step: p(e.label, e.extra) })), u(S.value, V(R.value)) === void 0 && H("");
			}
		}, $t = () => Q(je, "_A_JSON_EDITOR_ANNOUNCE_UNDO_"), en = () => Q(ke, "_A_JSON_EDITOR_ANNOUNCE_REDO_"), tn = () => Q(Ae, "_A_JSON_EDITOR_ANNOUNCE_RESET_"), nn = (e) => Q(() => we(e), "_A_JSON_EDITOR_ANNOUNCE_HISTORY_"), rn = (e) => {
			let t = tt(e);
			t && (U(t.tokens), A(p("_A_JSON_EDITOR_SEARCH_COUNT_", {
				current: Ye.value + 1,
				count: D.value.length
			})));
		};
		g([O, () => D.value.length], () => {
			t.emit("search", {
				query: O.value,
				count: D.value.length
			}), O.value && D.value.length && Ge(D.value.flatMap((e) => e.tokens.map((t, n) => d(e.tokens.slice(0, n)))));
		});
		let $ = h(-1), an = (e) => {
			let t = N.value.filter((e) => !e.isSyntax);
			t.length && ($.value = ($.value + e + t.length) % t.length, U(t[$.value].pointer), A(p(t[$.value].message, t[$.value].extra)));
		}, on = (e) => u(S.value, V(e)), sn = h(!1), cn = f(() => e.searchable && e.allowReplace && e.showToolbar && !M.value), ln = (e, { all: t = !1 } = {}) => M.value ? Promise.resolve({
			count: 0,
			skipped: 0
		}) : Et($e(`${e ?? ""}`, { all: t })), un = {
			collapseAll: Wt,
			expandAll: Ut,
			expandPath: (e) => T(Array.isArray(e) ? e : V(e)),
			expandToLevel: Ke,
			focusPath: U,
			format: () => Tt(S.value),
			get: (e) => u(S.value, Array.isArray(e) ? e : V(e)),
			getText: () => de(S.value, _.value),
			minify: () => fe(S.value),
			redo: en,
			remove: (e) => St(Array.isArray(e) ? e : V(e)),
			reset: tn,
			search: (e) => {
				O.value = e;
			},
			replace: (e, { all: t = !0 } = {}) => ln(e, { all: t }),
			set: (e, t) => x(ge(S.value, Array.isArray(e) ? e : V(e), t), {
				label: "_A_JSON_EDITOR_HISTORY_SET_",
				extra: { path: xt(Array.isArray(e) ? e : V(e)) }
			}),
			setMode: I,
			undo: $t,
			validate: P
		};
		t.expose(un);
		let dn = (t) => {
			let n = t.target, r = [
				"INPUT",
				"TEXTAREA",
				"SELECT"
			].includes(n.tagName) || n.isContentEditable, i = t.ctrlKey || t.metaKey, a = t.key.toLowerCase();
			i && a === "f" && e.searchable ? (t.preventDefault(), S.value !== void 0 && globalThis.document.getElementById(`${s.value}_search`)?.focus()) : i && a === "h" && cn.value ? (t.preventDefault(), sn.value = !0, m(() => globalThis.document.getElementById(`${s.value}_replace`)?.focus())) : a === "f3" || t.key === "F3" ? (t.preventDefault(), rn(t.shiftKey ? -1 : 1)) : t.key === "F8" ? (t.preventDefault(), an(t.shiftKey ? -1 : 1)) : t.key === "Escape" && !r ? G.value.size ? (t.preventDefault(), t.stopPropagation(), J()) : X.value && (t.preventDefault(), t.stopPropagation(), Zt(!1), m(() => B(R.value))) : !r && i && (a === "z" && !t.shiftKey ? (t.preventDefault(), $t()) : (a === "y" || a === "z" && t.shiftKey) && (t.preventDefault(), en()));
		}, fn = h(void 0), pn = (t) => {
			fn.value?.contains(t.relatedTarget) || e.validateOn === "blur" && P();
		}, mn = {
			activePointer: R,
			isFullscreen: X,
			selected: G,
			announcement: k,
			clipboard: ft,
			codeError: jt,
			currentMatch: Xe,
			document: S,
			editState: z,
			errorCountsInside: Nt,
			errorsByPointer: Pt,
			expanded: We,
			filterSet: Ze,
			formatOptions: _,
			hasVariables: Pe,
			history: Te,
			historyIndex: Ee,
			htmlIdLocal: s,
			isReadonlyAll: M,
			isRegexInvalid: et,
			isValid: Ft,
			lastRemoved: ht,
			matches: D,
			mode: F,
			canReplace: cn,
			isReplaceOpen: sn,
			modelParseError: De,
			pluginActions: Le,
			pluginToolbar: Re,
			props: e,
			resolvedDocument: It,
			rootNameText: Lt,
			rows: Rt,
			searchIndex: Ye,
			searchOptions: nt,
			searchQuery: O,
			showResolved: L,
			slots: t.slots,
			typesAllowed: At,
			validationErrors: N,
			variablePattern: C,
			variablesByName: Fe,
			variablesList: Ie,
			canRedo: v,
			canReset: y,
			canUndo: b,
			add: async (e, t) => W(await rt(e, t)),
			clearSelection: J,
			isSelected: Kt,
			selectAll: Yt,
			selectRange: Jt,
			setFullscreen: Zt,
			toggleSelected: qt,
			selectionAnchor: K,
			announce: A,
			canAddInside: it,
			canAddSibling: at,
			canChangeType: ot,
			canEditValue: st,
			canMove: ct,
			canRemove: lt,
			canRename: ut,
			changeType: async (e, t) => W(await dt(e, t)),
			collapseAll: Wt,
			copyNode: (e) => j(Y(e)),
			cutNode: async (e) => {
				let t = W(await j(Y(e), { cut: !0 }));
				return J({ silent: !0 }), t;
			},
			duplicate: async (e) => W(await pt(e)),
			expandAll: Ut,
			findVariables: (e) => Ne(e, (e) => p(e)),
			focusPath: U,
			getHighlightParts: Qe,
			getHooks: w,
			getValue: on,
			goToError: an,
			goToHistory: nn,
			goToMatch: rn,
			isExpanded: E,
			isReadonly: mt,
			move: async (e, t) => {
				let n = Y(e);
				if (n.length < 2) return W(await _t(e, t));
				let r = await yt(n, t);
				if (!r) return null;
				let i = n.findIndex((t) => d(t) === d(e));
				return G.value = new Set(r.map(d)), W(r[Math.max(0, i)] || r[0]);
			},
			moveBefore: async (e, t) => W(await vt(e, t)),
			paste: async (e) => W(await bt(e, { isExpanded: E(d(e)) })),
			parseText: Oe,
			pathText: (t) => e.pathFormat === "pointer" ? d(t) || "/" : xt(t),
			redo: en,
			registerTreeFocus: zt,
			remove: async (e) => {
				let t = Y(e), n = W(await (t.length > 1 ? Ct(t) : St(e)));
				return n && J({ silent: !0 }), n;
			},
			removeSelected: async () => {
				let e = W(await Ct([...G.value].map(V)));
				return J({ silent: !0 }), e;
			},
			copySelected: () => j([...G.value].map(V)),
			rename: wt,
			replaceDocument: Tt,
			replaceMatches: ln,
			reset: tn,
			resolveType: ze,
			runAction: async (e, t) => W(await Dt(e, t)),
			setActive: H,
			setMode: I,
			setValue: Ot,
			showMore: Je,
			sortKeys: async (e, t) => W(await kt(e, t)),
			startEdit: Bt,
			stopEdit: Vt,
			toggleNode: Ht,
			tokensOf: V,
			translate: p,
			undo: $t,
			validate: P
		};
		return xe("aJsonEditor", mn), {
			API: mn,
			attributesToExcludeFromRender: n,
			componentStyleHide: r,
			errorsId: a,
			helpTextId: o,
			htmlIdLocal: s,
			isErrors: ee,
			labelDescriptionId: _e,
			modeLocal: F,
			editorRef: Z,
			isFullscreen: X,
			onFocusout: pn,
			onKeydown: dn,
			rootRef: fn,
			translate: p,
			validationErrors: N
		};
	},
	render() {
		if (!this.isRender) return null;
		let c = `${this.htmlIdLocal}_label`, l = this.showErrorSummary && p(i), te = {
			tree: () => p(s, { labelId: c }),
			code: () => p(r, { labelId: c }),
			split: () => p("div", { class: "a_json_editor__split" }, [p(s, { labelId: c }), p(r, { labelId: c })])
		};
		return p("div", {
			...this.$attrs,
			style: this.componentStyleHide,
			...this.attributesToExcludeFromRender
		}, [p("div", { class: "a_form_element__parent a_form_element__parent_not_empty" }, [
			(this.label || this.labelScreenReader) && p(ee, {
				id: this.htmlIdLocal,
				alwaysTranslate: this.alwaysTranslate,
				extra: this.extra,
				hideFor: !0,
				isError: this.isErrors,
				label: this.label,
				labelClass: this.labelClass,
				labelScreenReader: this.labelScreenReader,
				required: this.required
			}),
			p(n, {
				hideWithoutTranslation: this.hideLabelDescriptionWithoutTranslation,
				id: this.labelDescriptionId,
				alwaysTranslate: this.alwaysTranslate,
				html: this.labelDescription,
				extra: this.extra,
				isLabelFloat: !1
			}),
			p("div", {
				ref: (e) => {
					this.rootRef = e, this.editorRef = e;
				},
				class: [
					"a_json_editor",
					`a_json_editor_${this.density}`,
					`a_json_editor_mode_${this.modeLocal}`,
					{
						a_json_editor_disabled: this.disabled,
						a_json_editor_readonly: this.readonly,
						a_json_editor_fullscreen: this.isFullscreen
					}
				],
				onKeydown: this.onKeydown,
				onFocusout: this.onFocusout
			}, [
				this.showToolbar && p(o),
				this.errorSummaryPosition === "top" && l,
				te[this.modeLocal](),
				this.errorSummaryPosition === "bottom" && l,
				this.showStatusBar && p(a),
				p("p", {
					id: `${this.htmlIdLocal}_keyboard_hint`,
					class: "a_sr_only"
				}, this.translate(this.keyboardHint)),
				p("span", {
					class: "a_sr_only",
					role: "status"
				}, this.API.announcement.value)
			]),
			p(t, {
				hideWithoutTranslation: this.hideHelpTextWithoutTranslation,
				id: this.helpTextId,
				alwaysTranslate: this.alwaysTranslate,
				html: this.helpText,
				extra: this.extra
			}),
			this.isErrors && p(e, {
				id: this.errorsId,
				alwaysTranslate: this.alwaysTranslate,
				errors: this.errors,
				errorsClass: this.errorsClass
			})
		])]);
	}
};
export { S as default };
