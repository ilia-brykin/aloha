import { computed as e, ref as t } from "vue";
import { forEach as n, isEmpty as r, isUndefined as i } from "lodash-es";
//#region src/compositionAPI/APopupAPI.js
var a = t({});
function o({ id: t, idRef: i } = {}) {
	let o = e(() => s(i ? { id: i.value } : { id: t }));
	return {
		closePopup: l,
		isCurrentPopupOpen: s,
		isOnePopupOpen: e(() => {
			let e = !1;
			return r(a.value) || n(a.value, (t) => {
				if (t) return e = !0, !1;
			}), e;
		}),
		isPopupOpen: o,
		openPopup: c,
		popupOpenIds: a,
		togglePopup: u
	};
}
function s({ id: e }) {
	return !!a.value[e];
}
function c({ id: e }) {
	a.value[e] = !0;
}
function l({ id: e }) {
	e in a.value && delete a.value[e];
}
function u({ id: e, statusOpen: t }) {
	i(t) ? a.value[e] ? l({ id: e }) : c({ id: e }) : t ? c({ id: e }) : l({ id: e });
}
//#endregion
export { l as closePopup, o as default, s as isCurrentPopupOpen, c as openPopup, u as togglePopup };
