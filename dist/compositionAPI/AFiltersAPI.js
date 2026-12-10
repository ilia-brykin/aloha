import e from "../filters/filterBoolean.js";
import t from "../filters/filterCapitalize.js";
import n from "../filters/filterCurrency.js";
import r from "../filters/filterDate.js";
import i from "../filters/filterDateRelative.js";
import a from "../filters/filterDefaultForEmpty.js";
import o from "../filters/filterDuration.js";
import s from "../filters/filterEmail.js";
import c from "../filters/filterEscapeHtml.js";
import l from "../filters/filterFileSize.js";
import u from "../filters/filterFloat.js";
import d from "../filters/filterInitials.js";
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
// src/compositionAPI/AFiltersAPI.js
var A = k({});
function j() {
	return {
		filterBoolean: (t, { trueValue: n = "_YES_", falseValue: r = "_NO_", useNil: i = !0 } = {}) => e(t, {
			trueValue: n,
			falseValue: r,
			useNil: i
		}),
		filterCapitalize: (e) => t(e),
		filterCurrency: (e, { suffix: t = "€", digits: r = 2, digitGrouping: i = !0 } = {}) => n(e, {
			suffix: t,
			digits: r,
			digitGrouping: i
		}),
		filterDate: (e, { format: t = "date", locale: n } = {}) => r(e, {
			format: t,
			locale: n
		}),
		filterDateRelative: (e, { now: t = /* @__PURE__ */ new Date(), numeric: n = "auto", locale: r } = {}) => i(e, {
			now: t,
			numeric: n,
			locale: r
		}),
		filterDefaultForEmpty: (e, { emptyValue: t = "-" } = {}) => a(e, { emptyValue: t }),
		filterDuration: (e, { sourceUnits: t = "s", format: n = "long", maxUnits: r = 0, showDays: i = !0 } = {}) => o(e, {
			sourceUnits: t,
			format: n,
			maxUnits: r,
			showDays: i
		}),
		filterEmail: (e, { linkClass: t } = {}) => s(e, { linkClass: t }),
		filterEscapeHtml: (e) => c(e),
		filterFileSize: (e, { units: t = "kb", sourceUnits: n = "b", digits: r = 2 } = {}) => l(e, {
			units: t,
			sourceUnits: n,
			digits: r
		}),
		filterFloat: (e, { suffix: t = "", digits: n = 2, digitGrouping: r = !0 } = {}) => u(e, {
			suffix: t,
			digits: n,
			digitGrouping: r
		}),
		filterInitials: (e, { limit: t = 2, isUppercase: n = !0 } = {}) => d(e, {
			limit: t,
			isUppercase: n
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
export { A as additionFilters, j as default };
