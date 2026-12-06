import e from "../../const/AKeysCode.js";
import { setFocusToElement as t } from "../../utils/utilsDOM.js";
import { computed as n } from "vue";
//#region src/AMenu/compositionAPI/SearchBtnAPI.js
function r({ searchInputId: r = n(() => void 0), toggleMenu: i = () => {} }) {
	let a = () => {
		i({ isOpen: !0 }), window.isScrollDisabled || setTimeout(() => {
			t({ selector: `#${r.value}` });
		});
	};
	return {
		clickOnSearchBtn: a,
		keydownOnSearchBtn: (t) => {
			(t.keyCode === e.enter || t.keyCode === e.space) && (a(), t.stopPropagation(), t.preventDefault());
		}
	};
}
//#endregion
export { r as default };
