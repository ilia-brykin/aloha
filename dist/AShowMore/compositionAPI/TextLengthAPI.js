import { getTranslatedText as e } from "../../ATranslation/compositionAPI/UtilsAPI.js";
import { computed as t, ref as n, toRef as r } from "vue";
//#region src/AShowMore/compositionAPI/TextLengthAPI.js
function i(i, { isOpen: a = n(!1) }) {
	let o = t(() => {
		let t = e({
			placeholder: i.text,
			alwaysTranslate: i.alwaysTranslate
		});
		return t == null ? t : String(t);
	}), s = r(i, "textLength"), c = t(() => !!(o.value && s.value)), l = t(() => s.value >= o.value.length), u = t(() => c.value && l.value), d = t(() => {
		let e = o.value.slice(0, s.value), t = /\S/.test(o.value.charAt(s.value)) && /\S$/.test(e), n = e.search(/\s\S*$/);
		return t && n > 0 && (e = e.slice(0, n)), e = e.trimEnd().replace(/[\s.,;:!?…-]+$/, ""), `${e}…`;
	});
	return {
		hasTextAndLength: c,
		isBtnHiddenDependentOnTextLength: u,
		isTextShorterThanTextLength: l,
		textLocal: t(() => {
			if (c.value) {
				if (l.value) return o.value;
				if (!a.value) return d.value;
			}
			return o.value;
		})
	};
}
//#endregion
export { i as default };
