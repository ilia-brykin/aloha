import { onBeforeUnmount as e, ref as t, toRef as n, watch as r } from "vue";
//#region src/ASkeleton/compositionAPI/ThrottleAPI.js
function i(i) {
	let a = n(i, "loading"), o = n(i, "throttle"), s = t(!1), c, l = () => {
		c &&= (clearTimeout(c), void 0);
	};
	return r(a, () => {
		l(), a.value ? o.value > 0 ? (s.value = !1, c = setTimeout(() => {
			c = void 0, s.value = !0;
		}, o.value)) : s.value = !0 : s.value = !1;
	}, { immediate: !0 }), e(l), { isSkeletonVisible: s };
}
//#endregion
export { i as default };
