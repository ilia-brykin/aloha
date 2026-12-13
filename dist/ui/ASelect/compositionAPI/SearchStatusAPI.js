import { getTranslatedText as e } from "../../../ATranslation/compositionAPI/UtilsAPI.js";
import { computed as t, nextTick as n, ref as r, watch as i } from "vue";
import { debounce as a } from "lodash-es";
//#region src/ui/ASelect/compositionAPI/SearchStatusAPI.js
function o({ getVirtualCount: o = () => 0, loading: s = t(() => !1), menuRef: c = r(void 0), modelSearch: l = t(() => "") }) {
	let u = r(""), d = a(() => {
		n().then(() => {
			if (!l.value || s.value) {
				u.value = "";
				return;
			}
			let t = (c.value?.querySelectorAll("[role=\"listbox\"] [role=\"option\"]:not([data-hide]):not([data-virtual-index])").length || 0) + o();
			u.value = e({
				placeholder: t ? "_A_SELECT_SEARCH_RESULTS_{{count}}_" : "_A_SELECT_SEARCH_NO_RESULTS_",
				extra: { count: t }
			});
		});
	}, 400);
	return i([l, s], d), {
		searchStatusText: u,
		updateStatusCancel: () => d.cancel()
	};
}
//#endregion
export { o as default };
