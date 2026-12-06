import e from "../../../AIcon/AIcon.js";
import t from "../../../ADropdown/ADropdown.js";
import { IconChevron as n, IconDots as r, IconError as i } from "../utils/icons.js";
import { getAt as a } from "../utils/jsonPointer.js";
import { splitVariables as o } from "../utils/variables.js";
import { getRowId as s } from "../utils/ids.js";
import c from "../AJsonEditorEditor/AJsonEditorEditor.js";
import l from "./compositionAPI/ActionsAPI.js";
import { computed as u, h as d, inject as f, ref as p } from "vue";
import { isArray as m, isFunction as h } from "lodash-es";
//#region src/ui/AJsonEditor/AJsonEditorRow/AJsonEditorRow.js
function g(e, t) {
	let n = m(e.props) ? e.props : Object.keys(e.props || {});
	return Object.fromEntries(Object.entries(t).filter(([e]) => e === "value" || e === "path" || n.includes(e)));
}
var _ = {
	name: "AJsonEditorRow",
	props: {
		isDragged: {
			type: Boolean,
			required: !1
		},
		isDropTarget: {
			type: Boolean,
			required: !1
		},
		row: {
			type: Object,
			required: !0
		},
		rowIndex: {
			type: Number,
			required: !0
		}
	},
	emits: [
		"dragEnd",
		"dragOver",
		"dragStart",
		"drop"
	],
	setup(e) {
		let t = f("aJsonEditor"), n = p(!1), r = u(() => s(t.htmlIdLocal.value, e.row.pointer)), i = u(() => `${r.value}_errors`), o = u(() => t.activePointer.value === e.row.pointer), c = u(() => t.editState.value?.pointer === e.row.pointer ? t.editState.value.part : null), d = u(() => t.errorsByPointer.value.get(e.row.pointer) || []), m = u(() => e.row.isExpanded ? 0 : t.errorCountsInside.value.get(e.row.pointer) || 0), g = u(() => t.currentMatch.value?.pointer === e.row.pointer), _ = u(() => e.row.isMore ? {} : t.resolveType({
			value: e.row.value,
			pointer: e.row.pointer,
			tokens: e.row.tokens
		})), v = u(() => e.row.tokens.length ? `${e.row.key}` : t.rootNameText.value), y = u(() => {
			let n = t.resolvedDocument.value;
			return n === void 0 ? e.row.value : a(n, e.row.tokens);
		}), b = u(() => t.translate(e.row.type === "array" ? "_A_JSON_EDITOR_COUNT_ITEMS_" : "_A_JSON_EDITOR_COUNT_KEYS_", { count: e.row.childCount })), x = u(() => {
			let n = y.value;
			if (e.row.isContainer) return b.value;
			let r = t.props.displayFormatters?.[_.value.name] || t.props.displayFormatters?.[e.row.type];
			return h(r) ? `${r(n, { pointer: e.row.pointer })}` : n === null ? "null" : `${n}`;
		}), S = u(() => typeof y.value == "string" ? y.value.split("\n") : []), C = u(() => {
			if (e.row.isMore) return t.translate("_A_JSON_EDITOR_SHOW_MORE_", { count: Math.min(e.row.rest, t.props.arrayPageSize) });
			let n = t.translate(_.value.label), r = e.row.isContainer ? [
				v.value,
				n,
				x.value
			] : [`${v.value}: ${x.value === "" ? t.translate("_A_JSON_EDITOR_EMPTY_STRING_") : x.value.replace(/\n/g, " ")}`, n];
			return S.value.length > 1 && r.push(t.translate("_A_JSON_EDITOR_LINES_", { count: S.value.length })), m.value && r.push(t.translate("_A_JSON_EDITOR_ERRORS_INSIDE_", { count: m.value })), t.isReadonly(e.row.tokens) && !t.isReadonlyAll.value && r.push(t.translate("_A_JSON_EDITOR_READONLY_")), r.join(", ");
		}), { actions: w } = l(e, {
			API: t,
			type: _
		});
		return {
			API: t,
			actions: w,
			editPart: c,
			errors: d,
			errorsId: i,
			errorsInside: m,
			isActive: o,
			isHovered: n,
			isMatch: g,
			keyText: v,
			lines: S,
			onClick: (n) => {
				let r = e.row.pointer;
				n?.ctrlKey || n?.metaKey ? t.toggleSelected(r) : n?.shiftKey ? t.selectRange(r) : t.selected.value.size && (t.clearSelection(), t.selectionAnchor.value = r), t.setActive(r);
			},
			onDblclick: (n) => {
				n.target.closest(".a_json_editor__key_text") && t.canRename(e.row.tokens) ? t.startEdit(e.row.pointer, "key") : !e.row.isContainer && t.canEditValue(e.row.tokens) && t.startEdit(e.row.pointer, e.row.type === "null" ? "type" : "value");
			},
			onFocus: (n) => {
				n.target === n.currentTarget && t.setActive(e.row.pointer);
			},
			rowId: r,
			rowLabel: C,
			type: _,
			valueText: x,
			viewValue: y
		};
	},
	render() {
		let a = this.row, s = this.API, l = s.props, u = s.rows.value.length > l.virtualThreshold, f = {
			id: this.rowId,
			role: "row",
			tabindex: this.isActive ? 0 : -1,
			"aria-level": a.level,
			"aria-rowindex": u ? this.rowIndex : void 0,
			style: {
				"--a_json_editor_level": a.level - 1,
				height: u ? `${l.rowHeight}px` : void 0
			},
			onFocus: this.onFocus,
			onClick: this.onClick
		};
		if (a.isMore) return d("div", {
			...f,
			class: ["a_json_editor__row a_json_editor__row_more", { a_json_editor__row_active: this.isActive }],
			onClick: () => s.showMore(a.parentPointer)
		}, [d("div", {
			role: "gridcell",
			class: "a_json_editor__cell a_json_editor__cell_more"
		}, this.rowLabel)]);
		let p = (e) => s.getHighlightParts(e).map((e) => e.isMatch ? d("mark", { class: "a_json_editor__mark" }, e.text) : e.text), m = () => this.editPart === "key" ? d(c, {
			row: a,
			part: "key"
		}) : d("span", { class: ["a_json_editor__key_text", {
			a_json_editor__key_text_index: a.isIndex,
			a_json_editor__key_text_root: !a.tokens.length
		}] }, a.isIndex && !l.showIndexes ? "" : p(this.keyText)), h = () => {
			if (this.editPart === "value") return d(c, {
				row: a,
				part: "value"
			});
			let e = this.viewValue;
			if (a.isContainer) return l.showCounts && d("span", { class: "a_json_editor__count" }, [
				d("span", { "aria-hidden": "true" }, a.type === "array" ? "[ " : "{ "),
				this.valueText,
				d("span", { "aria-hidden": "true" }, a.type === "array" ? " ]" : " }")
			]);
			let t = s.slots[`value-${this.type.name}`] || s.slots.value;
			if (t) return t({
				value: e,
				path: a.pointer,
				tokens: a.tokens,
				type: this.type.name
			});
			if (this.type.pluginType?.view) return d(this.type.pluginType.view, g(this.type.pluginType.view, {
				value: e,
				path: a.pointer,
				tokens: a.tokens,
				readonly: !s.canEditValue(a.tokens) || !!s.resolvedDocument.value,
				setValue: (e) => s.setValue(a.tokens, e),
				translate: (e, t) => s.translate(e, t)
			}));
			if (typeof e == "string" && !s.resolvedDocument.value) {
				if (e === "") return d("span", { class: "a_json_editor__value a_json_editor__value_empty" }, "\"\"");
				let t = l.stringMaxLength, n = this.lines.length > 3, r = n ? this.lines.slice(0, 3).join("\n") : e;
				t && r.length > t && (r = `${r.slice(0, t)}…`);
				let i = r;
				return d("span", {
					class: ["a_json_editor__value a_json_editor__value_string", { a_json_editor__value_multiline: this.lines.length > 1 }],
					title: i === e ? void 0 : e
				}, [...o(i, s.variablePattern.value).map((e) => {
					if (e.variable) {
						let t = !s.props.variables || s.variablesByName.value.has(e.variable);
						return d("span", {
							class: ["a_json_editor__variable", { a_json_editor__variable_unknown: !t }],
							title: e.raw
						}, p(e.variable));
					}
					return p(e.text);
				}), n && d("span", { class: "a_json_editor__more_lines" }, ` ${s.translate("_A_JSON_EDITOR_MORE_LINES_", { count: this.lines.length - 3 })}`)]);
			}
			return d("span", { class: [
				"a_json_editor__value",
				`a_json_editor__value_${a.type}`,
				{ a_json_editor__value_resolved: !!s.resolvedDocument.value }
			] }, p(this.valueText));
		}, _ = () => this.editPart === "type" ? d(c, {
			row: a,
			part: "type"
		}) : d("span", { class: ["a_json_editor__type", `a_json_editor__type_${this.type.name}`] }, s.translate(this.type.label)), v = this.errors, y = v.some((e) => e.level === "error"), b = !!this.editPart;
		return d("div", {
			...f,
			class: ["a_json_editor__row", {
				a_json_editor__row_active: this.isActive,
				a_json_editor__row_dragged: this.isDragged,
				a_json_editor__row_drop: this.isDropTarget,
				a_json_editor__row_editing: b,
				a_json_editor__row_error: y,
				a_json_editor__row_warning: !y && v.length > 0,
				a_json_editor__row_match: this.isMatch,
				a_json_editor__row_readonly: s.isReadonly(a.tokens),
				a_json_editor__row_selected: s.isSelected(a.pointer)
			}],
			"aria-selected": l.selectable && a.tokens.length ? `${s.isSelected(a.pointer)}` : void 0,
			"aria-label": this.rowLabel,
			"aria-expanded": a.isContainer ? `${a.isExpanded}` : void 0,
			"aria-setsize": a.setsize,
			"aria-posinset": a.posinset,
			"aria-describedby": v.length ? this.errorsId : void 0,
			draggable: !b && s.canMove(a.tokens) ? "true" : void 0,
			onDblclick: this.onDblclick,
			onMouseenter: () => {
				this.isHovered = !0;
			},
			onMouseleave: () => {
				this.isHovered = !1;
			},
			onDragstart: (e) => this.$emit("dragStart", a, e),
			onDragover: (e) => this.$emit("dragOver", a, e),
			onDrop: (e) => this.$emit("drop", a, e),
			onDragend: () => this.$emit("dragEnd")
		}, [
			d("div", {
				role: "gridcell",
				class: "a_json_editor__cell a_json_editor__cell_key"
			}, [
				d("span", {
					class: ["a_json_editor__toggle", {
						a_json_editor__toggle_open: a.isExpanded,
						a_json_editor__toggle_hidden: !a.isContainer
					}],
					"aria-hidden": "true",
					onClick: (e) => {
						e.stopPropagation(), a.isContainer && (s.setActive(a.pointer), s.toggleNode(a.pointer));
					}
				}, [d(e, {
					icon: n,
					class: "a_json_editor__toggle__icon"
				})]),
				m(),
				!a.isContainer && d("span", {
					class: "a_json_editor__colon",
					"aria-hidden": "true"
				}, ":")
			]),
			d("div", {
				role: "gridcell",
				class: "a_json_editor__cell a_json_editor__cell_value"
			}, [h(), v.length > 0 && d("span", {
				id: this.errorsId,
				class: "a_json_editor__row_errors"
			}, v.map((e) => d("span", { class: `a_json_editor__row_error a_json_editor__row_error_${e.level}` }, s.translate(e.message, e.extra))))]),
			l.showTypes && d("div", {
				role: "gridcell",
				class: "a_json_editor__cell a_json_editor__cell_type"
			}, [_()]),
			d("div", {
				role: "gridcell",
				class: "a_json_editor__cell a_json_editor__cell_actions"
			}, [this.errorsInside > 0 && d("span", {
				class: "a_json_editor__errors_inside",
				title: s.translate("_A_JSON_EDITOR_ERRORS_INSIDE_", { count: this.errorsInside }),
				"aria-hidden": "true"
			}, [d(e, {
				icon: i,
				class: "a_json_editor__errors_inside__icon"
			}), `${this.errorsInside}`]), (this.isActive || this.isHovered) && this.actions.length > 0 && !s.isReadonlyAll.value && d(t, {
				class: "a_json_editor__actions",
				actions: this.actions,
				buttonClass: "a_btn a_btn_transparent_secondary a_btn_small a_json_editor__actions_button",
				buttonIconLeft: r,
				buttonTextScreenReader: s.translate("_A_JSON_EDITOR_ACTIONS_", { key: this.keyText }),
				buttonTitle: s.translate("_A_JSON_EDITOR_ACTIONS_", { key: this.keyText }),
				buttonAttributes: { tabindex: "-1" },
				placement: "bottom-end",
				inBody: !s.isFullscreen.value,
				hasCaret: !1
			})])
		]);
	}
};
//#endregion
export { _ as default };
