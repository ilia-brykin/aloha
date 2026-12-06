import { computed as e, ref as t } from "vue";
//#region src/ui/ARate/compositionAPI/KeyboardAPI.js
function n(n, { clear: r = () => {}, hoverValue: i = t(void 0), maxLocal: a = e(() => 5), setValue: o = () => {}, step: s = e(() => 1), valueLocal: c = e(() => 0), valueMin: l = e(() => 1) }) {
	return { onKeydown: (e) => {
		if (n.disabled) return;
		i.value = void 0;
		let t = getComputedStyle(e.currentTarget).direction === "rtl" ? -1 : 1, u;
		switch (e.key) {
			case "ArrowRight":
				u = c.value + s.value * t;
				break;
			case "ArrowUp":
				u = c.value + s.value;
				break;
			case "ArrowLeft":
				u = c.value - s.value * t;
				break;
			case "ArrowDown":
				u = c.value - s.value;
				break;
			case "Home":
				u = l.value;
				break;
			case "End":
				u = a.value;
				break;
			case "Delete":
			case "Backspace":
				e.preventDefault(), r();
				return;
			default:
				if (/^\d$/.test(e.key) && +e.key <= a.value) {
					if (u = +e.key, u === 0 && !n.clearable) return;
					break;
				}
				return;
		}
		e.preventDefault(), o({
			value: Math.min(Math.max(u, l.value), a.value),
			triggerDetails: "keyboard"
		});
	} };
}
//#endregion
export { n as default };
