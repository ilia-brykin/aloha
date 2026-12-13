import e from "../../compositionAPI/AMobileAPI.js";
import { sanitizeLocal as t } from "../../utils/utils.js";
import n from "./ATranslationAPI.js";
import r from "./UtilsAPI.js";
import { computed as i, toRef as a } from "vue";
import { forEach as o, isArray as s, isNil as c, isPlainObject as l, isUndefined as u } from "lodash-es";
//#region src/ATranslation/compositionAPI/HtmlAPI.js
function d(d, { hasTextAfter: f = i(() => !1), hasTextBefore: p = i(() => !1), textAfterForCurrentDevice: m = i(() => ""), textBeforeForCurrentDevice: h = i(() => "") }) {
	let g = a(d, "alwaysTranslate"), _ = a(d, "extra"), v = a(d, "html"), y = a(d, "safeHtml"), { isPlaceholderTranslate: b, getTranslatedText: x } = r(), { isMobileWidth: S } = e(), { translationChanges: C } = n(), w = i(() => l(y.value) ? S.value ? y.value.mobile : y.value.desktop : y.value), T = i(() => l(v.value) ? S.value ? v.value.mobile : v.value.desktop : v.value), E = i(() => s(y.value)), D = i(() => s(v.value)), O = i(() => E.value ? y.value.length > 0 : !u(w.value)), k = i(() => D.value ? v.value.length > 0 : !u(T.value)), A = i(() => p.value ? `<span>${h.value}</span>` : ""), j = i(() => f.value ? `<span>${m.value}</span>` : ""), M = i(() => {
		let e = {
			safeHtml: void 0,
			html: void 0,
			dataTranslateHtml: void 0,
			dataTranslateSafeHtml: void 0
		};
		if (!C.value) return e;
		if (O.value) {
			let t = E.value ? y.value : [w.value], n = "", r = "";
			o(t, (e) => {
				(e || e === 0) && (n && (n += " ", r += " "), b(e) ? (n += x({
					placeholder: e,
					extra: _.value,
					alwaysTranslate: g.value
				}), r += e) : n += e);
			}), e.safeHtml = n || void 0, e.dataTranslateSafeHtml = r || void 0;
		} else if (k.value) {
			let n = D.value ? v.value : [T.value], r = "", i = "";
			o(n, (e) => {
				(e || e === 0) && (r && (r += " ", i += " "), b(e) ? (r += t(x({
					placeholder: e,
					extra: _.value,
					alwaysTranslate: g.value
				})), i += e) : r += t(e));
			}), e.html = c(r) ? void 0 : r, e.dataTranslateHtml = c(i) ? void 0 : i;
		}
		return e;
	});
	return {
		hasHtml: k,
		hasSafeHtml: O,
		htmlLocalOptions: M,
		htmlLocalWithBeforeAndAfter: i(() => `${A.value}${M.value.safeHtml || M.value.html || ""}${j.value}`)
	};
}
//#endregion
export { d as default };
