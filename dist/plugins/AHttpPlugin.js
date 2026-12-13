import { API_CONFIG as e, create as t, setBaseUrl as n, setErrorCallbacks as r, setHeaderParams as i } from "../compositionAPI/AHttpAPI.js";
import { isFunction as a } from "lodash-es";
//#region src/plugins/AHttpPlugin.js
var o = { install: (o, { axiosCreateOptions: s = {}, baseUrl: c = "/api/", errorCallbacks: l = {}, headerParams: u = {}, setUrlForArray: d = void 0 } = {}) => {
	t({ axiosCreateOptions: s }), n({ baseUrl: c }), r({ errorCallbacks: l }), i({ headerParams: u }), a(d) && (e.value.setUrlForArray = d);
} };
//#endregion
export { o as default };
