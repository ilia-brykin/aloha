import { computed as e, ref as t, toRef as n } from "vue";
//#region src/ADisclosure/compositionAPI/BtnAttributesAPI.js
function r(r, { isOpen: i = t(!1) }) {
	let a = n(r, "btnIconLeftLess"), o = n(r, "btnIconLeftMore"), s = n(r, "btnIconRightLess"), c = n(r, "btnIconRightMore"), l = n(r, "btnTextLess"), u = n(r, "btnTextMore"), d = n(r, "btnTitleLess"), f = n(r, "btnTitleMore"), p = n(r, "showLess"), m = n(r, "showMore"), h = t(void 0), g = e(() => i.value ? l.value : u.value), _ = e(() => i.value ? d.value : f.value);
	return {
		btnIconLeft: e(() => i.value ? a.value : o.value),
		btnIconRight: e(() => i.value ? s.value : c.value),
		btnText: g,
		btnTitle: _,
		buttonRef: h,
		isButtonVisible: e(() => i.value ? p.value : m.value)
	};
}
//#endregion
export { r as default };
