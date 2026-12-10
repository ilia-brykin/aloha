import e from "../../compositionAPI/AHttpAPI.js";
import t from "./UiUrlAPI.js";
import { ADataRetrievePluginOptions as n } from "../../plugins/ADataRetrievePlugin.js";
import { AKeyId as r, AKeyLabel as i } from "../../const/AKeys.js";
import { computed as a, ref as o, toRef as s, watch as c } from "vue";
import { cloneDeep as l, filter as u, find as d, forEach as ee, get as f, isArray as te, isEqual as p, isFunction as ne, isNil as m, isNumber as re, isPlainObject as h, isString as ie, map as g, some as _, toString as v, uniq as ae } from "lodash-es";
// src/ui/compositionApi/UiDataFromServerAPI.js
function y(y, { changeModel: b = () => {}, dataExtraLocal: x = a(() => []), dataFromRetrieve: S = o([]), dataFromServer: C = o([]) } = {}) {
	let w = s(y, "apiSaveId"), T = s(y, "data"), E = s(y, "isDataSimpleArray"), D = s(y, "keyId"), O = s(y, "keyLabel"), oe = s(y, "searchApi"), k = s(y, "modelValue"), A = s(y, "searchApiKey"), se = s(y, "type"), ce = s(y, "urlRetrieve"), j = s(y, "urlParams"), M = s(y, "urlRetrieveParams"), { urlLocal: N } = t(y), P = o(!1), F = o(void 0), I = o(0), { getListHttp: L } = e(), R = () => {
		I.value += 1, F.value = !0;
	}, z = () => {
		I.value = Math.max(I.value - 1, 0), F.value = I.value > 0;
	}, B = a(() => !!(oe.value && A.value && N.value)), V = a(() => n.value.callbacks.retrieve), H = a(() => ce.value || N.value), U = a(() => m(M.value) ? j.value : M.value), W = a(() => !!(H.value && ne(V.value))), le = a(() => [
		w.value,
		N.value,
		j.value
	]), ue = a(() => [H.value, U.value]), G = (e) => E.value ? h(e) ? f(e, r, f(e, D.value)) : e : f(e, D.value), K = () => C.value.length ? C.value : T.value || [], q = (e) => ae(g(e, (e) => v(G(e)))).map((t) => d(e, (e) => v(G(e)) === t)), J = () => q([...K(), ...S.value]), Y = () => {
		!N.value || B.value ? C.value = [] : (R(), L({
			url: N.value,
			urlParams: j.value,
			apiSaveId: w.value
		}).then((e) => (C.value = e, Q(), $())).finally(() => {
			z();
		}));
	}, de = a(() => se.value === "checkbox" || se.value === "multiselect"), fe = (e, t) => {
		p(t, e) || (Y(), de.value ? b({
			model: [],
			currentModel: []
		}) : b({
			model: void 0,
			currentModel: void 0
		}));
	}, X = (e) => x.value.length ? !d(x.value, [r, e]) : ie(e) || re(e), Z = a(() => {
		let e = [];
		return te(k.value) ? k.value.length && (e = u(k.value, (e) => X(e))) : X(k.value) && (e = [k.value]), e;
	}), pe = () => {
		let e = J();
		return u(Z.value, (t) => !m(t) && !d(e, (e) => v(G(e)) === v(t)));
	}, me = ({ response: e }) => {
		let t = l(C.value), n = [], r = l(Z.value);
		ee(t, (e) => {
			if (r.length === 0) return !1;
			let t = G(e), i = r.indexOf(t);
			i !== -1 && (r.splice(i, 1), n.push(e));
		}), n.push(...e), C.value = q(n);
	}, he = a(() => !B.value && !!(N.value || T.value?.length)), ge = ({ response: e = [] } = {}) => g(e, (e) => he.value ? h(e) ? {
		...e,
		__invalidEntry__: !0
	} : {
		[r]: e,
		[i]: e,
		__invalidEntry__: !0
	} : e);
	function Q({ requestedModelArray: e = [], response: t = [] } = {}) {
		let n = K(), r = u(S.value, (t) => {
			let r = G(t);
			return _(Z.value, (e) => v(e) === v(r)) && !_(e, (e) => v(e) === v(r)) && !d(n, (e) => v(G(e)) === v(r));
		});
		S.value = q([...r, ...ge({ response: t })]);
	}
	let _e = ({ search: e, data: t = [] }) => {
		B.value && (P.value = !0, L({
			url: N.value,
			urlParams: {
				...j.value || {},
				[A.value]: e
			}
		}).then((e) => {
			E.value && (e = g(e, (e) => e[O.value])), S.value = [], me({
				response: e,
				data: t
			});
		}).then(() => {
			P.value = !1;
		}));
	}, ve = () => {
		if (!B.value || W.value || !Z.value.length) return;
		let e;
		if (e = D.value === "pk" ? u(Z.value, (e) => !m(e)) : l(Z.value), !e.length) return;
		R();
		let t = {
			...j.value,
			[D.value]: e,
			limit: e.length
		};
		return L({
			url: N.value,
			urlParams: t
		}).then((e) => {
			S.value = [], C.value = e || [];
		}).finally(() => {
			z();
		});
	};
	function $() {
		if (!W.value) return;
		let e = pe();
		if (e.length) return R(), Promise.resolve().then(() => V.value({
			data: l(J()),
			getListHttp: L,
			isDataSimpleArray: E.value,
			keyId: D.value,
			keyLabel: O.value,
			modelArray: l(e),
			modelValue: l(Z.value),
			props: y,
			url: H.value,
			urlParams: U.value
		})).then((t) => {
			t?.length && Q({
				requestedModelArray: e,
				response: t
			});
		}).finally(() => {
			z();
		});
	}
	return c(Z, (e, t) => {
		!p(e, t) && e?.length && (Q(), $());
	}), c(ue, (e, t) => {
		p(e, t) || (S.value = [], $());
	}), c(T, (e, t) => {
		!N.value && !p(e, t) && (Q(), $());
	}, { deep: !0 }), {
		loadDataFromServer: Y,
		loadDataFromServerForRetrieve: $,
		loadDataFromServerForSearchAPI: ve,
		loadingDataFromServer: F,
		loadingSearchApi: P,
		onSearchInApi: _e,
		searchApiLocal: B,
		updateUrlPropsComputed: fe,
		urlPropsComputed: le
	};
}
export { y as default };
