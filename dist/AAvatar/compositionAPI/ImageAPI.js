import { computed as e, ref as t, toRef as n, watch as r } from "vue";
//#region src/AAvatar/compositionAPI/ImageAPI.js
function i(i, { emit: a }) {
	let o = n(i, "src"), s = t(!1), c = e(() => !!o.value && !s.value);
	return r(o, () => {
		s.value = !1;
	}), {
		isImageVisible: c,
		onImageError: (e) => {
			s.value = !0, a("error", {
				$event: e,
				src: o.value
			});
		}
	};
}
//#endregion
export { i as default };
