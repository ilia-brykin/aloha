import e from "../../../AIcon/AIcon.js";
import { IconFormat as t, IconMinify as n, IconRepair as r } from "../utils/icons.js";
import { formatJson as i, minifyJson as a, parseJson as o } from "../utils/format.js";
import { repairJson as s } from "../utils/repair.js";
import { computed as c, h as l, inject as u, nextTick as d, ref as f, watch as p } from "vue";
import { isEqual as m } from "lodash-es";
//#region src/ui/AJsonEditor/AJsonEditorCode/AJsonEditorCode.js
var h = {
	name: "AJsonEditorCode",
	props: { labelId: {
		type: String,
		required: !1,
		default: void 0
	} },
	setup() {
		let e = u("aJsonEditor"), t = f(void 0), n = f(void 0), r = f(!1), l = f(null), h = () => e.document.value === void 0 ? e.modelParseError.value && typeof e.props.modelValue == "string" ? e.props.modelValue : "" : i(e.document.value, e.formatOptions.value), g = f(h()), _ = c(() => e.codeError.value || e.modelParseError.value);
		return p([e.document, e.formatOptions], () => {
			if (l.value = null, !r.value || e.codeError.value === null) {
				let t = o(g.value, { bigNumbers: e.props.bigNumbers });
				(t.error || !m(t.value, e.document.value) || !r.value) && (g.value = h(), e.codeError.value = null);
			}
		}), {
			API: e,
			applyRepair: () => {
				let n = l.value;
				if (!n || n.error) return;
				let r = e.parseText(n.text), a = r.error ? n.value : r.value;
				g.value = i(a, e.formatOptions.value), e.codeError.value = null, e.replaceDocument(a, {
					label: "_A_JSON_EDITOR_HISTORY_REPAIR_",
					extra: { count: n.changes.length }
				}), l.value = null, e.announce(e.translate("_A_JSON_EDITOR_ANNOUNCE_REPAIRED_", { count: n.changes.length })), t.value?.focus();
			},
			closeRepair: () => {
				l.value = null, t.value?.focus();
			},
			error: _,
			errorText: c(() => {
				let t = _.value;
				return t ? e.translate("_A_JSON_EDITOR_ERROR_SYNTAX_", {
					line: t.line,
					column: t.column
				}) : "";
			}),
			format: (t = !1) => {
				let n = e.parseText(g.value);
				n.error ? e.codeError.value = n.error : (g.value = t ? a(n.value) : i(n.value, e.formatOptions.value), e.announce(e.translate(t ? "_A_JSON_EDITOR_ANNOUNCE_MINIFIED_" : "_A_JSON_EDITOR_ANNOUNCE_FORMATTED_")));
			},
			goToError: () => {
				let e = _.value;
				e && t.value && (t.value.focus(), t.value.setSelectionRange(e.position, e.position + 1));
			},
			openRepair: () => {
				let t = s(g.value);
				l.value = t, e.announce(t.error ? e.translate("_A_JSON_EDITOR_REPAIR_FAILED_") : e.translate("_A_JSON_EDITOR_REPAIR_PREVIEW_", { count: t.changes.length })), d(() => n.value?.focus());
			},
			repairHeadingRef: n,
			repairPreview: l,
			onBlur: () => {
				r.value = !1, e.props.formatOn === "blur" && !e.codeError.value && (g.value = h());
			},
			onFocus: () => {
				r.value = !0;
			},
			onInput: (t) => {
				g.value = t.target.value, l.value = null;
				let n = e.parseText(g.value);
				n.error ? e.codeError.value = n.error : (e.codeError.value = null, m(n.value, e.document.value) || e.replaceDocument(n.value, { mergeKey: "code" }));
			},
			text: g,
			textareaRef: t
		};
	},
	render() {
		let i = this.API, a = `${i.htmlIdLocal.value}_code`, o = `${a}_error`, s = i.isReadonlyAll.value, c = (e, t) => i.translate(e, t), u = this.error, d = this.repairPreview, f = `${a}_repair`;
		return l("div", { class: "a_json_editor__code" }, [
			!s && l("div", {
				class: "a_json_editor__code__toolbar",
				role: "group",
				"aria-label": c("_A_JSON_EDITOR_GROUP_TEXT_")
			}, [l("button", {
				type: "button",
				class: "a_btn a_btn_transparent_secondary a_btn_small a_json_editor__tool",
				onClick: () => this.format(!1)
			}, [l(e, {
				icon: t,
				class: "a_json_editor__tool__icon"
			}), c("_A_JSON_EDITOR_FORMAT_")]), l("button", {
				type: "button",
				class: "a_btn a_btn_transparent_secondary a_btn_small a_json_editor__tool",
				onClick: () => this.format(!0)
			}, [l(e, {
				icon: n,
				class: "a_json_editor__tool__icon"
			}), c("_A_JSON_EDITOR_MINIFY_")])]),
			l("textarea", {
				ref: "textareaRef",
				id: a,
				class: ["a_form_control a_json_editor__code__textarea", { a_form_control_invalid: !!u }],
				value: this.text,
				readonly: s,
				disabled: i.props.disabled,
				spellcheck: "false",
				autocomplete: "off",
				rows: 14,
				style: {
					height: i.props.height,
					maxHeight: i.props.height ? void 0 : i.props.maxHeight
				},
				"aria-labelledby": this.labelId ? `${this.labelId} ${a}_label` : void 0,
				"aria-label": this.labelId ? void 0 : c("_A_JSON_EDITOR_MODE_CODE_"),
				"aria-invalid": u ? "true" : void 0,
				"aria-describedby": u ? o : void 0,
				onInput: this.onInput,
				onFocus: this.onFocus,
				onBlur: this.onBlur
			}),
			l("span", {
				id: `${a}_label`,
				class: "a_sr_only"
			}, c("_A_JSON_EDITOR_MODE_CODE_")),
			u && l("p", {
				id: o,
				class: "a_json_editor__code__error"
			}, [
				this.errorText,
				" ",
				l("button", {
					type: "button",
					class: "a_btn a_btn_link a_btn_small",
					onClick: this.goToError
				}, c("_A_JSON_EDITOR_GO_TO_ERROR_")),
				!s && l("button", {
					type: "button",
					class: "a_btn a_btn_link a_btn_small a_json_editor__repair_button",
					"aria-expanded": `${!!d}`,
					"aria-controls": d ? f : void 0,
					onClick: this.openRepair
				}, [l(e, {
					icon: r,
					class: "a_json_editor__tool__icon"
				}), c("_A_JSON_EDITOR_REPAIR_")])
			]),
			u && d && l("section", {
				id: f,
				class: "a_json_editor__repair",
				"aria-labelledby": `${f}_heading`
			}, [
				l("h3", {
					ref: "repairHeadingRef",
					id: `${f}_heading`,
					class: "a_json_editor__repair__heading",
					tabindex: "-1"
				}, d.error ? c("_A_JSON_EDITOR_REPAIR_FAILED_") : c("_A_JSON_EDITOR_REPAIR_PREVIEW_", { count: d.changes.length })),
				d.changes.length > 0 && l("ul", { class: "a_json_editor__repair__list" }, d.changes.map((e, t) => l("li", {
					key: t,
					class: "a_json_editor__repair__item"
				}, [
					l("span", { class: "a_json_editor__repair__line" }, c("_A_JSON_EDITOR_REPAIR_LINE_", { line: e.line })),
					" ",
					c(e.message)
				]))),
				!d.error && l("pre", {
					class: "a_json_editor__repair__result",
					tabindex: "0",
					"aria-label": c("_A_JSON_EDITOR_REPAIR_RESULT_")
				}, d.text.trim()),
				l("div", { class: "a_json_editor__repair__actions" }, [!d.error && l("button", {
					type: "button",
					class: "a_btn a_btn_primary a_btn_small",
					onClick: this.applyRepair
				}, c("_A_JSON_EDITOR_REPAIR_APPLY_")), l("button", {
					type: "button",
					class: "a_btn a_btn_secondary a_btn_small",
					onClick: this.closeRepair
				}, c("_A_JSON_EDITOR_REPAIR_CANCEL_"))])
			])
		]);
	}
};
//#endregion
export { h as default };
