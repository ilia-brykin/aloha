import { AKeyId as e, AKeyLabel as t, AKeyLabelSearch as n } from "../../const/AKeys.js";
import { computed as r, ref as i, toRef as a } from "vue";
import { escapeRegExp as o, forEach as s, get as c, isEmpty as l, isNil as u, toLower as d } from "lodash-es";
//#region src/ui/compositionApi/UiSearchAPI.js
function f(f, { emit: p }, { data: m = r(() => []), dataExtra: h = r(() => []), exclusiveOption: g = r(() => void 0), groupsForLever: _ = r(() => void 0), groupsForLeverExtra: v = r(() => void 0), hasKeyGroup: y = r(() => !1), htmlIdLocal: b = r(() => ""), keyGroupArray: x = r(() => []), onSearchInApi: S = () => {}, searchApiLocal: C = r(() => !1) }) {
	let w = a(f, "searchInGroup"), T = a(f, "searchOutside"), E = a(f, "searchTextInHtml"), D = a(f, "searchTimeout"), O = i(!1), k = i(""), A = i(""), j = i(!1), M = i({}), N = i({}), P = i({}), F = i({}), I = i({}), L = i(void 0), R = r(() => !!(T.value || C.value)), z = r(() => `${b.value}_search_global`), B = r(() => d(k.value || "")), V = r(() => o(B.value)), H = r(() => new RegExp(V.value, "gi")), U = () => {
		let e = !1;
		if (!w.value || !_.value && !v.value) {
			I.value = {}, O.value = e;
			return;
		}
		let t = {}, n = {};
		s([_.value, v.value], (r) => {
			s(r, (r) => {
				s(r, (r) => {
					let i = E.value ? r.groupLabelSearch : r.groupLabel;
					(i !== "_not_grouped" || r.groupParentKey) && (t[r.groupParentKey] ? (t[r.allGroupKeys] = !0, r.data.length && (e = !0)) : `${i}`.search(H.value) !== -1 && (t[r.allGroupKeys] = !0, r.data.length && (e = !0), r.allParentKeys.length && s(r.allParentKeys, (e) => {
						n[e] = !0;
					})));
				});
			});
		}), I.value = {
			...t,
			...n
		}, O.value = e;
	}, W = () => {
		let r = {}, i = {}, a = {}, o = {};
		if (k.value) {
			if (j.value = !0, y.value ? (U(), s(m.value, (r) => {
				let a = E.value ? r[n] : r[t], l = r[e];
				if (`${a}`.search(H.value) !== -1) {
					i[l] = !0;
					let e = "";
					s(x.value, (t) => {
						let n = c(r, t);
						(u(n) || n === "") && (n = "_not_grouped"), e += `${e ? "_" : ""}${n}`, o[e] = !0;
					});
				}
			})) : s(m.value, (r) => {
				let a = E.value ? r[n] : r[t], o = r[e];
				`${a}`.search(H.value) !== -1 && (i[o] = !0);
			}), s(h.value, (i) => {
				let a = E.value ? i[n] : i[t], l = i[e];
				if (`${a}`.search(H.value) !== -1 && (r[l] = !0, y.value)) {
					let e = "";
					s(x.value, (t) => {
						let n = c(i, t);
						(u(n) || n === "") && (n = "_not_grouped"), e += `${e ? "_" : ""}${n}`, o[e] = !0;
					});
				}
			}), g.value) {
				let r = E.value ? g.value[n] : g.value[t], i = g.value[e];
				`${r}`.search(H.value) !== -1 && (a[i] = !0);
			}
		} else j.value = !1;
		M.value = i, N.value = r, P.value = a, F.value = o;
	}, G = r(() => !!(j.value && l(P.value))), K = r(() => !!(j.value && l(N.value)));
	return {
		hasNotElementsExclusiveWithSearch: G,
		hasNotElementsExtraWithSearch: K,
		hasNotElementsWithSearch: r(() => !!(j.value && l(M.value) && K.value && G.value && !O.value)),
		idForButtonSearchOutside: z,
		modelSearch: k,
		modelSearchLowerCase: B,
		modelSearchOutside: A,
		onSearchOutside: (e) => {
			e && (e.preventDefault(), e.stopPropagation()), S({ search: A.value }), p("onSearchOutside", { model: A.value });
		},
		searching: j,
		searchingElements: M,
		searchingElementsExclusive: P,
		searchingElementsExtra: N,
		searchingGroups: F,
		searchingGroupsWithSearchInGroup: I,
		searchOutsideOrApi: R,
		searchOutsideRef: L,
		updateModelSearch: (e) => {
			k.value = e, D.value ? setTimeout(() => {
				W();
			}, D.value) : W();
		},
		updateModelSearchOutside: (e) => {
			A.value = e;
		}
	};
}
//#endregion
export { f as default };
