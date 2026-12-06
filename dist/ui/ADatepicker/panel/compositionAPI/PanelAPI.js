import e from "../../../../utils/EventBus.js";
import { computed as t, toRef as n } from "vue";
//#region src/ui/ADatepicker/panel/compositionAPI/PanelAPI.js
function r(r, { destroyListenerForPressButtonsCallback: i = () => {}, idForFocus: a = t(() => ""), pressButton: o = () => {} }) {
	let s = n(r, "id"), c = t(() => `${s.value}_header`), l = t(() => a.value ? { "aria-activedescendant": a.value } : {}), u = t(() => `${s.value}DestroyKeyDown`), d = () => {
		document.removeEventListener("keydown", o), i();
	};
	return {
		attributesForMainElement: l,
		destroyEventBus: () => {
			e.$off(u.value, d);
		},
		destroyListenerForPressButtons: d,
		idForHeader: c,
		setEventBus: () => {
			e.$on(u.value, d);
		},
		setListenerForPressButtons: () => {
			document.addEventListener("keydown", o);
		}
	};
}
//#endregion
export { r as default };
