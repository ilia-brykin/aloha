import { ref as e } from "vue";
import { forEach as t, isArray as n, isFunction as r, isNil as i, isPlainObject as a, isString as o, keyBy as s } from "lodash-es";
//#region src/compositionAPI/AHttpAPI.js
var c = e("/api/"), l = e(null), u = {}, d, f = e({}), p = e({}), m = e({}), h = {}, g = {}, _ = e({ setUrlForArray: L });
function v({ axiosCreateOptions: e = {} } = {}) {
	u = e, l.value = null;
}
function y() {
	return l.value ? Promise.resolve(l.value) : (d ||= import("axios").then((e) => e.default), d.then((e) => (l.value ||= e.create(u), l.value)));
}
function b({ baseUrl: e = "" }) {
	c.value = e;
}
function x({ errorCallbacks: e = {} }) {
	p.value = e;
}
function S({ headerParams: e = {} } = {}) {
	m.value = e;
}
function C({ all: e = !1, abortGroup: r, excludeAbortGroup: i }) {
	let a = V({ excludeAbortGroup: i });
	if (e) t(h, (e, t) => {
		a[t] || (e.abort(), delete h[t], g[r] && delete g[r]);
	});
	else if (r) {
		let e = [];
		o(r) ? e.push(r) : n(r) && (e = r), t(e, (e) => {
			a[e] || h[e] && (h[e].abort(), delete h[e], g[r] && delete g[r]);
		});
	}
}
function w() {
	f.value = {};
}
function T({ apiSaveId: e }) {
	e in f.value && delete f.value[e];
}
function E() {
	return {
		abortHttp: C,
		clearAllApiSaved: w,
		clearApiSaved: T,
		deleteHttp: N,
		getHttp: D,
		getListHttp: O,
		getOptionsHttp: k,
		patchHttp: M,
		postHttp: A,
		putHttp: j
	};
}
function D({ url: e, urlBase: t, data: n, urlParams: r = {}, headerParams: i, responseType: a, apiSaveId: o, keyId: s, fullResponse: c, showError: l, ignoreErrorHandler: u = !1, abortable: d = !0, abortGroup: f = "" }) {
	return P({
		methodHttp: "get",
		url: e,
		urlBase: t,
		urlParams: r,
		data: n,
		headerParams: i,
		responseType: a,
		apiSaveId: o,
		keyId: s,
		fullResponse: c,
		showError: l,
		ignoreErrorHandler: u,
		abortable: d,
		abortGroup: f
	});
}
function O({ url: e, urlBase: t, data: n, urlParams: r = {}, headerParams: i, responseType: a, apiSaveId: o, keyId: s, fullResponse: c, showError: l, ignoreErrorHandler: u = !1, abortable: d = !0, abortGroup: f = "" }) {
	return P({
		methodHttp: "get",
		url: e,
		urlBase: t,
		urlParams: r,
		data: n,
		headerParams: i,
		responseType: a,
		apiSaveId: o,
		keyId: s,
		fullResponse: c,
		showError: l,
		ignoreErrorHandler: u,
		abortable: d,
		abortGroup: f,
		expectedList: !0
	});
}
function k({ url: e, urlBase: t, data: n, urlParams: r = {}, headerParams: i, responseType: a, keyId: o, fullResponse: s, showError: c, ignoreErrorHandler: l = !1, abortable: u = !0, abortGroup: d = "" }) {
	return P({
		methodHttp: "options",
		url: e,
		urlBase: t,
		urlParams: r,
		data: n,
		headerParams: i,
		responseType: a,
		keyId: o,
		fullResponse: s,
		showError: c,
		abortable: u,
		abortGroup: d,
		ignoreErrorHandler: l
	});
}
function A({ url: e, urlBase: t, data: n, urlParams: r = {}, headerParams: i, responseType: a, fullResponse: o, showError: s, ignoreErrorHandler: c = !1, abortable: l = !0, abortGroup: u = "" }) {
	return P({
		methodHttp: "post",
		url: e,
		urlBase: t,
		urlParams: r,
		data: n,
		headerParams: i,
		responseType: a,
		fullResponse: o,
		showError: s,
		abortable: l,
		abortGroup: u,
		ignoreErrorHandler: c
	});
}
function j({ url: e, urlBase: t, data: n, urlParams: r = {}, headerParams: i, responseType: a, fullResponse: o, showError: s, ignoreErrorHandler: c = !1, abortable: l = !0, abortGroup: u = "" }) {
	return P({
		methodHttp: "put",
		url: e,
		urlBase: t,
		urlParams: r,
		data: n,
		headerParams: i,
		responseType: a,
		fullResponse: o,
		showError: s,
		abortable: l,
		abortGroup: u,
		ignoreErrorHandler: c
	});
}
function M({ url: e, urlBase: t, data: n, urlParams: r = {}, headerParams: i, responseType: a, fullResponse: o, showError: s, ignoreErrorHandler: c = !1, abortable: l = !0, abortGroup: u = "" }) {
	return P({
		methodHttp: "patch",
		url: e,
		urlBase: t,
		urlParams: r,
		data: n,
		headerParams: i,
		responseType: a,
		fullResponse: o,
		showError: s,
		abortable: l,
		abortGroup: u,
		ignoreErrorHandler: c
	});
}
function N({ url: e, urlBase: t, data: n, urlParams: r = {}, headerParams: i, responseType: a, fullResponse: o, showError: s, ignoreErrorHandler: c = !1, abortable: l = !0, abortGroup: u = "" }) {
	return P({
		methodHttp: "delete",
		url: e,
		urlBase: t,
		urlParams: r,
		data: n,
		headerParams: i,
		responseType: a,
		fullResponse: o,
		showError: s,
		abortable: l,
		abortGroup: u,
		ignoreErrorHandler: c
	});
}
function P({ methodHttp: e, url: t, urlBase: n, urlParams: a, data: o, headerParams: s = {}, responseType: u = "json", apiSaveId: d, keyId: p, fullResponse: h, showError: g = !1, ignoreErrorHandler: _ = !1, abortable: v = !0, abortGroup: b = "", expectedList: x }) {
	let S;
	if (d && (S = f.value[d], S && S.loading)) return S.promise;
	let C = new Promise((C, w) => {
		if (S && !S.loading) {
			if (p) {
				if (S.keyData) return C(S.keyData);
				let e = R({
					data: S.data,
					keyId: p
				});
				return f.value[d].keyData = e, C(e);
			}
			return C(S.data);
		}
		let T = I({
			url: t,
			params: a
		}), E = `${i(n) ? c.value : n}${T}`;
		E = E.replace(/^(https?:\/\/)|(\/){2,}/g, (e, t) => t || "/");
		let D = {
			...m.value,
			...s
		}, O = B({
			abortGroup: b,
			abortable: v
		});
		H({
			abortGroup: b,
			abortable: v
		}), y().then((t) => t({
			method: e,
			url: E,
			data: o,
			headers: D,
			responseType: u,
			signal: O
		})).then((e) => {
			if (h) return C(e);
			let t = z({
				expectedList: x,
				response: e
			}), n = R({
				data: t,
				keyId: p
			});
			return d && (f.value[d].data = t, f.value[d].keyData = n, f.value[d].loading = !1), C(p ? n : t);
		}, (e) => {
			if (e?.code === "ERR_CANCELED") return w(e);
			if (r(_)) {
				if (_({
					error: e.response,
					showError: g,
					client: l
				})) return w(e.response);
			} else if (_ || F({
				error: e.response,
				showError: g,
				client: l,
				reject: w,
				resolve: C
			})) return w(e.response);
		}).finally(() => {
			U({
				abortGroup: b,
				abortable: v
			});
		});
	});
	return S || (f.value[d] = f.value[d] || {}, f.value[d].loading = !0, f.value[d].promise = C), C;
}
function F({ error: e, showError: t, client: n, resolve: i, reject: a }) {
	return !e || (() => {
		let o = p.value[e.status];
		return r(o) ? o({
			error: e,
			showError: t,
			client: n,
			resolve: i,
			reject: a
		}) : !r(p.value.all) || p.value.all({
			error: e,
			showError: t,
			client: n,
			resolve: i,
			reject: a
		});
	})();
}
function I({ url: e, params: r }) {
	let o = e || "", s = "";
	return t(r, (e, r) => {
		n(e) ? s = _.value.setUrlForArray({
			id: r,
			array: e,
			url: s
		}) : a(e) ? t(e, (e, t) => {
			e && (s && (s += "&"), s += `${encodeURIComponent(t)}=${encodeURIComponent(e)}`);
		}) : i(e) || (s && (s += "&"), s += `${encodeURIComponent(r)}=${encodeURIComponent(e)}`);
	}), `${o}${s && o ? o.indexOf("?") === -1 ? "?" : "&" : ""}${s}`;
}
function L({ array: e, url: n, id: r }) {
	if (!e.length) return n;
	let i = n || "";
	return r === "fields" || r === "ordering" ? (i && (i += "&"), i += `${encodeURIComponent(r)}=`, i += e.map((e) => encodeURIComponent(e)).join(",")) : t(e, (e) => {
		i && (i += "&"), i += `${encodeURIComponent(r)}=${encodeURIComponent(e)}`;
	}), i;
}
function R({ data: e, keyId: t }) {
	if (t) return s(e, t);
}
function z({ expectedList: e, response: t }) {
	return e ? n(t.data) ? t.data : t.data.results ? t.data.results : [] : t.data;
}
function B({ abortGroup: e = "_global", abortable: t } = {}) {
	if (t) return h[e] = h[e] || new AbortController(), h[e].signal;
}
function V({ excludeAbortGroup: e }) {
	let r = {};
	return e && (o(e) ? r[e] = !0 : n(e) && t(e, (e) => {
		r[e] = !0;
	})), r;
}
function H({ abortGroup: e, abortable: t }) {
	t && e && (g[e] ? g[e]++ : g[e] = 1);
}
function U({ abortGroup: e, abortable: t }) {
	t && e && (g[e] && g[e]--, g[e] === 0 && h[e] && (delete g[e], delete h[e]));
}
function W({ url: e, allCommasToArray: r = !1, keysCommaToArray: i = [] } = {}) {
	let a = e || window.location.search.substring(1);
	try {
		a = decodeURI(a);
	} catch (e) {
		console.error(e);
	}
	let s = a.split("&"), c = {};
	return t(s, (e) => {
		let t = e.split("=");
		if (t && t.length === 2) {
			if (t[1].indexOf("[") !== -1 || t[1].indexOf("%5B") !== -1) {
				let e = t[1].replace("%5B", "[").replace("%5D", "]").replace(/%22/g, "\"").replace(/%2C/gi, ",");
				c[t[0]] = JSON.parse(e);
			} else if (t[1].indexOf(",") !== -1 && (r || i.indexOf(t[0]) !== -1)) {
				let e = t[1].split(",");
				c[t[0]] = e;
			} else c[t[0]] ? o(c[t[0]]) ? (c[t[0]] = [c[t[0]]], c[t[0]].push(t[1])) : n(c[t[0]]) && c[t[0]].push(t[1]) : c[t[0]] = t[1];
		}
	}), c;
}
//#endregion
export { _ as API_CONFIG, C as abortHttp, P as callHttpRequestAndCheckSavedApi, w as clearAllApiSaved, T as clearApiSaved, v as create, E as default, N as deleteHttp, D as getHttp, O as getListHttp, k as getOptionsHttp, W as getUrlParams, M as patchHttp, A as postHttp, j as putHttp, b as setBaseUrl, x as setErrorCallbacks, S as setHeaderParams, L as setUrlForArray, I as setUrlWithParams };
