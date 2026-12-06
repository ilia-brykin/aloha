import { toPointer as e, walk as t } from "../utils/jsonPointer.js";
import { findVariables as n, getSimilarName as r, getWholeVariable as i } from "../utils/variables.js";
import { getExpectedTypes as a, validateRules as o, validateSchema as s } from "../utils/validate.js";
import { getAncestorPointers as c } from "../utils/flatten.js";
import { computed as l, ref as u, shallowRef as d, toRef as f, watch as p } from "vue";
import { isFunction as m, isString as h } from "lodash-es";
//#region src/ui/AJsonEditor/compositionAPI/ValidationAPI.js
function g(e, t) {
	return !e || e === !0 ? [] : [].concat(e).filter(Boolean).map((e) => h(e) ? {
		pointer: t,
		level: "error",
		message: e
	} : {
		pointer: t,
		level: "error",
		...e
	});
}
var _ = {
	error: 0,
	warning: 1,
	info: 2
};
function v(v, { emit: y }, { codeError: b = u(null), document: x = d(void 0), getHooks: S = () => [], hasVariablesProp: C = l(() => !1), resolveType: w = () => ({}), unsafeNumbers: T = d(/* @__PURE__ */ new Map()), variablePattern: E = l(() => void 0), variablesByName: D = l(() => /* @__PURE__ */ new Map()) }) {
	let O = f(v, "allowUnknownVariables"), k = f(v, "maxErrors"), A = f(v, "rules"), j = f(v, "schema"), M = f(v, "validateOn"), N = d([]), P = d([]), F = (e) => h(e) && !!i(e, E.value), I = l(() => {
		let c = [];
		b.value && c.push({
			pointer: "",
			level: "error",
			message: "_A_JSON_EDITOR_ERROR_SYNTAX_",
			extra: {
				line: b.value.line,
				column: b.value.column
			},
			isSyntax: !0
		});
		let l = x.value;
		if (l === void 0) return c;
		A.value && c.push(...o(l, A.value, { skip: F })), j.value && c.push(...s(l, j.value, "", { skip: F })), T.value.has(null) && c.push({
			pointer: "",
			level: "warning",
			message: "_A_JSON_EDITOR_WARNING_NUMBER_PRECISION_"
		});
		let u = S("validateNode");
		return t(l, (t, o) => {
			let s = e(o);
			if (h(t) && C.value) {
				n(t, E.value).forEach(({ name: e }) => {
					if (!D.value.get(e)) {
						let t = r(e, [...D.value.keys()]);
						c.push({
							pointer: s,
							level: O.value ? "warning" : "error",
							message: t ? "_A_JSON_EDITOR_ERROR_UNKNOWN_VARIABLE_SIMILAR_" : "_A_JSON_EDITOR_ERROR_UNKNOWN_VARIABLE_",
							extra: {
								name: e,
								similar: t
							}
						});
					}
				});
				let e = i(t, E.value), l = D.value.get(e)?.type, u = l ? a({
					rules: A.value,
					schema: j.value,
					tokens: o
				}) : [];
				u.length && !u.includes(l) && c.push({
					pointer: s,
					level: "warning",
					message: "_A_JSON_EDITOR_WARNING_VARIABLE_TYPE_",
					extra: {
						name: e,
						type: l,
						expected: u.join(" / ")
					}
				});
			}
			typeof t == "number" && T.value.get(s) === t && c.push({
				pointer: s,
				level: "warning",
				message: "_A_JSON_EDITOR_WARNING_NUMBER_PRECISION_"
			});
			let d = w({
				value: t,
				pointer: s,
				tokens: o
			});
			m(d.pluginType?.validate) && c.push(...g(d.pluginType.validate(t, {
				pointer: s,
				tokens: o
			}), s)), u.forEach((e) => {
				c.push(...g(e({
					value: t,
					pointer: s,
					tokens: o,
					document: l
				}), s));
			});
		}), c;
	}), L = async () => (await Promise.all(S("validateDocument").map((e) => e({ document: x.value })))).flatMap((e) => g(e, ""));
	p(x, async () => {
		M.value === "change" && S("validateDocument").length && (N.value = await L());
	}, { immediate: !0 });
	let R = l(() => {
		let e = (M.value === "change" ? [...I.value, ...N.value] : P.value).slice().sort((e, t) => _[e.level] - _[t.level]);
		return k.value ? e.slice(0, k.value) : e;
	}), z = l(() => {
		let e = /* @__PURE__ */ new Map();
		return R.value.forEach((t) => {
			e.set(t.pointer, [...e.get(t.pointer) || [], t]);
		}), e;
	}), B = l(() => {
		let e = /* @__PURE__ */ new Map();
		return R.value.forEach((t) => {
			if (t.level !== "error") return;
			let n = t.pointer ? t.pointer.slice(1).split("/") : [];
			c(n).forEach((t) => {
				e.set(t, (e.get(t) || 0) + 1);
			});
		}), e;
	}), V = l(() => !R.value.some((e) => e.level === "error"));
	return p(R, (e) => {
		y("validate", {
			isValid: V.value,
			errors: e
		});
	}, { immediate: !0 }), {
		errorCountsInside: B,
		errors: R,
		errorsByPointer: z,
		isValid: V,
		validate: async () => {
			let e = [...I.value, ...await L()];
			return M.value === "change" ? N.value = e.filter((e) => !I.value.includes(e)) : P.value = e, {
				isValid: !e.some((e) => e.level === "error"),
				errors: e
			};
		}
	};
}
//#endregion
export { v as default };
