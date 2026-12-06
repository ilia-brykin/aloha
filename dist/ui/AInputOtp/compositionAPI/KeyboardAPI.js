import { toRef as e } from "vue";
//#region src/ui/AInputOtp/compositionAPI/KeyboardAPI.js
function t(t, { charsLocal: n, clearChar: r = () => {}, focusInput: i = () => {} }) {
	let a = e(t, "length"), o = (e) => getComputedStyle(e.target).direction === "rtl";
	return { onKeydown: ({ $event: e, index: t }) => {
		let s = a.value - 1, c = o(e) ? -1 : 1;
		switch (e.key) {
			case "Backspace":
				e.preventDefault(), n.value[t] ? r({ index: t }) : t > 0 && (r({ index: t - 1 }), i({ index: t - 1 }));
				break;
			case "Delete":
				e.preventDefault(), r({ index: t });
				break;
			case "ArrowLeft":
				e.preventDefault(), i({ index: Math.min(Math.max(t - c, 0), s) });
				break;
			case "ArrowRight":
				e.preventDefault(), i({ index: Math.min(Math.max(t + c, 0), s) });
				break;
			case "Home":
				e.preventDefault(), i({ index: 0 });
				break;
			case "End": e.preventDefault(), i({ index: s });
		}
	} };
}
//#endregion
export { t as default };
