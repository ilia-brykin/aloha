import { computed as e, ref as t } from "vue";
//#region src/ADropdown/compositionAPI/FocusAPI.js
function n(n, { arrowsSelector: r = e(() => ""), dropdownRef: i = t(void 0) }) {
	let a = () => !i.value || !r.value ? [] : Array.from(i.value.querySelectorAll(r.value));
	return {
		getElementsForArrows: a,
		setFocusToFirstElement: () => {
			a()[0]?.focus();
		},
		setFocusToLastElement: () => {
			let e = a();
			e[e.length - 1]?.focus();
		}
	};
}
//#endregion
export { n as default };
