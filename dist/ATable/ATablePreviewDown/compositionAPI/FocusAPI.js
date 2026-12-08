import e from "../../../const/AKeysCode.js";
import { inject as t, ref as n, toRef as r } from "vue";
//#region src/ATable/ATablePreviewDown/compositionAPI/FocusAPI.js
function i(i) {
	let a = r(i, "row"), o = r(i, "rowIndex"), s = t("onTogglePreview"), c = n(void 0), l = () => {
		c.value?.focus({ preventScroll: !0 });
	}, u = () => {
		let e = c.value?.previousElementSibling;
		s({
			row: a.value,
			rowIndex: o.value
		}), e?.focus({ preventScroll: !0 });
	};
	return {
		closePreview: u,
		componentRef: c,
		onKeydown: (t) => {
			t.keyCode === e.escape && (t.stopPropagation(), u());
		},
		setFocusToComponent: l
	};
}
//#endregion
export { i as default };
