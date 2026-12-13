import { formatJson as e } from "../utils/format.js";
import t from "./compositionAPI/VariablePickerAPI.js";
import { parseInputValue as n } from "../utils/types.js";
import { getEnumValues as r } from "../utils/validate.js";
import { getRowId as i } from "../utils/ids.js";
import { computed as a, h as o, inject as s, nextTick as c, onMounted as l, ref as u } from "vue";
import { isEqual as d } from "lodash-es";
//#region src/ui/AJsonEditor/AJsonEditorEditor/AJsonEditorEditor.js
var f = {
	name: "AJsonEditorEditor",
	props: {
		part: {
			type: String,
			required: !0
		},
		row: {
			type: Object,
			required: !0
		}
	},
	setup(o) {
		let f = s("aJsonEditor"), p = u(void 0), m = u(void 0), h = u(null), g = !1, _ = a(() => f.resolveType({
			value: o.row.value,
			pointer: o.row.pointer,
			tokens: o.row.tokens
		})), v = ["string", "variable"].includes(_.value.name) || o.row.type === "string" && !_.value.pluginType?.editor, y = () => o.part === "key" ? `${o.row.key}` : o.part === "type" ? o.row.type : o.row.value === null ? "" : `${o.row.value}`, b = a(() => {
			if (o.part !== "value" || _.value.pluginType?.editor) return null;
			let t = r({
				rules: f.props.rules,
				schema: f.props.schema,
				tokens: o.row.tokens
			});
			if (!t?.length) return null;
			let n = t.map((t) => ({
				value: t,
				text: typeof t == "string" ? t : e(t, { minify: !0 })
			}));
			return t.some((e) => d(e, o.row.value)) || n.unshift({
				value: o.row.value,
				text: f.translate("_A_JSON_EDITOR_ENUM_NOT_ALLOWED_", { value: e(o.row.value, { minify: !0 }) })
			}), n;
		}), x = u(b.value ? `${b.value.findIndex((e) => d(e.value, o.row.value))}` : y()), S = t({
			API: f,
			inputRef: p,
			text: x
		}), C = a(() => o.part === "value" && v && f.props.multilineStrings), w = a(() => Math.max(1, Math.min(x.value.split("\n").length, f.props.multilineMaxRows))), T = a(() => `${i(f.htmlIdLocal.value, o.row.pointer)}_edit_${o.part}`), E = a(() => o.row.tokens.length ? `${o.row.key}` : f.rootNameText.value);
		l(() => {
			c(() => {
				(p.value || m.value?.querySelector("input, select, textarea, button"))?.focus(), p.value?.select?.(), o.part === "value" && v && f.editState.value?.openVariables && (p.value?.setSelectionRange?.(x.value.length, x.value.length), S.openAtCaret());
			});
		});
		let D = ({ focus: e = !0 } = {}) => {
			g = !0, f.stopEdit({ focus: e });
		}, O = () => {
			S.close(), D();
		}, k = async () => {
			if (g) return;
			let e = o.row.tokens;
			if (o.part === "key") {
				let t = await f.rename(e, x.value.trim());
				if (t.error) {
					h.value = f.translate(t.error, t.extra);
					return;
				}
				g = !0, t.tokens ? (f.editState.value = null, f.focusPath(t.tokens)) : D();
				return;
			}
			if (o.part === "type") {
				g = !0, f.editState.value = null, x.value === o.row.type ? f.setActive(o.row.pointer, { focus: !0 }) : await f.changeType(e, x.value);
				return;
			}
			if (b.value) {
				let t = b.value[Number(x.value)];
				t && !d(t.value, o.row.value) && await f.setValue(e, t.value), D();
				return;
			}
			let t = o.row.type === "null" ? "string" : o.row.type, r = n(x.value, t, { bigNumbers: f.props.bigNumbers });
			r.error ? h.value = f.translate(r.error) : (r.value !== o.row.value && await f.setValue(e, r.value), D());
		};
		return {
			API: f,
			commit: k,
			enumOptions: b,
			error: h,
			id: T,
			inputRef: p,
			pluginRef: m,
			isMultiline: C,
			IS_TEXT: v,
			rows: w,
			keyText: E,
			onBlur: () => {
				S.close(), g || k();
			},
			onInput: (e) => {
				x.value = e.target.value, h.value = null, S.update();
			},
			onKeydown: (e) => {
				e.stopPropagation(), !S.onKeydown(e) && (e.key === "Escape" ? (e.preventDefault(), O()) : e.key === "Enter" && e.shiftKey && C.value || (e.key === "Enter" || e.key === "Tab") && (e.preventDefault(), k()));
			},
			onPluginUpdate: async (e) => {
				await f.setValue(o.row.tokens, e, { mergeKey: !0 });
			},
			picker: S,
			text: x,
			type: _
		};
	},
	render() {
		let e = this.API, t = `${this.id}_error`, n = `${e.htmlIdLocal.value}_edit_hint`, r = [n, this.error ? t : void 0].filter(Boolean).join(" "), i = this.error && o("span", {
			id: t,
			class: "a_json_editor__edit_error",
			role: "alert"
		}, this.error), a = o("span", {
			id: n,
			class: "a_sr_only"
		}, e.translate(this.isMultiline ? "_A_JSON_EDITOR_EDIT_HINT_MULTILINE_" : "_A_JSON_EDITOR_EDIT_HINT_"));
		if (this.part === "type") {
			let t = e.typesAllowed.value;
			return o("span", { class: "a_json_editor__edit" }, [o("select", {
				ref: "inputRef",
				id: this.id,
				class: "a_form_control a_form_control_small a_json_editor__edit_select",
				value: this.text,
				"aria-label": e.translate("_A_JSON_EDITOR_EDIT_TYPE_", { key: this.keyText }),
				"aria-describedby": n,
				onChange: (e) => {
					this.text = e.target.value, this.commit();
				},
				onKeydown: this.onKeydown,
				onBlur: this.onBlur
			}, t.map((t) => o("option", { value: t }, e.translate(`_A_JSON_EDITOR_TYPE_${t.toUpperCase()}_`)))), a]);
		}
		if (this.part === "value" && this.type.pluginType?.editor) return o("span", {
			ref: "pluginRef",
			class: "a_json_editor__edit a_json_editor__edit_plugin",
			onKeydown: (t) => {
				t.stopPropagation(), (t.key === "Escape" || t.key === "Enter" && t.target.tagName !== "TEXTAREA") && e.stopEdit();
			}
		}, [o(this.type.pluginType.editor, {
			modelValue: this.row.value,
			label: e.translate("_A_JSON_EDITOR_EDIT_VALUE_", { key: this.keyText }),
			"onUpdate:modelValue": this.onPluginUpdate
		}), o("button", {
			type: "button",
			class: "a_btn a_btn_secondary a_btn_small",
			onClick: () => e.stopEdit()
		}, e.translate("_A_JSON_EDITOR_DONE_"))]);
		if (this.enumOptions) return o("span", { class: "a_json_editor__edit" }, [o("select", {
			ref: "inputRef",
			id: this.id,
			class: "a_form_control a_form_control_small a_json_editor__edit_select",
			value: this.text,
			"aria-label": e.translate("_A_JSON_EDITOR_EDIT_VALUE_", { key: this.keyText }),
			"aria-describedby": n,
			onChange: (e) => {
				this.text = e.target.value;
			},
			onKeydown: this.onKeydown,
			onBlur: this.onBlur
		}, this.enumOptions.map((e, t) => o("option", { value: `${t}` }, e.text))), a]);
		if (this.part === "value" && this.row.type === "boolean") return o("span", { class: "a_json_editor__edit" }, [o("select", {
			ref: "inputRef",
			id: this.id,
			class: "a_form_control a_form_control_small a_json_editor__edit_select",
			value: this.text,
			"aria-label": e.translate("_A_JSON_EDITOR_EDIT_VALUE_", { key: this.keyText }),
			"aria-describedby": n,
			onChange: (e) => {
				this.text = e.target.value;
			},
			onKeydown: this.onKeydown,
			onBlur: this.onBlur
		}, ["true", "false"].map((e) => o("option", { value: e }, e))), a]);
		let s = `${this.id}_variables`, c = this.picker, l = this.part === "value" && this.IS_TEXT && e.hasVariables.value, u = c.options.value, d = l && c.isOpen.value;
		return o("span", { class: "a_json_editor__edit" }, [
			o(this.isMultiline ? "textarea" : "input", {
				ref: "inputRef",
				id: this.id,
				type: this.isMultiline ? void 0 : "text",
				rows: this.isMultiline ? this.rows : void 0,
				class: ["a_form_control a_form_control_small a_json_editor__edit_input", {
					a_form_control_invalid: !!this.error,
					a_json_editor__edit_textarea: this.isMultiline
				}],
				value: this.text,
				inputmode: this.part === "value" && this.row.type === "number" ? "decimal" : void 0,
				spellcheck: "false",
				autocomplete: "off",
				"aria-label": this.part === "key" ? e.translate("_A_JSON_EDITOR_EDIT_KEY_", { key: this.keyText }) : e.translate("_A_JSON_EDITOR_EDIT_VALUE_", { key: this.keyText }),
				"aria-invalid": this.error ? "true" : void 0,
				"aria-describedby": r,
				role: l ? "combobox" : void 0,
				"aria-autocomplete": l ? "list" : void 0,
				"aria-expanded": l ? `${d && u.length > 0}` : void 0,
				"aria-controls": d ? s : void 0,
				"aria-activedescendant": d && u.length ? `${s}_${c.activeIndex.value}` : void 0,
				onInput: this.onInput,
				onKeydown: this.onKeydown,
				onClick: () => c.update(),
				onBlur: this.onBlur
			}),
			l && o("button", {
				type: "button",
				class: "a_btn a_btn_transparent_secondary a_btn_small a_json_editor__insert_variable",
				tabindex: "-1",
				title: e.translate("_A_JSON_EDITOR_ACTION_INSERT_VARIABLE_"),
				"aria-label": e.translate("_A_JSON_EDITOR_ACTION_INSERT_VARIABLE_"),
				onMousedown: (e) => e.preventDefault(),
				onClick: () => {
					c.openAtCaret(), this.inputRef?.focus();
				}
			}, "{ }"),
			d && u.length > 0 && o("ul", {
				id: s,
				class: "a_json_editor__variables",
				role: "listbox",
				"aria-label": e.translate("_A_JSON_EDITOR_VARIABLES_")
			}, u.map((t, n) => o("li", {
				id: `${s}_${n}`,
				key: t.name,
				class: ["a_json_editor__variables__option", { a_json_editor__variables__option_active: n === c.activeIndex.value }],
				role: "option",
				"aria-selected": n === c.activeIndex.value ? "true" : "false",
				onMousedown: (e) => e.preventDefault(),
				onClick: () => c.insert(t)
			}, [
				o("code", { class: "a_json_editor__variables__name" }, t.name),
				t.label && o("span", { class: "a_json_editor__variables__label" }, e.translate(t.label)),
				t.type && o("span", { class: "a_json_editor__variables__type" }, e.translate(`_A_JSON_EDITOR_TYPE_${t.type.toUpperCase()}_`)),
				t.example !== void 0 && o("span", { class: "a_json_editor__variables__example" }, `${t.example}`)
			]))),
			d && !u.length && o("span", { class: "a_json_editor__variables_empty" }, e.translate("_A_JSON_EDITOR_VARIABLES_NONE_")),
			i,
			a
		]);
	}
};
//#endregion
export { f as default };
