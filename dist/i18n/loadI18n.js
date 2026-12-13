import { updateI18nForLanguage as e, updateTranslation as t } from "../ATranslation/compositionAPI/ATranslationAPI.js";
import n from "./languageLoaders.js";
import { isFunction as r, isString as i, uniq as a } from "lodash-es";
//#region src/i18n/loadI18n.js
async function o(e) {
	let t = r(e) ? await e() : e;
	return t?.default || t || {};
}
async function s(r, { i18n: s = {} } = {}) {
	let c = a([r].flat().filter(i));
	return await Promise.all(c.map(async (t) => {
		let r = Object.hasOwn(n, t) ? await n[t]() : void 0, i = Object.hasOwn(s, t) ? await o(s[t]) : void 0;
		e({
			language: t,
			i18n: {
				...r?.default,
				...i
			}
		});
	})), t(), c;
}
//#endregion
export { s as default, s as loadI18n };
