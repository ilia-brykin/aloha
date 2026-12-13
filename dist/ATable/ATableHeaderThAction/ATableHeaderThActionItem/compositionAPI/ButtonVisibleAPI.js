import e from "../../../../AIcon/Icons/EyeClose.js";
import t from "../../../../AIcon/Icons/EyeOpen.js";
import n from "../../../../AIcon/Icons/Lock.js";
import { computed as r, inject as i, toRef as a } from "vue";
import { cloneDeep as o } from "lodash-es";
//#region src/ATable/ATableHeaderThAction/ATableHeaderThActionItem/compositionAPI/ButtonVisibleAPI.js
function s(s, { isLocked: c = r(() => !1) }) {
	let l = a(s, "column"), u = a(s, "disabledOptions"), d = i("changeModelColumnsVisible"), f = i("modelColumnsVisibleLocal"), p = r(() => l.value.id in f.value ? !!f.value[l.value.id] : !l.value.hide), m = r(() => c.value ? n : p.value ? t : e), h = r(() => c.value ? "_A_TABLE_OPTIONS_BTN_LOCK_TITLE_" : p.value ? "_A_TABLE_OPTIONS_BTN_EYE_TITLE_" : "_A_TABLE_OPTIONS_BTN_EYE_CLOSED_TITLE_"), g = ({ $event: e }) => {
		e.stopPropagation(), e.preventDefault();
		let t = o(f.value);
		t[l.value.id] = !p.value, d(t);
	};
	return {
		buttonVisibleProps: r(() => {
			let e = {
				class: "a_table__th__dropdown_item__icon",
				tag: "span",
				iconLeft: m.value,
				title: h.value,
				textScreenReader: h.value
			};
			return c.value || (e.tag = "button", e.class += " a_table__th__dropdown_item__icon_btn a_btn a_btn_link", e.onClick = g, u.value && (e.disabled = !0)), e;
		}),
		isColumnVisible: p
	};
}
//#endregion
export { s as default };
