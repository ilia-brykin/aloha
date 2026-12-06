import { AVATAR_COLORS_AUTO as e } from "../const/index.js";
import { computed as t, toRef as n } from "vue";
//#region src/AAvatar/compositionAPI/ColorAPI.js
function r(t = "") {
	let n = 2166136261;
	for (let e of String(t)) n ^= e.codePointAt(0), n = Math.imul(n, 16777619);
	return e[(n >>> 0) % e.length];
}
function i(e) {
	let i = n(e, "color"), a = n(e, "name");
	return { colorClass: t(() => i.value === "auto" ? `a_avatar_${a.value ? r(a.value) : "gray"}` : `a_avatar_${i.value}`) };
}
//#endregion
export { i as default, r as getColorForText };
