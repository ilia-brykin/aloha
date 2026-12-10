import e from "./filterFloat.js";
// src/filters/filterCurrency.js
function t(t, { suffix: n = "€", digits: r = 2, digitGrouping: i = !0 } = {}) {
	return e(t, {
		suffix: n,
		digits: r,
		digitGrouping: i
	});
}
export { t as default };
