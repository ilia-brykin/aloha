import { isBrowser as e } from "../utils/isBrowser.js";
import t from "../ATranslation/compositionAPI/ATranslationAPI.js";
import n from "../ATranslation/compositionAPI/UtilsAPI.js";
import { computed as r, onMounted as i, ref as a, toRef as o, watch as s } from "vue";
//#region src/compositionAPI/APageTabTitleAPI.js
var c = a("");
function l(a) {
	let l = o(a, "title"), u = o(a, "extra"), { translationChanges: d } = t(), { isPlaceholderTranslate: f, getTranslatedText: p } = n(), m = r(() => {
		if (d.value) return f(c.value) ? p({ placeholder: c.value }) : c.value;
	}), h = r(() => {
		if (d.value) return f(l.value) ? p({
			placeholder: l.value,
			extra: u.value
		}) : l.value;
	}), g = () => {
		if (!e()) return;
		let t = "";
		h.value ? (t = h.value, m.value && (t += ` - ${m.value}`)) : m.value && (t = m.value), document.title = t;
	};
	i(() => {
		g();
	}), s(h, () => {
		g();
	});
}
function u(e = "") {
	c.value = e;
}
//#endregion
export { l as default, u as setBaseTitle };
