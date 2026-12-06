import { getTranslatedText as e } from "../../ATranslation/compositionAPI/UtilsAPI.js";
import { getPropDefault as t } from "../../plugins/AComponentsPlugin.js";
import n from "../compositionApi/UIExcludeRenderAttributesAPI.js";
import r from "../AErrorsText/AErrorsText.js";
import i from "../AFormHelpText/AFormHelpText.js";
import a from "../AFormLabelDescription/AFormLabelDescription.js";
import o from "../ALabel/ALabel.js";
import ee from "../compositionApi/UiAPI.js";
import te from "../compositionApi/UiStyleHideAPI.js";
import { DEFAULT_FORMAT_OPTIONS as ne, formatJson as re, minifyJson as ie } from "./utils/format.js";
import s from "./AJsonEditorCode/AJsonEditorCode.js";
import ae from "./AJsonEditorErrorSummary/AJsonEditorErrorSummary.js";
import { getAt as c, normalizeTokens as oe, parsePointer as se, setAt as ce, toPointer as l } from "./utils/jsonPointer.js";
import u from "./AJsonEditorStatusBar/AJsonEditorStatusBar.js";
import le from "./AJsonEditorToolbar/AJsonEditorToolbar.js";
import { resolveVariables as ue } from "./utils/variables.js";
import de from "./compositionAPI/OperationsAPI.js";
import d from "./AJsonEditorTree/AJsonEditorTree.js";
import fe from "./compositionAPI/DocumentAPI.js";
import { flattenRows as pe } from "./utils/flatten.js";
import me from "./compositionAPI/ExpandAPI.js";
import he from "./compositionAPI/PluginsAPI.js";
import ge from "./compositionAPI/SearchAPI.js";
import _e from "./compositionAPI/ValidationAPI.js";
import ve from "./compositionAPI/VariablesAPI.js";
import { computed as f, h as p, nextTick as m, onBeforeUnmount as ye, onMounted as be, provide as xe, ref as h, watch as g } from "vue";
import { isNil as Se, uniqueId as _ } from "lodash-es";
//#region src/ui/AJsonEditor/AJsonEditor.js
var Ce = Object.keys(ne), v = (e = !1) => ({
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
}), x = (e, n, r) => ({
	type: e,
	required: !1,
	default: () => t({
		componentName: "AJsonEditor",
		propName: n,
		defaultValue: typeof r == "function" ? r() : r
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
	setup(t, r) {
		let { attributesToExcludeFromRender: i } = n(t), { componentStyleHide: a } = te(t), { changeModel: o, errorsId: s, helpTextId: ae, htmlIdLocal: u, isErrors: le, labelDescriptionId: d } = ee(t, r), p = (n, r) => e({
			placeholder: n,
			extra: {
				...t.extra || {},
				...r || {}
			}
		}), _ = f(() => {
			let e = {
				...ne,
				...t.formatOptions
			};
			return Ce.forEach((n) => {
				Se(t[n]) || (e[n] = t[n]);
			}), e;
		}), { canRedo: v, canReset: y, canUndo: b, commit: x, document: S, goToHistory: we, history: Te, historyIndex: Ee, modelParseError: De, parseText: Oe, redo: ke, reset: Ae, undo: je, unsafeNumbers: Me } = fe(t, {
			changeModel: o,
			formatOptions: _
		}), { findVariables: Ne, hasVariables: Pe, variablePattern: C, variablesByName: Fe, variablesList: Ie } = ve(t), { getHooks: w, pluginActions: Le, pluginToolbar: Re, resolveType: ze } = he(t, { variablePattern: C }), { collapse: Be, collapseAll: Ve, expand: He, expandAll: Ue, expanded: We, expandPath: T, expandPointers: Ge, expandToLevel: Ke, isExpanded: E, pageLimits: qe, showMore: Je } = me(t, { document: S }), { currentIndex: Ye, currentMatch: Xe, filterSet: Ze, getHighlightParts: Qe, getReplacements: $e, isRegexInvalid: et, matches: D, moveMatch: tt, query: O, searchOptions: nt } = ge(t, { document: S }), rt = h(""), k = (e) => {
			rt.value = rt.value === e ? `${e} ` : e;
		}, { add: it, canAddInside: at, canAddSibling: ot, canChangeType: st, canEditValue: ct, canMove: lt, canRemove: ut, canRename: dt, changeType: ft, clipboard: pt, copyNodes: A, duplicate: mt, isReadonly: ht, isReadonlyAll: j, lastRemoved: gt, loadChildren: _t, move: vt, moveBefore: yt, moveMany: bt, paste: xt, pathText: St, remove: Ct, removeMany: wt, rename: Tt, replaceDocument: Et, replaceMany: Dt, runAction: Ot, setValue: kt, sortKeys: At, typesAllowed: jt } = de(t, {
			announce: k,
			commit: x,
			document: S,
			getHooks: w,
			translate: p
		}), Mt = h(null), Nt = f(() => Mt.value || De.value), { errorCountsInside: Pt, errors: M, errorsByPointer: Ft, isValid: It, validate: N } = _e(t, r, {
			codeError: Nt,
			document: S,
			getHooks: w,
			hasVariablesProp: f(() => !!t.variables),
			resolveType: ze,
			unsafeNumbers: Me,
			variablePattern: C,
			variablesByName: Fe
		}), P = h(t.mode);
		g(() => t.mode, (e) => {
			P.value = e;
		});
		let F = (e) => {
			t.modes.includes(e) && e !== P.value && (P.value = e, r.emit("modeChange", { mode: e }));
		}, I = h(t.showResolved);
		g(() => t.showResolved, (e) => {
			I.value = e;
		});
		let Lt = f(() => {
			if (I.value && S.value !== void 0) return ue(S.value, t.variableValues || {}, C.value);
		}), Rt = f(() => p(t.rootName)), zt = f(() => S.value === void 0 ? [] : pe(S.value, {
			expanded: We.value,
			filter: Ze.value,
			hiddenPaths: t.hiddenPaths,
			pageLimits: qe.value,
			pageSize: t.arrayPageSize,
			rootName: Rt.value
		})), L = h(""), R = h(null), Bt = () => {}, Vt = (e) => {
			Bt = e;
		}, z = (e) => oe(S.value, se(e)), B = (e, { focus: t = !1 } = {}) => {
			let n = L.value !== e;
			if (L.value = e, n) {
				let t = z(e), n = c(S.value, t);
				r.emit("select", {
					path: e,
					tokens: t,
					value: n
				}), w("onSelect").forEach((r) => r({
					path: e,
					tokens: t,
					value: n
				}));
			}
			t && m(() => Bt(e));
		}, V = (e) => {
			let t = Array.isArray(e) ? e : z(e);
			P.value === "code" && F("tree"), T(t), B(l(t), { focus: !0 });
		}, Ht = (e, t = "value", n = {}) => {
			R.value = {
				pointer: e,
				part: t,
				error: null,
				...n
			};
		}, Ut = ({ focus: e = !0 } = {}) => {
			let t = R.value?.pointer;
			R.value = null, e && t !== void 0 && B(t, { focus: !0 });
		}, H = (e) => (e && (T(e), B(l(e), { focus: !0 })), e), Wt = async (e, { expandOnly: t, collapseOnly: n } = {}) => {
			E(e) && !t ? (Be(e), r.emit("collapse", { path: e })) : !E(e) && !n && (await _t(z(e)), He(e), r.emit("expand", { path: e }));
		}, Gt = () => {
			Ue(), k(p("_A_JSON_EDITOR_ANNOUNCE_EXPANDED_ALL_"));
		}, Kt = () => {
			Ve(), B(""), k(p("_A_JSON_EDITOR_ANNOUNCE_COLLAPSED_ALL_"));
		}, U = h(/* @__PURE__ */ new Set()), W = h(null), qt = f(() => zt.value.filter((e) => !e.isMore && e.tokens.length)), G = (e) => {
			U.value = new Set(e), r.emit("selectionChange", { paths: [...U.value] }), U.value.size && k(p("_A_JSON_EDITOR_ANNOUNCE_SELECTED_", { count: U.value.size }));
		}, Jt = (e) => U.value.has(e), Yt = (e) => {
			if (!t.selectable || e === "") return;
			let n = new Set(U.value);
			n.has(e) ? n.delete(e) : n.add(e), W.value = e, G(n);
		}, Xt = (e) => {
			if (!t.selectable) return;
			let n = qt.value.map((e) => e.pointer), r = n.indexOf(W.value ?? L.value), i = n.indexOf(e);
			if (i === -1) return;
			let a = r === -1 ? i : Math.min(r, i), o = r === -1 ? i : Math.max(r, i);
			W.value === null && (W.value = n[r] ?? e), G(n.slice(a, o + 1));
		}, Zt = () => {
			t.selectable && G(qt.value.map((e) => e.pointer));
		}, K = ({ silent: e = !1 } = {}) => {
			W.value = null, U.value.size && (U.value = /* @__PURE__ */ new Set(), r.emit("selectionChange", { paths: [] }), e || k(p("_A_JSON_EDITOR_ANNOUNCE_SELECTION_CLEARED_")));
		}, q = (e) => {
			let t = l(e);
			return U.value.size && U.value.has(t) ? [...U.value].map(z).filter((e) => c(S.value, e) !== void 0) : [e];
		}, J = h(!1), Y = h(void 0), X = () => !!Y.value?.requestFullscreen && globalThis.document.fullscreenEnabled !== !1, Qt = (e) => {
			e !== J.value && (X() && (e ? Y.value.requestFullscreen()?.catch?.(() => {
				J.value = !0;
			}) : globalThis.document.fullscreenElement && globalThis.document.exitFullscreen()), J.value = e, globalThis.document.documentElement.classList.toggle("a_json_editor_fullscreen_open", e && !X()), r.emit("fullscreen", { isFullscreen: e }), k(p(e ? "_A_JSON_EDITOR_ANNOUNCE_FULLSCREEN_ON_" : "_A_JSON_EDITOR_ANNOUNCE_FULLSCREEN_OFF_")));
		}, $t = () => {
			J.value && globalThis.document.fullscreenElement !== Y.value && X() && (J.value = !1, r.emit("fullscreen", { isFullscreen: !1 }));
		};
		be(() => globalThis.document.addEventListener("fullscreenchange", $t)), ye(() => {
			globalThis.document.removeEventListener("fullscreenchange", $t), globalThis.document.documentElement.classList.remove("a_json_editor_fullscreen_open");
		});
		let Z = (e, t) => {
			if (e()) {
				R.value = null;
				let e = Te.value[Ee.value];
				k(p(t, { step: p(e.label, e.extra) })), c(S.value, z(L.value)) === void 0 && B("");
			}
		}, Q = () => Z(je, "_A_JSON_EDITOR_ANNOUNCE_UNDO_"), en = () => Z(ke, "_A_JSON_EDITOR_ANNOUNCE_REDO_"), tn = () => Z(Ae, "_A_JSON_EDITOR_ANNOUNCE_RESET_"), nn = (e) => Z(() => we(e), "_A_JSON_EDITOR_ANNOUNCE_HISTORY_"), rn = (e) => {
			let t = tt(e);
			t && (V(t.tokens), k(p("_A_JSON_EDITOR_SEARCH_COUNT_", {
				current: Ye.value + 1,
				count: D.value.length
			})));
		};
		g([O, () => D.value.length], () => {
			r.emit("search", {
				query: O.value,
				count: D.value.length
			}), O.value && D.value.length && Ge(D.value.flatMap((e) => e.tokens.map((t, n) => l(e.tokens.slice(0, n)))));
		});
		let $ = h(-1), an = (e) => {
			let t = M.value.filter((e) => !e.isSyntax);
			t.length && ($.value = ($.value + e + t.length) % t.length, V(t[$.value].pointer), k(p(t[$.value].message, t[$.value].extra)));
		}, on = (e) => c(S.value, z(e)), sn = h(!1), cn = f(() => t.searchable && t.allowReplace && t.showToolbar && !j.value), ln = (e, { all: t = !1 } = {}) => j.value ? Promise.resolve({
			count: 0,
			skipped: 0
		}) : Dt($e(`${e ?? ""}`, { all: t })), un = {
			collapseAll: Kt,
			expandAll: Gt,
			expandPath: (e) => T(Array.isArray(e) ? e : z(e)),
			expandToLevel: Ke,
			focusPath: V,
			format: () => Et(S.value),
			get: (e) => c(S.value, Array.isArray(e) ? e : z(e)),
			getText: () => re(S.value, _.value),
			minify: () => ie(S.value),
			redo: en,
			remove: (e) => Ct(Array.isArray(e) ? e : z(e)),
			reset: tn,
			search: (e) => {
				O.value = e;
			},
			replace: (e, { all: t = !0 } = {}) => ln(e, { all: t }),
			set: (e, t) => x(ce(S.value, Array.isArray(e) ? e : z(e), t), {
				label: "_A_JSON_EDITOR_HISTORY_SET_",
				extra: { path: St(Array.isArray(e) ? e : z(e)) }
			}),
			setMode: F,
			undo: Q,
			validate: N
		};
		r.expose(un);
		let dn = (e) => {
			let n = e.target, r = [
				"INPUT",
				"TEXTAREA",
				"SELECT"
			].includes(n.tagName) || n.isContentEditable, i = e.ctrlKey || e.metaKey, a = e.key.toLowerCase();
			i && a === "f" && t.searchable ? (e.preventDefault(), S.value !== void 0 && globalThis.document.getElementById(`${u.value}_search`)?.focus()) : i && a === "h" && cn.value ? (e.preventDefault(), sn.value = !0, m(() => globalThis.document.getElementById(`${u.value}_replace`)?.focus())) : a === "f3" || e.key === "F3" ? (e.preventDefault(), rn(e.shiftKey ? -1 : 1)) : e.key === "F8" ? (e.preventDefault(), an(e.shiftKey ? -1 : 1)) : e.key === "Escape" && !r ? U.value.size ? (e.preventDefault(), e.stopPropagation(), K()) : J.value && (e.preventDefault(), e.stopPropagation(), Qt(!1), m(() => Bt(L.value))) : !r && i && (a === "z" && !e.shiftKey ? (e.preventDefault(), Q()) : (a === "y" || a === "z" && e.shiftKey) && (e.preventDefault(), en()));
		}, fn = h(void 0), pn = (e) => {
			fn.value?.contains(e.relatedTarget) || t.validateOn === "blur" && N();
		}, mn = {
			activePointer: L,
			isFullscreen: J,
			selected: U,
			announcement: rt,
			clipboard: pt,
			codeError: Mt,
			currentMatch: Xe,
			document: S,
			editState: R,
			errorCountsInside: Pt,
			errorsByPointer: Ft,
			expanded: We,
			filterSet: Ze,
			formatOptions: _,
			hasVariables: Pe,
			history: Te,
			historyIndex: Ee,
			htmlIdLocal: u,
			isReadonlyAll: j,
			isRegexInvalid: et,
			isValid: It,
			lastRemoved: gt,
			matches: D,
			mode: P,
			canReplace: cn,
			isReplaceOpen: sn,
			modelParseError: De,
			pluginActions: Le,
			pluginToolbar: Re,
			props: t,
			resolvedDocument: Lt,
			rootNameText: Rt,
			rows: zt,
			searchIndex: Ye,
			searchOptions: nt,
			searchQuery: O,
			showResolved: I,
			slots: r.slots,
			typesAllowed: jt,
			validationErrors: M,
			variablePattern: C,
			variablesByName: Fe,
			variablesList: Ie,
			canRedo: v,
			canReset: y,
			canUndo: b,
			add: async (e, t) => H(await it(e, t)),
			clearSelection: K,
			isSelected: Jt,
			selectAll: Zt,
			selectRange: Xt,
			setFullscreen: Qt,
			toggleSelected: Yt,
			selectionAnchor: W,
			announce: k,
			canAddInside: at,
			canAddSibling: ot,
			canChangeType: st,
			canEditValue: ct,
			canMove: lt,
			canRemove: ut,
			canRename: dt,
			changeType: async (e, t) => H(await ft(e, t)),
			collapseAll: Kt,
			copyNode: (e) => A(q(e)),
			cutNode: async (e) => {
				let t = H(await A(q(e), { cut: !0 }));
				return K({ silent: !0 }), t;
			},
			duplicate: async (e) => H(await mt(e)),
			expandAll: Gt,
			findVariables: (e) => Ne(e, (e) => p(e)),
			focusPath: V,
			getHighlightParts: Qe,
			getHooks: w,
			getValue: on,
			goToError: an,
			goToHistory: nn,
			goToMatch: rn,
			isExpanded: E,
			isReadonly: ht,
			move: async (e, t) => {
				let n = q(e);
				if (n.length < 2) return H(await vt(e, t));
				let r = await bt(n, t);
				if (!r) return null;
				let i = n.findIndex((t) => l(t) === l(e));
				return U.value = new Set(r.map(l)), H(r[Math.max(0, i)] || r[0]);
			},
			moveBefore: async (e, t) => H(await yt(e, t)),
			paste: async (e) => H(await xt(e, { isExpanded: E(l(e)) })),
			parseText: Oe,
			pathText: (e) => t.pathFormat === "pointer" ? l(e) || "/" : St(e),
			redo: en,
			registerTreeFocus: Vt,
			remove: async (e) => {
				let t = q(e), n = H(await (t.length > 1 ? wt(t) : Ct(e)));
				return n && K({ silent: !0 }), n;
			},
			removeSelected: async () => {
				let e = H(await wt([...U.value].map(z)));
				return K({ silent: !0 }), e;
			},
			copySelected: () => A([...U.value].map(z)),
			rename: Tt,
			replaceDocument: Et,
			replaceMatches: ln,
			reset: tn,
			resolveType: ze,
			runAction: async (e, t) => H(await Ot(e, t)),
			setActive: B,
			setMode: F,
			setValue: kt,
			showMore: Je,
			sortKeys: async (e, t) => H(await At(e, t)),
			startEdit: Ht,
			stopEdit: Ut,
			toggleNode: Wt,
			tokensOf: z,
			translate: p,
			undo: Q,
			validate: N
		};
		return xe("aJsonEditor", mn), {
			API: mn,
			attributesToExcludeFromRender: i,
			componentStyleHide: a,
			errorsId: s,
			helpTextId: ae,
			htmlIdLocal: u,
			isErrors: le,
			labelDescriptionId: d,
			modeLocal: P,
			editorRef: Y,
			isFullscreen: J,
			onFocusout: pn,
			onKeydown: dn,
			rootRef: fn,
			translate: p,
			validationErrors: M
		};
	},
	render() {
		if (!this.isRender) return null;
		let e = `${this.htmlIdLocal}_label`, t = this.showErrorSummary && p(ae), n = {
			tree: () => p(d, { labelId: e }),
			code: () => p(s, { labelId: e }),
			split: () => p("div", { class: "a_json_editor__split" }, [p(d, { labelId: e }), p(s, { labelId: e })])
		};
		return p("div", {
			...this.$attrs,
			style: this.componentStyleHide,
			...this.attributesToExcludeFromRender
		}, [p("div", { class: "a_form_element__parent a_form_element__parent_not_empty" }, [
			(this.label || this.labelScreenReader) && p(o, {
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
			p(a, {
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
				this.showToolbar && p(le),
				this.errorSummaryPosition === "top" && t,
				n[this.modeLocal](),
				this.errorSummaryPosition === "bottom" && t,
				this.showStatusBar && p(u),
				p("p", {
					id: `${this.htmlIdLocal}_keyboard_hint`,
					class: "a_sr_only"
				}, this.translate(this.keyboardHint)),
				p("span", {
					class: "a_sr_only",
					role: "status"
				}, this.API.announcement.value)
			]),
			p(i, {
				hideWithoutTranslation: this.hideHelpTextWithoutTranslation,
				id: this.helpTextId,
				alwaysTranslate: this.alwaysTranslate,
				html: this.helpText,
				extra: this.extra
			}),
			this.isErrors && p(r, {
				id: this.errorsId,
				alwaysTranslate: this.alwaysTranslate,
				errors: this.errors,
				errorsClass: this.errorsClass
			})
		])]);
	}
};
//#endregion
export { S as default };
