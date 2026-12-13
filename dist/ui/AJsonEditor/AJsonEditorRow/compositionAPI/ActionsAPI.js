import { writeClipboardText as e } from "../../compositionAPI/OperationsAPI.js";
import { computed as t } from "vue";
import { isFunction as n } from "lodash-es";
//#region src/ui/AJsonEditor/AJsonEditorRow/compositionAPI/ActionsAPI.js
function r(r, { API: i, type: a = t(() => ({})) }) {
	return { actions: t(() => {
		let t = r.row;
		if (t.isMore) return [];
		let o = t.tokens, s = (e, t) => i.translate(e, t), c = (e, t, { isHidden: n = !1, shortcut: r } = {}) => ({
			type: "button",
			text: r ? `${s(e)} (${r})` : s(e),
			callback: t,
			isHidden: n
		}), l = (e) => ({
			type: "header",
			text: s(e)
		}), u = t.type === "string", d = t.isContainer && i.canAddInside(o), f = i.canAddSibling(o), p = [
			c("_A_JSON_EDITOR_ACTION_EDIT_VALUE_", () => i.startEdit(t.pointer, t.type === "null" ? "type" : "value"), {
				isHidden: t.isContainer || !i.canEditValue(o),
				shortcut: "F2"
			}),
			c("_A_JSON_EDITOR_ACTION_INSERT_VARIABLE_", () => i.startEdit(t.pointer, "value", { openVariables: !0 }), { isHidden: !u || !i.hasVariables.value || !i.canEditValue(o) }),
			c("_A_JSON_EDITOR_ACTION_RENAME_", () => i.startEdit(t.pointer, "key"), {
				isHidden: !i.canRename(o),
				shortcut: "Shift+F2"
			}),
			c("_A_JSON_EDITOR_ACTION_TYPE_", () => i.startEdit(t.pointer, "type"), {
				isHidden: !i.canChangeType(o),
				shortcut: "Alt+F2"
			}),
			c("_A_JSON_EDITOR_ACTION_DUPLICATE_", () => i.duplicate(o), {
				isHidden: !f,
				shortcut: "Ctrl+D"
			}),
			c("_A_JSON_EDITOR_ACTION_SORT_ASC_", () => i.sortKeys(o, "asc"), { isHidden: t.type !== "object" || t.childCount < 2 || i.isReadonly(o) }),
			c("_A_JSON_EDITOR_ACTION_SORT_DESC_", () => i.sortKeys(o, "desc"), { isHidden: t.type !== "object" || t.childCount < 2 || i.isReadonly(o) })
		], m = [
			c("_A_JSON_EDITOR_ACTION_ADD_INSIDE_", () => i.add(o, { position: "end" }), {
				isHidden: !d,
				shortcut: "Insert"
			}),
			c("_A_JSON_EDITOR_ACTION_ADD_BEFORE_", () => i.add(o, { position: "before" }), { isHidden: !f }),
			c("_A_JSON_EDITOR_ACTION_ADD_AFTER_", () => i.add(o, { position: "after" }), { isHidden: !f })
		], h = [
			c("_A_JSON_EDITOR_ACTION_MOVE_UP_", () => i.move(o, -1), {
				isHidden: !i.canMove(o) || t.posinset <= 1,
				shortcut: "Alt+↑"
			}),
			c("_A_JSON_EDITOR_ACTION_MOVE_DOWN_", () => i.move(o, 1), {
				isHidden: !i.canMove(o) || t.posinset >= t.setsize,
				shortcut: "Alt+↓"
			}),
			c("_A_JSON_EDITOR_ACTION_CUT_", () => i.cutNode(o), {
				isHidden: !i.canRemove(o),
				shortcut: "Ctrl+X"
			}),
			c("_A_JSON_EDITOR_ACTION_PASTE_", () => i.paste(o), {
				isHidden: !i.clipboard.value || !d && !f,
				shortcut: "Ctrl+V"
			})
		], g = [
			c("_A_JSON_EDITOR_ACTION_COPY_NODE_", () => i.copyNode(o), { shortcut: "Ctrl+C" }),
			c("_A_JSON_EDITOR_ACTION_COPY_PATH_", () => {
				e(i.pathText(o)), i.announce(s("_A_JSON_EDITOR_ANNOUNCE_COPIED_PATH_", { path: i.pathText(o) }));
			}),
			c("_A_JSON_EDITOR_ACTION_COPY_KEY_", () => {
				e(`${t.key}`), i.announce(s("_A_JSON_EDITOR_ANNOUNCE_COPIED_KEY_", { key: t.key }));
			}, { isHidden: !o.length })
		], _ = {
			value: t.value,
			path: t.pointer,
			tokens: o,
			type: a.value.name
		}, v = [...i.pluginActions.value, ...i.getHooks("getNodeActions").flatMap((e) => e(_) || [])].filter((e) => !n(e.when) || e.when(_)).map((e) => c(e.label, () => i.runAction(e, o), { isHidden: i.isReadonly(o) && !e.isAllowedReadonly })), y = [c("_A_JSON_EDITOR_ACTION_REMOVE_", () => i.remove(o), {
			isHidden: !i.canRemove(o),
			shortcut: "Delete"
		})], b = i.selected.value.size, x = b > 1 && i.isSelected(t.pointer) ? [
			c("_A_JSON_EDITOR_ACTION_COPY_NODE_", () => i.copyNode(o), { shortcut: "Ctrl+C" }),
			c("_A_JSON_EDITOR_ACTION_CUT_", () => i.cutNode(o), {
				isHidden: i.isReadonlyAll.value,
				shortcut: "Ctrl+X"
			}),
			c("_A_JSON_EDITOR_ACTION_MOVE_UP_", () => i.move(o, -1), {
				isHidden: i.isReadonlyAll.value,
				shortcut: "Alt+↑"
			}),
			c("_A_JSON_EDITOR_ACTION_MOVE_DOWN_", () => i.move(o, 1), {
				isHidden: i.isReadonlyAll.value,
				shortcut: "Alt+↓"
			}),
			c("_A_JSON_EDITOR_ACTION_REMOVE_", () => i.remove(o), {
				isHidden: i.isReadonlyAll.value,
				shortcut: "Delete"
			}),
			c("_A_JSON_EDITOR_CLEAR_SELECTION_", () => i.clearSelection(), { shortcut: "Escape" })
		] : [];
		return [
			[s("_A_JSON_EDITOR_GROUP_SELECTION_", { count: b }), x],
			["_A_JSON_EDITOR_GROUP_EDIT_", p],
			["_A_JSON_EDITOR_GROUP_ADD_", m],
			["_A_JSON_EDITOR_GROUP_MOVE_", h],
			["_A_JSON_EDITOR_GROUP_COPY_", g],
			["_A_JSON_EDITOR_GROUP_MORE_", v],
			["_A_JSON_EDITOR_GROUP_REMOVE_", y]
		].flatMap(([e, t]) => {
			let n = t.filter((e) => !e.isHidden);
			return n.length ? [l(e), ...n] : [];
		});
	}) };
}
//#endregion
export { r as default };
