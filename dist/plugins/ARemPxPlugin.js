import { defaultRemPx as e, remPx as t } from "../compositionAPI/ARemPxAPI.js";
import { isBrowser as n } from "../utils/isBrowser.js";
// src/plugins/ARemPxPlugin.js
var r = { install(r, { changeFontSize: i = () => {}, defaultRemPx: a = 16 } = {}) {
	if (e.value = a, !n()) return;
	let o = document.createElement("div");
	o.style.position = "absolute", o.style.visibility = "hidden", o.style.height = "1rem", o.style.width = "1rem", document.body.appendChild(o), new ResizeObserver(() => {
		let e = o.offsetHeight;
		e !== t.value && (t.value = e, i(e));
	}).observe(o);
} };
export { r as default };
