import { computed as e, ref as t, toRef as n } from "vue";
//#region src/AElement/compositionAPI/HtmlTitleAPI.js
function r(r, { tagLocal: i = e(() => "") }) {
	let a = n(r, "isTitleHtml"), o = n(r, "titleAttributes"), s = n(r, "titlePlacement");
	return {
		elementRef: t(void 0),
		htmlTitleAttributes: e(() => a.value ? {
			tag: i.value,
			placement: s.value,
			withoutAriaDescribedby: !0,
			...o.value
		} : {})
	};
}
//#endregion
export { r as default };
