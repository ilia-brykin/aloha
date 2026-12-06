//#region src/filters/filterValueByCondition.js
var e = ({ expression: e, value: t }) => {
	try {
		return Function("value", `"use strict"; return (${e});`)(t);
	} catch {
		return;
	}
}, t = ({ template: e, value: t }) => {
	try {
		return Function("value", `"use strict"; return \`${e}\`;`)(t);
	} catch {
		return "";
	}
}, n = ({ condition: t, value: n }) => typeof t == "function" ? !!t(n) : typeof t == "string" && !!e({
	expression: t,
	value: n
}), r = ({ template: e, value: n, valueResult: r }) => e === void 0 ? typeof r == "function" ? r(n) : r : t({
	template: e,
	value: n
});
function i(e, { conditions: t = [], defaultValue: i = "", defaultTemplate: a } = {}) {
	for (let i of t) if (n({
		condition: i.if,
		value: e
	})) return r({
		template: i.thenTemplate,
		value: e,
		valueResult: i.then
	});
	return r({
		template: a,
		value: e,
		valueResult: i
	});
}
//#endregion
export { i as default };
