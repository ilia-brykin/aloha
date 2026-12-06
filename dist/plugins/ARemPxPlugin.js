import { isBrowser as e } from "../utils/isBrowser.js";
import { defaultRemPx as t, remPx as n } from "../compositionAPI/ARemPxAPI.js";
//#region src/plugins/ARemPxPlugin.js
var r = { install(r, { changeFontSize: i = () => {}, defaultRemPx: a = 16 } = {}) {
	if (t.value = a, !e()) return;
	let o = document.createElement("div");
	o.style.position = "absolute", o.style.visibility = "hidden", o.style.height = "1rem", o.style.width = "1rem", document.body.appendChild(o), new ResizeObserver(() => {
		let e = o.offsetHeight;
		e !== n.value && (n.value = e, i(e));
	}).observe(o);
} };
//#endregion
export { r as default };
