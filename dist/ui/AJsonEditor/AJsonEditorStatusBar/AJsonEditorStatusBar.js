import { walk as e } from "../utils/jsonPointer.js";
import { computed as t, h as n, inject as r } from "vue";
//#region src/ui/AJsonEditor/AJsonEditorStatusBar/AJsonEditorStatusBar.js
var i = {
	name: "AJsonEditorStatusBar",
	setup() {
		let n = r("aJsonEditor"), i = t(() => {
			let t = 0;
			return n.document.value !== void 0 && e(n.document.value, () => {
				t++;
			}), t;
		}), a = t(() => {
			let e = n.tokensOf(n.activePointer.value);
			return [[], ...e.map((t, n) => e.slice(0, n + 1))];
		}), o = t(() => n.validationErrors.value.filter((e) => e.level === "error").length), s = t(() => n.validationErrors.value.filter((e) => e.level === "warning").length);
		return {
			API: n,
			breadcrumbs: a,
			errorCount: o,
			isRemovedLast: t(() => n.history.value[n.historyIndex.value]?.label === "_A_JSON_EDITOR_HISTORY_REMOVE_"),
			nodeCount: i,
			warningCount: s
		};
	},
	render() {
		let e = this.API, t = (t, n) => e.translate(t, n), r = this.breadcrumbs.length - 1;
		return n("div", { class: "a_json_editor__status" }, [
			e.mode.value !== "code" && n("nav", {
				class: "a_json_editor__breadcrumbs",
				"aria-label": t("_A_JSON_EDITOR_PATH_")
			}, [n("ol", { class: "a_json_editor__breadcrumbs__list" }, this.breadcrumbs.map((t, i) => n("li", {
				key: i,
				class: "a_json_editor__breadcrumbs__item"
			}, [i === r ? n("span", { "aria-current": "location" }, t.length ? `${t[t.length - 1]}` : e.rootNameText.value) : n("button", {
				type: "button",
				class: "a_btn a_btn_link a_btn_small a_json_editor__breadcrumbs__button",
				onClick: () => e.focusPath(t)
			}, t.length ? `${t[t.length - 1]}` : e.rootNameText.value)])))]),
			n("span", { class: "a_json_editor__status__count" }, t("_A_JSON_EDITOR_NODES_", { count: this.nodeCount })),
			e.selected.value.size > 0 && n("span", { class: "a_json_editor__status__selection" }, [
				t("_A_JSON_EDITOR_SELECTED_", { count: e.selected.value.size }),
				" ",
				n("button", {
					type: "button",
					class: "a_btn a_btn_link a_btn_small",
					onClick: e.copySelected
				}, t("_A_JSON_EDITOR_ACTION_COPY_NODE_")),
				!e.isReadonlyAll.value && n("button", {
					type: "button",
					class: "a_btn a_btn_link a_btn_small",
					onClick: e.removeSelected
				}, t("_A_JSON_EDITOR_ACTION_REMOVE_")),
				n("button", {
					type: "button",
					class: "a_btn a_btn_link a_btn_small",
					onClick: () => e.clearSelection()
				}, t("_A_JSON_EDITOR_CLEAR_SELECTION_"))
			]),
			(this.errorCount > 0 || this.warningCount > 0) && n("button", {
				type: "button",
				class: "a_btn a_btn_link a_btn_small a_json_editor__status__errors",
				"aria-keyshortcuts": "F8",
				onClick: () => e.goToError(1)
			}, t("_A_JSON_EDITOR_ERRORS_COUNT_", {
				errors: this.errorCount,
				warnings: this.warningCount
			})),
			this.isRemovedLast && e.lastRemoved.value && n("span", { class: "a_json_editor__status__removed" }, [
				t("_A_JSON_EDITOR_REMOVED_", { path: e.lastRemoved.value.path }),
				" ",
				n("button", {
					type: "button",
					class: "a_btn a_btn_link a_btn_small",
					onClick: e.undo
				}, t("_A_JSON_EDITOR_UNDO_"))
			]),
			e.slots.status && e.slots.status({
				document: e.document.value,
				activePath: e.activePointer.value
			})
		]);
	}
};
//#endregion
export { i as default };
