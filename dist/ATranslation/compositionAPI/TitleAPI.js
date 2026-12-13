import e from "../../compositionAPI/AMobileAPI.js";
import t from "./ATranslationAPI.js";
import n from "./UtilsAPI.js";
import { computed as r, toRef as i } from "vue";
import { forEach as a, isArray as o, isNil as s, isPlainObject as c } from "lodash-es";
//#region src/ATranslation/compositionAPI/TitleAPI.js
function l(l) {
	let u = i(l, "alwaysTranslate"), d = i(l, "extra"), f = i(l, "title"), { isPlaceholderTranslate: p, getTranslatedText: m } = n(), { isMobileWidth: h } = e(), { translationChanges: g } = t(), _ = r(() => c(f.value) ? h.value ? f.value.mobile : f.value.desktop : f.value), v = r(() => o(f.value)), y = r(() => v.value ? f.value.length > 0 : !(s(_.value) || _.value === ""));
	return { titleLocalOptions: r(() => {
		if (!g.value) return;
		let e = {
			title: void 0,
			dataTranslateTitle: void 0
		};
		if (!y.value) return e;
		let t = v.value ? f.value : [_.value], n = "", r = "";
		return a(t, (e) => {
			(e || e === 0) && (n && (n += " ", r += " "), p(e) ? (n += m({
				placeholder: e,
				extra: d.value,
				alwaysTranslate: u.value
			}), r += e) : n += e);
		}), e.title = n || void 0, e.dataTranslateTitle = r || void 0, e;
	}) };
}
//#endregion
export { l as default };
