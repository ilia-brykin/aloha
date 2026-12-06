import { setI18n as e, setLanguage as t, updateTranslation as n } from "../ATranslation/compositionAPI/ATranslationAPI.js";
import { ref as r } from "vue";
import { isFunction as i } from "lodash-es";
//#region src/plugins/AI18nPlugin.js
var a = r({ replaceText: void 0 }), o = (e = {}) => {
	i(e?.replaceText) && (a.value.replaceText = e?.replaceText);
}, s = { install: (r, i, a, s = {}) => {
	e(i), t(a), n(), o(s);
} };
//#endregion
export { s as default, a as translateConfig };
