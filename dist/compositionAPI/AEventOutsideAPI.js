import { computed as e, onBeforeUnmount as t } from "vue";
import { forEach as n } from "lodash-es";
//#region src/compositionAPI/AEventOutsideAPI.js
var r = 600;
function i({ $elements: i = e(() => []), clickOutsideCallback: a = () => {} }) {
	let o = "ontouchend" in document ? ["touchstart", "click"] : ["click"], s = 0, c = (e) => {
		if (e.type === "touchstart") s = Date.now();
		else if (Date.now() - s < r) return;
		let t = !1;
		n(i.value, (n) => {
			if (n && (n === e.target || n.contains(e.target))) return t = !0, !1;
		}), t || a();
	}, l = () => {
		o.forEach((e) => document.addEventListener(e, c));
	}, u = () => {
		o.forEach((e) => document.removeEventListener(e, c));
	};
	return t(() => u()), {
		setEventClickOutside: l,
		destroyEventClickOutside: u
	};
}
//#endregion
export { i as default };
