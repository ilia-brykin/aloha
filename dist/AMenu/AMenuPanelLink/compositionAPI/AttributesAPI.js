import { AKeyId as e } from "../../../const/AKeys.js";
import { computed as t, toRef as n } from "vue";
import { get as r } from "lodash-es";
// src/AMenu/AMenuPanelLink/compositionAPI/AttributesAPI.js
function i(i) {
	let a = n(i, "isLinkInSearchPanel"), o = n(i, "item"), s = n(i, "keyIcon"), c = t(() => o.value[e]);
	return {
		icon: t(() => {
			if (!a.value) return r(o.value, s.value);
		}),
		iconClassLocal: t(() => {
			let e = "a_menu__link__icon";
			return o.value.iconClass ? `${e} ${o.value.iconClass}` : e;
		}),
		id: c
	};
}
export { i as default };
