import e from "../ATranslation/compositionAPI/ATranslationAPI.js";
import t from "../ATranslation/compositionAPI/UtilsAPI.js";
import { isBrowser as n } from "../utils/isBrowser.js";
import { computed as r, onMounted as i, ref as a, toRef as o, watch as s } from "vue";
// src/compositionAPI/APageTabTitleAPI.js
var c = a("");
function l(a) {
	let l = o(a, "title"), u = o(a, "extra"), { translationChanges: d } = e(), { isPlaceholderTranslate: f, getTranslatedText: p } = t(), m = r(() => {
		if (d.value) return f(c.value) ? p({ placeholder: c.value }) : c.value;
	}), h = r(() => {
		if (d.value) return f(l.value) ? p({
			placeholder: l.value,
			extra: u.value
		}) : l.value;
	}), g = () => {
		if (!n()) return;
		let e = "";
		h.value ? (e = h.value, m.value && (e += ` - ${m.value}`)) : m.value && (e = m.value), document.title = e;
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
export { l as default, u as setBaseTitle };
