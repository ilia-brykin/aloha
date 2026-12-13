import e from "../../compositionAPI/AMobileAPI.js";
import t from "./ATranslationAPI.js";
import n from "./UtilsAPI.js";
import { computed as r, toRef as i } from "vue";
import { forEach as a, isArray as o, isPlainObject as s, isUndefined as c } from "lodash-es";
//#region src/ATranslation/compositionAPI/TextAPI.js
function l(l) {
	let u = i(l, "alwaysTranslate"), d = i(l, "extra"), f = i(l, "text"), { isPlaceholderTranslate: p, getTranslatedText: m } = n(), { isMobileWidth: h } = e(), { translationChanges: g } = t(), _ = r(() => s(f.value) ? h.value ? f.value.mobile : f.value.desktop : f.value), v = r(() => o(f.value)), y = r(() => v.value ? f.value.length > 0 : !c(_.value));
	return {
		hasText: y,
		textLocalOptions: r(() => {
			let e = {
				text: void 0,
				dataTranslateText: void 0
			};
			if (!g.value) return e;
			if (y.value) {
				let t = v.value ? f.value : [_.value], n = "", r = "";
				a(t, (e) => {
					(e || e === 0) && (n && (n += " ", r += " "), p(e) ? (n += m({
						placeholder: e,
						extra: d.value,
						alwaysTranslate: u.value
					}), r += e) : n += e);
				}), e.text = n || void 0, e.dataTranslateText = r || void 0;
			}
			return e;
		})
	};
}
//#endregion
export { l as default };
