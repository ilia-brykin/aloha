import { getTranslatedText as e } from "../../../ATranslation/compositionAPI/UtilsAPI.js";
import { computed as t, nextTick as n, ref as r, watch as i } from "vue";
import { debounce as a } from "lodash-es";
//#region src/ui/ASelect/compositionAPI/SearchStatusAPI.js
function o({ loading: o = t(() => !1), menuRef: s = r(void 0), modelSearch: c = t(() => "") }) {
	let l = r(""), u = a(() => {
		n().then(() => {
			if (!c.value || o.value) {
				l.value = "";
				return;
			}
			let t = s.value?.querySelectorAll("[role=\"listbox\"] [role=\"option\"]:not([data-hide])").length || 0;
			l.value = e({
				placeholder: t ? "_A_SELECT_SEARCH_RESULTS_{{count}}_" : "_A_SELECT_SEARCH_NO_RESULTS_",
				extra: { count: t }
			});
		});
	}, 400);
	return i([c, o], u), {
		searchStatusText: l,
		updateStatusCancel: () => u.cancel()
	};
}
//#endregion
export { o as default };
