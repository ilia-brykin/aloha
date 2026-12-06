import { formatVariable as e, getVariableQuery as t } from "../../utils/variables.js";
import { computed as n, nextTick as r, ref as i } from "vue";
//#region src/ui/AJsonEditor/AJsonEditorEditor/compositionAPI/VariablePickerAPI.js
function a({ API: a, inputRef: o = i(void 0), text: s = i("") }) {
	let c = i(!1), l = i(0), u = i(null), d = n(() => c.value ? a.findVariables(u.value?.query || "").slice(0, 50) : []), f = () => {
		c.value = !1, u.value = null;
	}, p = () => {
		if (!a.hasVariables.value || !o.value) return;
		let e = t(s.value, o.value.selectionStart ?? s.value.length, a.variablePattern.value);
		e ? (u.value = e, c.value = !0, l.value = 0) : f();
	}, m = () => {
		if (!a.hasVariables.value) return;
		let e = o.value?.selectionStart ?? s.value.length;
		u.value = {
			query: "",
			start: e,
			end: e
		}, c.value = !0, l.value = 0;
	}, h = (t) => {
		let n = u.value || {
			start: s.value.length,
			end: s.value.length
		}, i = e(t.name, a.variablePattern.value);
		s.value = `${s.value.slice(0, n.start)}${i}${s.value.slice(n.end)}`;
		let c = n.start + i.length;
		f(), a.announce(a.translate("_A_JSON_EDITOR_ANNOUNCE_VARIABLE_INSERTED_", { name: t.name })), r(() => {
			o.value?.focus(), o.value?.setSelectionRange?.(c, c);
		});
	};
	return {
		activeIndex: l,
		close: f,
		insert: h,
		isOpen: c,
		onKeydown: (e) => {
			if ((e.ctrlKey || e.metaKey) && e.key === " ") return e.preventDefault(), m(), !0;
			if (!c.value || !d.value.length) return c.value && e.key === "Escape" ? (f(), !0) : !1;
			let t = d.value.length, n = {
				ArrowDown: () => {
					l.value = (l.value + 1) % t;
				},
				ArrowUp: () => {
					l.value = (l.value - 1 + t) % t;
				},
				Home: () => {
					l.value = 0;
				},
				End: () => {
					l.value = t - 1;
				},
				Enter: () => h(d.value[l.value]),
				Tab: () => h(d.value[l.value]),
				Escape: () => f()
			};
			return n[e.key] ? (e.preventDefault(), n[e.key](), !0) : !1;
		},
		openAtCaret: m,
		options: d,
		update: p
	};
}
//#endregion
export { a as default };
