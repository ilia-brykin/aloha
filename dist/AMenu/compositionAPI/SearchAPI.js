import { getElementId as e } from "../utils/utils.js";
import t from "../const/AKeyBreadcrumbs.js";
import { AKeyId as n, AKeyLabel as r } from "../../const/AKeys.js";
import { isBrowser as i } from "../../utils/isBrowser.js";
import { computed as a, ref as o, toRef as s } from "vue";
import { escapeRegExp as c, forEach as l, map as u } from "lodash-es";
// src/AMenu/compositionAPI/SearchAPI.js
function d(d, { dataKeyById: f = a(() => ({})) }) {
	let p = s(d, "menuId"), m = s(d, "searchInDom"), h = o(""), g = a(() => `${p.value}_search`), _ = (e) => {
		h.value = e;
	}, v = a(() => !!h.value), y = a(() => v.value ? "display: none;" : void 0), b = () => {
		v.value && (h.value = "");
	}, x = a(() => c(h.value)), S = (t) => {
		if (!i()) return;
		let n = document.getElementById(e({
			menuId: p.value,
			id: t,
			suffix: "link"
		}));
		if (!n?.closest(".a_menu__panels__main:not(.a_menu__panel_search)")) return;
		let r = (n.querySelector(".a_menu__link__text") || n).cloneNode(!0);
		return r.querySelectorAll(".a_sr_only").forEach((e) => e.remove()), r.textContent;
	};
	return {
		isSearchActive: v,
		itemsWithSearch: a(() => {
			let e = [];
			if (v.value) {
				let i = new RegExp(x.value, "gi");
				l(f.value, (a) => {
					let o = m.value ? S(a[n]) : a[r];
					m.value && o === void 0 || `${o}`.search(i) !== -1 && (m.value ? e.push({
						...a,
						[r]: o,
						[t]: u(a[t], (e) => ({
							...e,
							label: S(e.parentId) ?? e.label
						}))
					}) : e.push(a));
				});
			}
			return e;
		}),
		modelSearch: h,
		resetSearch: b,
		searchInputId: g,
		styleSearchPanelMain: y,
		updateModelSearch: _
	};
}
export { d as default };
