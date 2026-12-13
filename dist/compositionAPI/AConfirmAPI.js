import { ref as e } from "vue";
import { forEach as t, isFunction as n } from "lodash-es";
//#region src/compositionAPI/AConfirmAPI.js
var r = e(!0), i = e({});
function a() {
	return {
		changeConfirmOptions: o,
		closeConfirm: c,
		confirmOptions: i,
		isModalHidden: r,
		openConfirm: s
	};
}
function o(e = {}) {
	t(e, (e, t) => {
		i.value[t] = e;
	});
}
function s(e = {}) {
	o(e), r.value = !1;
}
function c(e) {
	e && n(i.value.close) && i.value.close(), r.value = !0, setTimeout(() => {
		i.value = {};
	});
}
//#endregion
export { o as changeConfirmOptions, c as closeConfirm, i as confirmOptions, a as default, r as isModalHidden, s as openConfirm };
