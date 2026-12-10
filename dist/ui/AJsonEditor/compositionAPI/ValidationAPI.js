import { findVariables as e, getSimilarName as t, getWholeVariable as n } from "../utils/variables.js";
import { getAncestorPointers as r } from "../utils/flatten.js";
import { getExpectedTypes as i, validateRules as a, validateSchema as o } from "../utils/validate.js";
import { toPointer as s, walk as c } from "../utils/jsonPointer.js";
import { computed as l, ref as u, shallowRef as d, toRef as f, watch as p } from "vue";
import { isFunction as m, isString as h } from "lodash-es";
// src/ui/AJsonEditor/compositionAPI/ValidationAPI.js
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
	let O = f(v, "allowUnknownVariables"), k = f(v, "maxErrors"), A = f(v, "rules"), j = f(v, "schema"), M = f(v, "validateOn"), N = d([]), P = d([]), F = (e) => h(e) && !!n(e, E.value), I = l(() => {
		let r = [];
		b.value && r.push({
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
		if (l === void 0) return r;
		A.value && r.push(...a(l, A.value, { skip: F })), j.value && r.push(...o(l, j.value, "", { skip: F })), T.value.has(null) && r.push({
			pointer: "",
			level: "warning",
			message: "_A_JSON_EDITOR_WARNING_NUMBER_PRECISION_"
		});
		let u = S("validateNode");
		return c(l, (a, o) => {
			let c = s(o);
			if (h(a) && C.value) {
				e(a, E.value).forEach(({ name: e }) => {
					if (!D.value.get(e)) {
						let n = t(e, [...D.value.keys()]);
						r.push({
							pointer: c,
							level: O.value ? "warning" : "error",
							message: n ? "_A_JSON_EDITOR_ERROR_UNKNOWN_VARIABLE_SIMILAR_" : "_A_JSON_EDITOR_ERROR_UNKNOWN_VARIABLE_",
							extra: {
								name: e,
								similar: n
							}
						});
					}
				});
				let s = n(a, E.value), l = D.value.get(s)?.type, u = l ? i({
					rules: A.value,
					schema: j.value,
					tokens: o
				}) : [];
				u.length && !u.includes(l) && r.push({
					pointer: c,
					level: "warning",
					message: "_A_JSON_EDITOR_WARNING_VARIABLE_TYPE_",
					extra: {
						name: s,
						type: l,
						expected: u.join(" / ")
					}
				});
			}
			typeof a == "number" && T.value.get(c) === a && r.push({
				pointer: c,
				level: "warning",
				message: "_A_JSON_EDITOR_WARNING_NUMBER_PRECISION_"
			});
			let d = w({
				value: a,
				pointer: c,
				tokens: o
			});
			m(d.pluginType?.validate) && r.push(...g(d.pluginType.validate(a, {
				pointer: c,
				tokens: o
			}), c)), u.forEach((e) => {
				r.push(...g(e({
					value: a,
					pointer: c,
					tokens: o,
					document: l
				}), c));
			});
		}), r;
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
			r(n).forEach((t) => {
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
export { v as default };
