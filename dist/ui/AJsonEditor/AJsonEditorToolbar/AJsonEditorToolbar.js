import e from "../../../AIcon/AIcon.js";
import { IconCode as t, IconCollapseAll as n, IconExpandAll as r, IconEye as i, IconFullscreen as a, IconFullscreenExit as o, IconHistory as s, IconNext as c, IconPrev as l, IconRedo as u, IconReplace as d, IconReset as f, IconSearch as p, IconSplit as m, IconTree as h, IconUndo as g } from "../utils/icons.js";
import { computed as _, h as v, inject as y, nextTick as b, ref as x, watch as S } from "vue";
import { debounce as C } from "lodash-es";
//#region src/ui/AJsonEditor/AJsonEditorToolbar/AJsonEditorToolbar.js
var w = {
	tree: h,
	code: t,
	split: m
}, T = {
	name: "AJsonEditorToolbar",
	setup() {
		let e = y("aJsonEditor"), t = x(!1), n = x(e.searchQuery.value), r = C((t) => {
			e.searchQuery.value = t;
		}, e.props.searchDebounce);
		S(e.searchQuery, (e) => {
			e !== n.value && (n.value = e);
		});
		let i = (e) => {
			n.value = e.target.value, r(n.value);
		}, a = (t) => {
			t.key === "Enter" ? (t.preventDefault(), r.flush(), e.goToMatch(t.shiftKey ? -1 : 1)) : t.key === "Escape" && n.value && (t.preventDefault(), t.stopPropagation(), n.value = "", e.searchQuery.value = "");
		}, o = _(() => e.searchQuery.value ? e.isRegexInvalid.value ? e.translate("_A_JSON_EDITOR_SEARCH_REGEX_INVALID_") : e.matches.value.length ? e.translate("_A_JSON_EDITOR_SEARCH_COUNT_", {
			current: e.searchIndex.value + 1,
			count: e.matches.value.length
		}) : e.translate("_A_JSON_EDITOR_SEARCH_NONE_") : ""), s = (e) => new Date(e).toLocaleTimeString(), c = x(""), l = (t) => b(() => globalThis.document.getElementById(`${e.htmlIdLocal.value}_${t}`)?.focus()), u = () => {
			e.isReplaceOpen.value = !e.isReplaceOpen.value, e.isReplaceOpen.value && l("replace");
		}, d = (t = !1) => (r.flush(), e.replaceMatches(c.value, { all: t }));
		return {
			API: e,
			countText: o,
			formatTime: s,
			isHistoryOpen: t,
			onReplaceKeydown: (t) => {
				t.key === "Enter" ? (t.preventDefault(), d(t.ctrlKey || t.metaKey)) : t.key === "Escape" && (t.preventDefault(), t.stopPropagation(), e.isReplaceOpen.value = !1, l("replace_toggle"));
			},
			onSearchInput: i,
			onSearchKeydown: a,
			replace: d,
			replaceText: c,
			searchText: n,
			toggleReplace: u
		};
	},
	render() {
		let t = this.API, m = t.props, h = t.htmlIdLocal.value, _ = (e, n) => t.translate(e, n), y = m.disabled, b = ({ icon: t, text: n, onClick: r, disabled: i, pressed: a, expanded: o, controls: s, shortcut: c, className: l }) => v("button", {
			type: "button",
			class: ["a_btn a_btn_transparent_secondary a_btn_small a_json_editor__tool", l],
			disabled: i || y,
			title: c ? `${_(n)} (${c})` : _(n),
			"aria-pressed": a === void 0 ? void 0 : `${a}`,
			"aria-expanded": o === void 0 ? void 0 : `${o}`,
			"aria-controls": s,
			"aria-keyshortcuts": c ? c.replace(/\+/g, "+").replace("Ctrl", "Control") : void 0,
			onClick: r
		}, [v(e, {
			icon: t,
			class: "a_json_editor__tool__icon"
		}), v("span", { class: "a_sr_only" }, _(n))]), x = (e, t) => v("div", {
			class: "a_json_editor__toolbar__group",
			role: "group",
			"aria-label": _(e)
		}, t), S = !t.isReadonlyAll.value, C = `${h}_history`, T = t.history.value, E = S && x("_A_JSON_EDITOR_GROUP_HISTORY_", [
			b({
				icon: g,
				text: "_A_JSON_EDITOR_UNDO_",
				onClick: t.undo,
				disabled: !t.canUndo.value,
				shortcut: "Ctrl+Z"
			}),
			b({
				icon: u,
				text: "_A_JSON_EDITOR_REDO_",
				onClick: t.redo,
				disabled: !t.canRedo.value,
				shortcut: "Ctrl+Y"
			}),
			b({
				icon: f,
				text: "_A_JSON_EDITOR_RESET_",
				onClick: t.reset,
				disabled: !t.canReset.value
			}),
			m.showHistory && b({
				icon: s,
				text: "_A_JSON_EDITOR_HISTORY_",
				onClick: () => {
					this.isHistoryOpen = !this.isHistoryOpen;
				},
				expanded: this.isHistoryOpen,
				controls: C,
				className: "a_json_editor__tool_history"
			})
		]), D = x("_A_JSON_EDITOR_GROUP_VIEW_", [
			t.mode.value !== "code" && b({
				icon: r,
				text: "_A_JSON_EDITOR_EXPAND_ALL_",
				onClick: t.expandAll
			}),
			t.mode.value !== "code" && b({
				icon: n,
				text: "_A_JSON_EDITOR_COLLAPSE_ALL_",
				onClick: t.collapseAll
			}),
			...m.modes.length > 1 ? m.modes.map((e) => b({
				icon: w[e],
				text: `_A_JSON_EDITOR_MODE_${e.toUpperCase()}_`,
				onClick: () => t.setMode(e),
				pressed: t.mode.value === e
			})) : [],
			t.hasVariables.value && m.variableValues && b({
				icon: i,
				text: "_A_JSON_EDITOR_SHOW_RESOLVED_",
				onClick: () => {
					t.showResolved.value = !t.showResolved.value;
				},
				pressed: t.showResolved.value
			}),
			m.allowFullscreen && v("button", {
				type: "button",
				class: "a_btn a_btn_transparent_secondary a_btn_small a_json_editor__tool a_json_editor__tool_fullscreen",
				title: _("_A_JSON_EDITOR_FULLSCREEN_"),
				"aria-pressed": `${t.isFullscreen.value}`,
				onClick: () => t.setFullscreen(!t.isFullscreen.value)
			}, [v(e, {
				icon: t.isFullscreen.value ? o : a,
				class: "a_json_editor__tool__icon"
			}), v("span", { class: "a_sr_only" }, _("_A_JSON_EDITOR_FULLSCREEN_"))])
		]), O = `${h}_search`, k = `${h}_search_count`, A = `${h}_replace_group`, j = t.searchOptions.value, M = (e, n, r) => v("button", {
			type: "button",
			class: "a_btn a_btn_transparent_secondary a_btn_small a_json_editor__search_option",
			"aria-pressed": `${r === void 0 ? !!j[n] : j[n] === r}`,
			onClick: () => {
				t.searchOptions.value = {
					...j,
					[n]: r === void 0 ? !j[n] : j[n] === r ? "both" : r
				};
			}
		}, _(e)), N = m.searchable && x("_A_JSON_EDITOR_GROUP_SEARCH_", [
			v("span", { class: "a_json_editor__search" }, [v(e, {
				icon: p,
				class: "a_json_editor__search__icon"
			}), v("input", {
				id: O,
				type: "search",
				class: ["a_form_control a_form_control_small a_json_editor__search__input", { a_form_control_invalid: t.isRegexInvalid.value }],
				value: this.searchText,
				placeholder: _("_A_JSON_EDITOR_SEARCH_"),
				"aria-label": _("_A_JSON_EDITOR_SEARCH_PLACEHOLDER_"),
				"aria-describedby": k,
				"aria-invalid": t.isRegexInvalid.value ? "true" : void 0,
				"aria-keyshortcuts": "Control+F",
				autocomplete: "off",
				spellcheck: "false",
				onInput: this.onSearchInput,
				onKeydown: this.onSearchKeydown
			})]),
			v("span", {
				id: k,
				class: "a_json_editor__search__count",
				role: "status"
			}, this.countText),
			b({
				icon: l,
				text: "_A_JSON_EDITOR_SEARCH_PREV_",
				onClick: () => t.goToMatch(-1),
				disabled: !t.matches.value.length,
				shortcut: "Shift+F3"
			}),
			b({
				icon: c,
				text: "_A_JSON_EDITOR_SEARCH_NEXT_",
				onClick: () => t.goToMatch(1),
				disabled: !t.matches.value.length,
				shortcut: "F3"
			}),
			M("_A_JSON_EDITOR_SEARCH_KEYS_", "searchIn", "keys"),
			M("_A_JSON_EDITOR_SEARCH_VALUES_", "searchIn", "values"),
			M("_A_JSON_EDITOR_SEARCH_CASE_", "caseSensitive"),
			M("_A_JSON_EDITOR_SEARCH_REGEX_", "regex"),
			M("_A_JSON_EDITOR_SEARCH_FILTER_", "filter"),
			t.canReplace.value && v("button", {
				id: `${h}_replace_toggle`,
				type: "button",
				class: "a_btn a_btn_transparent_secondary a_btn_small a_json_editor__tool",
				disabled: y,
				title: `${_("_A_JSON_EDITOR_REPLACE_TOGGLE_")} (Ctrl+H)`,
				"aria-expanded": `${t.isReplaceOpen.value}`,
				"aria-controls": t.isReplaceOpen.value ? A : void 0,
				"aria-keyshortcuts": "Control+H",
				onClick: this.toggleReplace
			}, [v(e, {
				icon: d,
				class: "a_json_editor__tool__icon"
			}), v("span", { class: "a_sr_only" }, _("_A_JSON_EDITOR_REPLACE_TOGGLE_"))])
		]), P = t.matches.value.length > 0, F = m.searchable && t.canReplace.value && t.isReplaceOpen.value && v("div", {
			id: A,
			class: "a_json_editor__replace",
			role: "group",
			"aria-label": _("_A_JSON_EDITOR_REPLACE_GROUP_")
		}, [
			v("label", {
				for: `${h}_replace`,
				class: "a_json_editor__replace__label"
			}, _("_A_JSON_EDITOR_REPLACE_WITH_")),
			v("input", {
				id: `${h}_replace`,
				type: "text",
				class: "a_form_control a_form_control_small a_json_editor__replace__input",
				value: this.replaceText,
				autocomplete: "off",
				spellcheck: "false",
				"aria-describedby": `${k} ${h}_replace_hint`,
				onInput: (e) => {
					this.replaceText = e.target.value;
				},
				onKeydown: this.onReplaceKeydown
			}),
			v("span", {
				id: `${h}_replace_hint`,
				class: "a_sr_only"
			}, _(j.regex ? "_A_JSON_EDITOR_REPLACE_HINT_REGEX_" : "_A_JSON_EDITOR_REPLACE_HINT_")),
			v("button", {
				type: "button",
				class: "a_btn a_btn_secondary a_btn_small",
				disabled: !P || y,
				onClick: () => this.replace(!1)
			}, _("_A_JSON_EDITOR_REPLACE_")),
			v("button", {
				type: "button",
				class: "a_btn a_btn_secondary a_btn_small",
				disabled: !P || y,
				onClick: () => this.replace(!0)
			}, _("_A_JSON_EDITOR_REPLACE_ALL_"))
		]), I = t.pluginToolbar.value.length > 0 && x("_A_JSON_EDITOR_GROUP_MORE_", t.pluginToolbar.value.map((n) => v("button", {
			type: "button",
			class: "a_btn a_btn_transparent_secondary a_btn_small a_json_editor__tool",
			disabled: y,
			onClick: () => n.run({
				document: t.document.value,
				replaceDocument: t.replaceDocument,
				translate: t.translate
			})
		}, [n.icon && v(e, {
			icon: n.icon,
			class: "a_json_editor__tool__icon"
		}), _(n.label)])));
		return v("div", { class: "a_json_editor__toolbar_wrapper" }, [
			v("div", { class: "a_json_editor__toolbar" }, [
				t.slots.toolbarPrepend && t.slots.toolbarPrepend(),
				E,
				D,
				N,
				I,
				t.slots.toolbarAppend && t.slots.toolbarAppend()
			]),
			F,
			this.isHistoryOpen && S && v("div", {
				id: C,
				class: "a_json_editor__history"
			}, [v("p", {
				class: "a_json_editor__history__title",
				id: `${C}_title`
			}, _("_A_JSON_EDITOR_HISTORY_")), v("ol", {
				class: "a_json_editor__history__list",
				"aria-labelledby": `${C}_title`
			}, T.map((e, n) => v("li", {
				key: n,
				class: ["a_json_editor__history__item", {
					a_json_editor__history__item_current: n === t.historyIndex.value,
					a_json_editor__history__item_future: n > t.historyIndex.value
				}]
			}, [v("button", {
				type: "button",
				class: "a_json_editor__history__button",
				"aria-current": n === t.historyIndex.value ? "step" : void 0,
				onClick: () => t.goToHistory(n)
			}, [v("span", { class: "a_json_editor__history__label" }, _(e.label, e.extra)), v("span", { class: "a_json_editor__history__time" }, this.formatTime(e.time))])])))])
		]);
	}
};
//#endregion
export { T as default };
