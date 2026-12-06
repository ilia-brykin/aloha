import { clamp as e } from "../utils/colorUtils.js";
//#region src/ui/AColorPicker/compositionAPI/KeyboardStepAPI.js
function t({ key: t, shiftKey: n, value: r, min: i, max: a, step: o = 1, largeStep: s = 10, isVertical: c = !1 }) {
	let l = n ? s : o, u;
	switch (t) {
		case "ArrowRight":
			u = c ? void 0 : r + l;
			break;
		case "ArrowLeft":
			u = c ? void 0 : r - l;
			break;
		case "ArrowUp":
			u = r + l;
			break;
		case "ArrowDown":
			u = r - l;
			break;
		case "PageUp":
			u = r + s;
			break;
		case "PageDown":
			u = r - s;
			break;
		case "Home":
			u = i;
			break;
		case "End":
			u = a;
			break;
		default: u = void 0;
	}
	return u === void 0 ? void 0 : e(u, i, a);
}
//#endregion
export { t as getValueForKey };
