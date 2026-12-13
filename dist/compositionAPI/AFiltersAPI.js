import e from "../filters/filterInitials.js";
import t from "../filters/filterBoolean.js";
import n from "../filters/filterCapitalize.js";
import r from "../filters/filterFloat.js";
import i from "../filters/filterCurrency.js";
import a from "../filters/filterDate.js";
import o from "../filters/filterDateRelative.js";
import s from "../filters/filterDefaultForEmpty.js";
import c from "../filters/filterDuration.js";
import l from "../filters/filterEmail.js";
import u from "../filters/filterEscapeHtml.js";
import d from "../filters/filterFileSize.js";
import f from "../filters/filterJson.js";
import p from "../filters/filterKeyValue.js";
import m from "../filters/filterLimitTo.js";
import h from "../filters/filterLink.js";
import g from "../filters/filterList.js";
import _ from "../filters/filterLowerCase.js";
import v from "../filters/filterMask.js";
import y from "../filters/filterNewlines.js";
import b from "../filters/filterNumberCompact.js";
import x from "../filters/filterPercent.js";
import S from "../filters/filterPropertyByValue.js";
import C from "../filters/filterSearchHighlight.js";
import w from "../filters/filterStripHtml.js";
import T from "../filters/filterTitleCase.js";
import E from "../filters/filterTruncateMiddle.js";
import D from "../filters/filterUpperCase.js";
import O from "../filters/filterValueByCondition.js";
import { ref as k } from "vue";
//#region src/compositionAPI/AFiltersAPI.js
var A = k({});
function j() {
	return {
		filterBoolean: (e, { trueValue: n = "_YES_", falseValue: r = "_NO_", useNil: i = !0 } = {}) => t(e, {
			trueValue: n,
			falseValue: r,
			useNil: i
		}),
		filterCapitalize: (e) => n(e),
		filterCurrency: (e, { suffix: t = "€", digits: n = 2, digitGrouping: r = !0 } = {}) => i(e, {
			suffix: t,
			digits: n,
			digitGrouping: r
		}),
		filterDate: (e, { format: t = "date", locale: n } = {}) => a(e, {
			format: t,
			locale: n
		}),
		filterDateRelative: (e, { now: t = /* @__PURE__ */ new Date(), numeric: n = "auto", locale: r } = {}) => o(e, {
			now: t,
			numeric: n,
			locale: r
		}),
		filterDefaultForEmpty: (e, { emptyValue: t = "-" } = {}) => s(e, { emptyValue: t }),
		filterDuration: (e, { sourceUnits: t = "s", format: n = "long", maxUnits: r = 0, showDays: i = !0 } = {}) => c(e, {
			sourceUnits: t,
			format: n,
			maxUnits: r,
			showDays: i
		}),
		filterEmail: (e, { linkClass: t } = {}) => l(e, { linkClass: t }),
		filterEscapeHtml: (e) => u(e),
		filterFileSize: (e, { units: t = "kb", sourceUnits: n = "b", digits: r = 2 } = {}) => d(e, {
			units: t,
			sourceUnits: n,
			digits: r
		}),
		filterFloat: (e, { suffix: t = "", digits: n = 2, digitGrouping: i = !0 } = {}) => r(e, {
			suffix: t,
			digits: n,
			digitGrouping: i
		}),
		filterInitials: (t, { limit: n = 2, isUppercase: r = !0 } = {}) => e(t, {
			limit: n,
			isUppercase: r
		}),
		filterJson: (e, { replacer: t, space: n = 2, isHtml: r = !1, jsonClass: i = "a_code_content", tag: a = "pre" } = {}) => f(e, {
			replacer: t,
			space: n,
			isHtml: r,
			jsonClass: i,
			tag: a
		}),
		filterKeyValue: (e) => p(e),
		filterLimitTo: (e, { limit: t = 30, maxThreeDots: n = !0 } = {}) => m(e, {
			limit: t,
			maxThreeDots: n
		}),
		filterLink: (e, { linkText: t = "", protocol: n = "https://", target: r = "", linkClass: i = "" } = {}) => h(e, {
			linkText: t,
			protocol: n,
			target: r,
			linkClass: i
		}),
		filterList: (e, { defaultValue: t = "", isHtml: n = !0, isSimpleArray: r = !1, keyChildren: i = "", keyLabel: a = "", keyLabelCallback: o, lastSeparator: s, listClass: c = "", separator: l, separatorHtml: u = "", tag: d = "ul" } = {}) => g(e, {
			defaultValue: t,
			isHtml: n,
			isSimpleArray: r,
			keyChildren: i,
			keyLabel: a,
			keyLabelCallback: o,
			lastSeparator: s,
			listClass: c,
			separator: l,
			separatorHtml: u,
			tag: d
		}),
		filterLowerCase: (e) => _(e),
		filterMask: (e, { chars: t = 4, mask: n = "*" } = {}) => v(e, {
			chars: t,
			mask: n
		}),
		filterNewlines: (e) => y(e),
		filterNumberCompact: (e, { digits: t = 1, minValue: n = 1e3, isTrailingZeros: r = !1 } = {}) => b(e, {
			digits: t,
			minValue: n,
			isTrailingZeros: r
		}),
		filterPercent: (e, { digits: t = 2, digitGrouping: n = !0, isFraction: r = !1 } = {}) => x(e, {
			digits: t,
			digitGrouping: n,
			isFraction: r
		}),
		filterPropertyByValue: (e, { mapping: t = {}, defaultValue: n = "" } = {}) => S(e, {
			mapping: t,
			defaultValue: n
		}),
		filterSearchHighlight: (e, { searchModel: t = "", searchClass: n = "a_search_highlight", tag: r = "mark", attributes: i = [], caseSensitive: a = !1, isHtml: o = !1 } = {}) => C(e, {
			searchModel: t,
			searchClass: n,
			tag: r,
			attributes: i,
			caseSensitive: a,
			isHtml: o
		}),
		filterStripHtml: (e) => w(e),
		filterTitleCase: (e) => T(e),
		filterTruncateMiddle: (e, { start: t = 6, end: n = 4, separator: r = "…" } = {}) => E(e, {
			start: t,
			end: n,
			separator: r
		}),
		filterUpperCase: (e) => D(e),
		filterValueByCondition: (e, { conditions: t = [], defaultValue: n = "", defaultTemplate: r } = {}) => O(e, {
			conditions: t,
			defaultValue: n,
			defaultTemplate: r
		}),
		...A.value
	};
}
//#endregion
export { A as additionFilters, j as default };
