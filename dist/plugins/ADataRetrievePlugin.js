import { AKeyId as e, AKeyLabel as t } from "../const/AKeys.js";
import { ref as n } from "vue";
import { get as r, map as i } from "lodash-es";
//#region src/plugins/ADataRetrievePlugin.js
var a = ({ getListHttp: n, isDataSimpleArray: a = !1, keyId: o = "value", keyLabel: s = "label", modelArray: c = [], url: l, urlParams: u = {} } = {}) => !l || !c.length ? Promise.resolve([]) : n({
	url: l,
	urlParams: {
		...u || {},
		[o]: c,
		limit: c.length
	}
}).then((n) => a ? i(n || [], (n) => ({
	[e]: r(n, o, n),
	[t]: r(n, s, r(n, o, n))
})) : n || []), o = n({ callbacks: { retrieve: a } }), s = { install: (e, { callbacks: t = {} } = {}) => {
	o.value.callbacks = {
		...o.value.callbacks,
		...t
	};
} };
//#endregion
export { o as ADataRetrievePluginOptions, s as default, a as defaultRetrieve };
