import { computed as e, toRef as t } from "vue";
import { get as n, isNil as r } from "lodash-es";
//#region src/ATabs/compositionAPI/ATabAPI.js
function i({ tab: e, index: t, keyId: i }) {
	if (i) {
		let a = n(e, i);
		return r(a) ? t : a;
	}
	return t;
}
function a({ parentId: e, tabId: t }) {
	return `${e}_${`${t}`.replace(/[^\w-]/g, "_")}`;
}
function o(n) {
	let r = t(n, "activeTabIdLocal"), o = t(n, "index"), s = t(n, "keyId"), c = t(n, "parentId"), l = t(n, "tab"), u = e(() => i({
		tab: l.value,
		index: o.value,
		keyId: s.value
	})), d = e(() => r.value === u.value), f = e(() => a({
		parentId: c.value,
		tabId: u.value
	}));
	return {
		idForContent: e(() => `${f.value}_content`),
		idLocal: f,
		isActive: d,
		tabIdLocal: u
	};
}
//#endregion
export { o as default, a as getTabDomId, i as getTabId };
