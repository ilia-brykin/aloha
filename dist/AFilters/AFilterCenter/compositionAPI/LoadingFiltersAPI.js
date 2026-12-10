import { computed as e, ref as t } from "vue";
import { forEach as n } from "lodash-es";
// src/AFilters/AFilterCenter/compositionAPI/LoadingFiltersAPI.js
function r() {
	let r = t({});
	return {
		isLeastOneChildFilterLoading: e(() => {
			let e = !1;
			return n(r.value, (t) => {
				if (t) return e = !0, !1;
			}), e;
		}),
		updateLoadingChildFilters: ({ id: e, isLoading: t }) => {
			r.value[e] = t;
		}
	};
}
export { r as default };
