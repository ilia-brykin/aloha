import { ref as e } from "vue";
//#region src/ui/AInputOtp/compositionAPI/FocusAPI.js
function t(t, { emit: n }, { indexFirstEmpty: r = e(0) }) {
	let i = e([]), a = e(void 0), o = e(!1), s = ({ element: e, index: t }) => {
		e && (i.value[t] = e);
	}, c = ({ index: e }) => {
		let t = i.value[e];
		t && (t.focus(), t.select?.());
	}, l = ({ index: e } = {}) => {
		c({ index: e ?? r.value });
	};
	return {
		blur: () => {
			i.value.forEach((e) => e?.blur());
		},
		clickLabel: () => {
			l();
		},
		focus: l,
		focusInput: c,
		inputRefs: i,
		onBlurInput: (e) => {
			a.value && a.value.contains(e.relatedTarget) || (o.value = !1, n("blur", {
				event: e,
				props: t
			}));
		},
		onFocusInput: (e) => {
			e.target.select?.(), o.value || (o.value = !0, n("focus", {
				event: e,
				props: t
			}));
		},
		rootRef: a,
		setInputRef: s
	};
}
//#endregion
export { t as default };
