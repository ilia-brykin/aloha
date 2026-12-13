import { aLast as e } from "../../../utils/utilsArray.js";
import { computed as t, ref as n } from "vue";
//#region src/AMenu/AMenuBreadcrumbs/compositionAPI/RenderTruncatedAPI.js
function r({ breadcrumbsItems: r = t(() => []), breadcrumbsTruncatedOffset: i = n(0) }) {
	let a = n([]), o = n([]), s = n(0), c = n(void 0), l = n(!1), u = n(0), d = n([]), f = () => {
		c.value < 0 ? l.value = !0 : (o.value.unshift(r.value[c.value]), c.value--);
	}, p = () => {
		a.value = r.value.slice(0, c.value + 1), l.value = !0;
	}, m = () => {
		o.value.length <= 1 || u.value + i.value <= s.value ? p() : (o.value.splice(0, 1), c.value++, u.value -= e(d.value), d.value.pop(), m());
	};
	return {
		breadcrumbsItemsDropdown: a,
		breadcrumbsItemsTruncated: o,
		isRenderedAll: l,
		renderItem: (e) => {
			let t = e.offsetWidth;
			u.value += t, d.value.push(t), u.value >= s.value ? m() : f();
		},
		renderParent: (e) => {
			c.value = r.value.length - 1, f(), s.value = e.offsetWidth;
		}
	};
}
//#endregion
export { r as default };
