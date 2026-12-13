import { AKeyId as e, AKeyLabel as t } from "../../const/AKeys.js";
import n from "../../compositionAPI/AHttpAPI.js";
import r from "./UiUrlAPI.js";
import { ADataRetrievePluginOptions as i } from "../../plugins/ADataRetrievePlugin.js";
import { computed as a, ref as o, toRef as s, watch as c } from "vue";
import { cloneDeep as l, filter as u, find as d, forEach as ee, get as f, isArray as te, isEqual as p, isFunction as ne, isNil as m, isNumber as re, isPlainObject as h, isString as ie, map as g, some as _, toString as v, uniq as ae } from "lodash-es";
//#region src/ui/compositionApi/UiDataFromServerAPI.js
function y(y, { changeModel: b = () => {}, dataExtraLocal: oe = a(() => []), dataFromRetrieve: x = o([]), dataFromServer: S = o([]) } = {}) {
	let C = s(y, "apiSaveId"), w = s(y, "data"), T = s(y, "isDataSimpleArray"), E = s(y, "keyId"), D = s(y, "keyLabel"), se = s(y, "searchApi"), O = s(y, "modelValue"), k = s(y, "searchApiKey"), A = s(y, "type"), ce = s(y, "urlRetrieve"), j = s(y, "urlParams"), M = s(y, "urlRetrieveParams"), { urlLocal: N } = r(y), P = o(!1), F = o(void 0), I = o(0), { getListHttp: L } = n(), R = () => {
		I.value += 1, F.value = !0;
	}, z = () => {
		I.value = Math.max(I.value - 1, 0), F.value = I.value > 0;
	}, B = a(() => !!(se.value && k.value && N.value)), V = a(() => i.value.callbacks.retrieve), H = a(() => ce.value || N.value), U = a(() => m(M.value) ? j.value : M.value), W = a(() => !!(H.value && ne(V.value))), le = a(() => [
		C.value,
		N.value,
		j.value
	]), ue = a(() => [H.value, U.value]), G = (t) => T.value ? h(t) ? f(t, e, f(t, E.value)) : t : f(t, E.value), K = () => S.value.length ? S.value : w.value || [], q = (e) => ae(g(e, (e) => v(G(e)))).map((t) => d(e, (e) => v(G(e)) === t)), J = () => q([...K(), ...x.value]), Y = () => {
		!N.value || B.value ? S.value = [] : (R(), L({
			url: N.value,
			urlParams: j.value,
			apiSaveId: C.value
		}).then((e) => (S.value = e, Q(), $())).finally(() => {
			z();
		}));
	}, de = a(() => A.value === "checkbox" || A.value === "multiselect"), fe = (e, t) => {
		p(t, e) || (Y(), de.value ? b({
			model: [],
			currentModel: []
		}) : b({
			model: void 0,
			currentModel: void 0
		}));
	}, X = (t) => oe.value.length ? !d(oe.value, [e, t]) : ie(t) || re(t), Z = a(() => {
		let e = [];
		return te(O.value) ? O.value.length && (e = u(O.value, (e) => X(e))) : X(O.value) && (e = [O.value]), e;
	}), pe = () => {
		let e = J();
		return u(Z.value, (t) => !m(t) && !d(e, (e) => v(G(e)) === v(t)));
	}, me = ({ response: e }) => {
		let t = l(S.value), n = [], r = l(Z.value);
		ee(t, (e) => {
			if (r.length === 0) return !1;
			let t = G(e), i = r.indexOf(t);
			i !== -1 && (r.splice(i, 1), n.push(e));
		}), n.push(...e), S.value = q(n);
	}, he = a(() => !B.value && !!(N.value || w.value?.length)), ge = ({ response: n = [] } = {}) => g(n, (n) => he.value ? h(n) ? {
		...n,
		__invalidEntry__: !0
	} : {
		[e]: n,
		[t]: n,
		__invalidEntry__: !0
	} : n);
	function Q({ requestedModelArray: e = [], response: t = [] } = {}) {
		let n = K(), r = u(x.value, (t) => {
			let r = G(t);
			return _(Z.value, (e) => v(e) === v(r)) && !_(e, (e) => v(e) === v(r)) && !d(n, (e) => v(G(e)) === v(r));
		});
		x.value = q([...r, ...ge({ response: t })]);
	}
	let _e = ({ search: e, data: t = [] }) => {
		B.value && (P.value = !0, L({
			url: N.value,
			urlParams: {
				...j.value || {},
				[k.value]: e
			}
		}).then((e) => {
			T.value && (e = g(e, (e) => e[D.value])), x.value = [], me({
				response: e,
				data: t
			});
		}).then(() => {
			P.value = !1;
		}));
	}, ve = () => {
		if (!B.value || W.value || !Z.value.length) return;
		let e;
		if (e = E.value === "pk" ? u(Z.value, (e) => !m(e)) : l(Z.value), !e.length) return;
		R();
		let t = {
			...j.value,
			[E.value]: e,
			limit: e.length
		};
		return L({
			url: N.value,
			urlParams: t
		}).then((e) => {
			x.value = [], S.value = e || [];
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
			isDataSimpleArray: T.value,
			keyId: E.value,
			keyLabel: D.value,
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
		p(e, t) || (x.value = [], $());
	}), c(w, (e, t) => {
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
//#endregion
export { y as default };
