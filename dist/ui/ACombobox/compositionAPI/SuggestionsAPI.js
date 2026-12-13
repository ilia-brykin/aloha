import { AKeyId as e, AKeyLabel as t } from "../../../const/AKeys.js";
import n from "../../../compositionAPI/AHttpAPI.js";
import r from "../../compositionApi/UiUrlAPI.js";
import i from "../../compositionApi/UiDataWithKeyIdAndLabelAPI.js";
import { isMatch as a } from "../utils/text.js";
import { computed as o, onBeforeUnmount as s, ref as c, toRef as l } from "vue";
import { get as u, isFunction as d, isNil as f, isPlainObject as p, omit as m } from "lodash-es";
//#region src/ui/ACombobox/compositionAPI/SuggestionsAPI.js
function h(h, { isExcluded: g = () => !1 } = {}) {
	let _ = l(h, "filterCallback"), v = l(h, "filterMode"), y = l(h, "ignoreDiacritics"), b = l(h, "isDataSimpleArray"), x = l(h, "keyGroup"), S = l(h, "maxItems"), C = l(h, "searchApiKey"), w = l(h, "searchTimeout"), T = l(h, "urlParams"), { dataFromServer: E, dataLocal: D } = i(h), { urlLocal: O } = r(h), { getListHttp: k } = n(), A = c(""), j = c(!1), M = 0, N, P = o(() => !!O.value), F = (n) => p(n) && !b.value ? m(n, [e, t]) : n[e], I = (e) => d(_.value) ? _.value({
		item: F(e),
		label: e[t],
		search: A.value
	}) : a(e[t], A.value, {
		filterMode: v.value,
		ignoreDiacritics: y.value
	}), L = (e) => {
		if (!x.value) return e;
		let t = [];
		e.forEach((e) => {
			let n = u(e, x.value);
			t.indexOf(n) === -1 && t.push(n);
		});
		let n = (e) => f(e) ? -1 : t.indexOf(e);
		return [...e].sort((e, t) => n(u(e, x.value)) - n(u(t, x.value)));
	}, R = o(() => {
		let e = (P.value ? D.value : D.value.filter(I)).filter((e) => !g(e)), t = h.isVirtual ? e.length : S.value;
		return L(e.slice(0, t));
	}), z = (e) => {
		let t = ++M;
		j.value = !0, k({
			url: O.value,
			urlParams: {
				...T.value || {},
				[C.value]: e
			}
		}).then((e) => {
			t === M && (E.value = e || []);
		}, () => {
			t === M && (E.value = []);
		}).finally(() => {
			t === M && (j.value = !1);
		});
	};
	return s(() => clearTimeout(N)), {
		dataLocal: D,
		getOriginalItem: F,
		isServer: P,
		loading: j,
		search: (e) => {
			A.value = e, P.value && (clearTimeout(N), N = setTimeout(() => z(e), w.value));
		},
		searchText: A,
		stopSearch: () => {
			clearTimeout(N), M++, j.value = !1;
		},
		suggestions: R
	};
}
//#endregion
export { h as default };
