import { computed as e, ref as t, toRef as n } from "vue";
//#region src/AShowMore/compositionAPI/BtnAttributesAPI.js
function r(r, { hasTextAndLength: i = t(!1), isMoreButtonObservingVisible: a = t(!1), isOpen: o = t(!1), isTextShorterThanTextLength: s = t(!1) }) {
	let c = n(r, "btnIconLeftLess"), l = n(r, "btnIconLeftMore"), u = n(r, "btnIconRightLess"), d = n(r, "btnIconRightMore"), f = n(r, "btnTextLess"), p = n(r, "btnTextMore"), m = n(r, "btnTitleLess"), h = n(r, "btnTitleMore"), g = n(r, "showLess"), _ = t(void 0), v = e(() => o.value ? f.value : p.value), y = e(() => o.value ? m.value : h.value);
	return {
		btnIconLeft: e(() => o.value ? c.value : l.value),
		btnIconRight: e(() => o.value ? u.value : d.value),
		btnText: v,
		btnTitle: y,
		buttonRef: _,
		isButtonVisible: e(() => i.value ? s.value ? !1 : g.value ? !0 : !o.value : a.value ? g.value ? !0 : !o.value : !1)
	};
}
//#endregion
export { r as default };
