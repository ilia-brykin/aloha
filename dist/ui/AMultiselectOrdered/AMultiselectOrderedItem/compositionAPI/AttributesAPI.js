import { getTranslatedText as e, getTranslationAttributes as t } from "../../../../ATranslation/compositionAPI/UtilsAPI.js";
import { computed as n, toRef as r } from "vue";
//#region src/ui/AMultiselectOrdered/AMultiselectOrderedItem/compositionAPI/AttributesAPI.js
function i(i) {
	let a = r(i, "btnGroupAriaLabel"), o = r(i, "id"), s = r(i, "index"), c = ({ id: e, index: t }) => `${e}_${t}_up`, l = ({ id: e, index: t }) => `${e}_${t}_down`, u = n(() => `${o.value}_${s.value}_label`), d = n(() => `${o.value}_${s.value}_delete`), f = n(() => c({
		id: o.value,
		index: s.value
	})), p = n(() => l({
		id: o.value,
		index: s.value
	}));
	return {
		ariaLabelAttributes: n(() => t({
			attr: "aria-label",
			value: a.value,
			translation: e({ placeholder: a.value })
		})),
		getIdBtnDown: l,
		getIdBtnUp: c,
		idBtnDelete: d,
		idBtnDown: p,
		idBtnUp: f,
		idSelectLabel: u
	};
}
//#endregion
export { i as default };
