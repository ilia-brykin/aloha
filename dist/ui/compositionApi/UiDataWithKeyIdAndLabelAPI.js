import { extractTextFromHtml as e, isArrayOfArrays as t } from "../../utils/utils.js";
import { getTranslatedText as n, isPlaceholderTranslate as r } from "../../ATranslation/compositionAPI/UtilsAPI.js";
import { AIsDataPreparedInjection as i } from "../const/UiInjectionKeys.js";
import { AKeyId as a, AKeyLabel as o, AKeyLabelSearch as s } from "../../const/AKeys.js";
import { computed as c, inject as l, ref as u, toRef as d } from "vue";
import { cloneDeep as f, forEach as p, get as m, isPlainObject as h, keyBy as g, uniqBy as _ } from "lodash-es";
// src/ui/compositionApi/UiDataWithKeyIdAndLabelAPI.js
function v(v) {
	let y = d(v, "alwaysTranslate"), b = d(v, "data"), x = d(v, "dataExtra"), S = d(v, "isDataSimpleArray"), C = d(v, "keyId"), w = d(v, "keyLabel"), T = d(v, "keyLabelCallback"), E = d(v, "mergeData"), D = d(v, "searchTextInHtml"), O = d(v, "translateData"), k = l(i, !1), A = u([]), j = u([]), M = c(() => t(x.value)), N = ({ _data: t }) => (p(t, (t) => {
		t[s] = e(t[o]);
	}), t), P = ({ _data: e, _isArrayOfArrays: t = !1 }) => {
		if (k) return e;
		let i = f(e), s = (e) => h(e) && "_a_id" in e && "_a_label" in e;
		if (t) {
			let e = [];
			return p(i, (t) => {
				let i = t[0], s = t[1];
				O.value && r(s) && (s = n({
					placeholder: s,
					alwaysTranslate: y.value
				})), e.push({
					[a]: i,
					[o]: s
				});
			}), e;
		}
		if (T.value) {
			if (S.value) {
				let e = [];
				return p(i, (t) => {
					if (s(t)) {
						let i = t[o];
						O.value && r(i) && (i = n({
							placeholder: i,
							alwaysTranslate: y.value
						})), e.push({
							...t,
							[o]: i
						});
						return;
					}
					let i = T.value({ item: t });
					O.value && r(i) && (i = n({
						placeholder: i,
						alwaysTranslate: y.value
					})), e.push({
						[a]: t,
						[o]: i
					});
				}), e;
			}
			p(i, (e) => {
				let t = T.value({ item: e });
				O.value && r(t) && (t = n({
					placeholder: t,
					alwaysTranslate: y.value
				})), e[a] = m(e, C.value), e[o] = t;
			});
		} else {
			if (S.value) {
				let e = [];
				return p(i, (t) => {
					if (s(t)) {
						let i = t[o];
						O.value && r(i) && (i = n({
							placeholder: i,
							alwaysTranslate: y.value
						})), e.push({
							...t,
							[o]: i
						});
						return;
					}
					let i = t;
					O.value && r(i) && (i = n({
						placeholder: i,
						alwaysTranslate: y.value
					})), e.push({
						[a]: t,
						[o]: i
					});
				}), e;
			}
			p(i, (e) => {
				let t = m(e, w.value);
				O.value && r(t) && (t = n({
					placeholder: t,
					alwaysTranslate: y.value
				})), e[a] = m(e, C.value), e[o] = t;
			});
		}
		return i;
	}, F = c(() => {
		let e = b.value || [];
		return A.value.length && (e = E.value ? _([...A.value, ...e], (e) => m(e, C.value, e)) : A.value), j.value.length ? _([...e, ...j.value], (e) => m(e, a, e)) : e;
	}), I = c(() => {
		let e = P({
			_data: F.value,
			_isArrayOfArrays: !1
		});
		return D.value && (e = N({ _data: e })), e;
	}), L = c(() => {
		let e = P({
			_data: x.value,
			_isArrayOfArrays: M.value
		});
		return D.value && (e = N({ _data: e })), e;
	}), R = c(() => g(L.value, a)), z = c(() => g(I.value, a)), B = c(() => ({
		...R.value,
		...z.value
	}));
	return {
		dataAll: c(() => [...L.value, ...I.value]),
		dataExtraLocal: L,
		dataFromRetrieve: j,
		dataFromServer: A,
		dataKeyByKeyIdLocal: B,
		dataLocal: I,
		hasDataExtra: c(() => L.value.length > 0)
	};
}
export { v as default };
