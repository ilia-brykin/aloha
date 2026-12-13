import { computed as e, ref as t, toRef as n } from "vue";
import { isPlainObject as r } from "lodash-es";
//#region src/ATable/compositionAPI/LimitOffsetAPI.js
function i(i, { emit: a }, { closePreviewAll: o = () => {}, scrollToTable: s = () => {}, setFocusToTable: c = () => {}, viewCurrent: l = e(() => ({})) }) {
	let u = n(i, "isTree"), d = n(i, "offsetStart"), f = n(i, "pagination"), p = t(void 0), m = t(void 0), h = () => {
		p.value = f.value.limitStart || 10, m.value = d.value;
	}, g = e(() => u.value ? !1 : f.value?.use && (!l.value || l.value.usePagination) || !1), _ = e(() => f.value.position === "top" || f.value.position === "y");
	return {
		changeLimit: (e, { loadMore: t } = {}) => {
			t ? (p.value = e, a("changeLimit", {
				offset: m.value,
				limit: e,
				loadMore: !0
			})) : (c(), s(), p.value = e, m.value = d.value, a("changeLimit", {
				offset: m.value,
				limit: e
			}), o());
		},
		changeOffset: (e) => {
			let t, n;
			r(e) ? (t = e.offset, n = e.reload) : (t = e, n = !0), n && (c(), s()), m.value = t, a("changeOffset", {
				offset: t,
				limit: p.value
			}), n && o();
		},
		initLocalVars: h,
		limit: p,
		offset: m,
		usePaginationBottom: e(() => f.value.position === "bottom" || f.value.position === "y" || !_.value),
		usePaginationLocal: g,
		usePaginationTop: _
	};
}
//#endregion
export { i as default };
