import { isBrowser as e } from "../../utils/isBrowser.js";
import { AKeyId as t, AKeyLabel as n } from "../../const/AKeys.js";
import { getElementId as r } from "../utils/utils.js";
import i from "../const/AKeyBreadcrumbs.js";
import { computed as a, ref as o, toRef as s } from "vue";
import { escapeRegExp as c, forEach as l, map as u } from "lodash-es";
//#region src/AMenu/compositionAPI/SearchAPI.js
function d(d, { dataKeyById: f = a(() => ({})) }) {
	let p = s(d, "menuId"), m = s(d, "searchInDom"), h = o(""), g = a(() => `${p.value}_search`), _ = (e) => {
		h.value = e;
	}, v = a(() => !!h.value), y = a(() => v.value ? "display: none;" : void 0), b = () => {
		v.value && (h.value = "");
	}, x = a(() => c(h.value)), S = (t) => {
		if (!e()) return;
		let n = document.getElementById(r({
			menuId: p.value,
			id: t,
			suffix: "link"
		}));
		if (!n?.closest(".a_menu__panels__main:not(.a_menu__panel_search)")) return;
		let i = (n.querySelector(".a_menu__link__text") || n).cloneNode(!0);
		return i.querySelectorAll(".a_sr_only").forEach((e) => e.remove()), i.textContent;
	};
	return {
		isSearchActive: v,
		itemsWithSearch: a(() => {
			let e = [];
			if (v.value) {
				let r = new RegExp(x.value, "gi");
				l(f.value, (a) => {
					let o = m.value ? S(a[t]) : a[n];
					m.value && o === void 0 || `${o}`.search(r) !== -1 && (m.value ? e.push({
						...a,
						[n]: o,
						[i]: u(a[i], (e) => ({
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
//#endregion
export { d as default };
