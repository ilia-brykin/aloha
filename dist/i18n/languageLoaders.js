//#region src/i18n/languageLoaders.js
var e = {
	ar: () => import("./languages/ar.js"),
	de: () => import("./languages/de.js"),
	en: () => import("./languages/en.js"),
	es: () => import("./languages/es.js"),
	fr: () => import("./languages/fr.js"),
	hr: () => import("./languages/hr.js"),
	it: () => import("./languages/it.js"),
	nl: () => import("./languages/nl.js"),
	pl: () => import("./languages/pl.js"),
	ru: () => import("./languages/ru.js"),
	uk: () => import("./languages/uk.js")
};
//#endregion
export { e as default };
