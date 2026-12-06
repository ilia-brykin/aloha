import { toRef as e } from "vue";
//#region src/ui/AInputOtp/compositionAPI/InputAPI.js
function t(t, { charsLocal: n, clearChar: r = () => {}, focusInput: i = () => {}, setText: a = () => 0 }) {
	let o = e(t, "disabled"), s = e(t, "length"), c = ({ value: e, oldChar: t }) => !t || e.length < 2 ? e : e.startsWith(t) ? e.slice(t.length) : e.endsWith(t) ? e.slice(0, -t.length) : e;
	return {
		onInput: ({ $event: e, index: t }) => {
			let o = e.target, l = o.value, u = n.value[t] || "";
			if (l === "") {
				r({ index: t });
				return;
			}
			let d = a({
				text: c({
					value: l,
					oldChar: u
				}),
				index: t
			});
			o.value = n.value[t] || "", d && i({ index: Math.min(t + d, s.value - 1) });
		},
		onPaste: ({ $event: e, index: t }) => {
			if (e.preventDefault(), o.value) return;
			let n = (e.clipboardData?.getData("text") || "").trim();
			if (!n) return;
			let r = n.length >= s.value ? 0 : t, c = a({
				text: n,
				index: r,
				triggerDetails: "paste"
			});
			c && i({ index: Math.min(r + c, s.value - 1) });
		}
	};
}
//#endregion
export { t as default };
