import e from "../../compositionAPI/AFloatingAPI.js";
import { ref as t } from "vue";
//#region src/ADropdown/compositionAPI/PopoverAPI.js
function n(n, { dropdownButtonRef: r = t(void 0), dropdownRef: i = t(void 0), onReferenceHidden: a = () => {} }) {
	let { isFloatingStarted: o, startFloating: s, stopFloating: c } = e(n, {}, {
		floatingRef: i,
		getReference: () => r.value?.$el,
		onReferenceHidden: a
	});
	return {
		destroyPopover: c,
		startPopper: () => {
			o() || s();
		}
	};
}
//#endregion
export { n as default };
