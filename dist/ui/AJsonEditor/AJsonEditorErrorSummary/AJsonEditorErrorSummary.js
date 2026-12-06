import { computed as e, h as t, inject as n, ref as r } from "vue";
//#region src/ui/AJsonEditor/AJsonEditorErrorSummary/AJsonEditorErrorSummary.js
var i = 5, a = {
	name: "AJsonEditorErrorSummary",
	setup() {
		let t = n("aJsonEditor"), a = r(!1), o = e(() => t.validationErrors.value);
		return {
			API: t,
			isAll: a,
			items: o,
			visibleItems: e(() => a.value ? o.value : o.value.slice(0, i))
		};
	},
	render() {
		if (!this.items.length) return null;
		let e = this.API, n = (t, n) => e.translate(t, n), r = `${e.htmlIdLocal.value}_error_summary`, a = this.items.filter((e) => e.level === "error").length, o = this.items.filter((e) => e.level === "warning").length;
		return t("div", {
			id: r,
			class: ["a_json_editor__summary", { a_json_editor__summary_warning: !a }],
			tabindex: "-1"
		}, [
			t("p", {
				id: `${r}_title`,
				class: "a_json_editor__summary__title"
			}, n("_A_JSON_EDITOR_ERRORS_COUNT_", {
				errors: a,
				warnings: o
			})),
			t("ul", {
				class: "a_json_editor__summary__list",
				"aria-labelledby": `${r}_title`
			}, this.visibleItems.map((r, i) => t("li", {
				key: i,
				class: `a_json_editor__summary__item a_json_editor__summary__item_${r.level}`
			}, [t("span", { class: "a_sr_only" }, `${n(`_A_JSON_EDITOR_LEVEL_${r.level.toUpperCase()}_`)}: `), r.isSyntax ? t("span", n(r.message, r.extra)) : t("button", {
				type: "button",
				class: "a_btn a_btn_link a_btn_small a_json_editor__summary__button",
				onClick: () => e.focusPath(r.pointer)
			}, `${e.pathText(e.tokensOf(r.pointer))}: ${n(r.message, r.extra)}`)]))),
			this.items.length > i && t("button", {
				type: "button",
				class: "a_btn a_btn_link a_btn_small",
				"aria-expanded": `${this.isAll}`,
				onClick: () => {
					this.isAll = !this.isAll;
				}
			}, n(this.isAll ? "_A_JSON_EDITOR_SHOW_LESS_" : "_A_JSON_EDITOR_SHOW_ALL_", { count: this.items.length }))
		]);
	}
};
//#endregion
export { a as default };
