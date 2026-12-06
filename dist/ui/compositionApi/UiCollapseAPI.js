import { computed as e, ref as t, toRef as n, watch as r } from "vue";
//#region src/ui/compositionApi/UiCollapseAPI.js
var i = "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"16\" height=\"16\" fill=\"currentColor\" class=\"bi bi-chevron-down\" viewBox=\"0 0 16 16\">\n  <path fill-rule=\"evenodd\" d=\"M1.646 4.646a.5.5 0 0 1 .708 0L8 10.293l5.646-5.647a.5.5 0 0 1 .708.708l-6 6a.5.5 0 0 1-.708 0l-6-6a.5.5 0 0 1 0-.708\"/>\n</svg>", a = "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"16\" height=\"16\" fill=\"currentColor\" class=\"bi bi-chevron-up\" viewBox=\"0 0 16 16\">\n  <path fill-rule=\"evenodd\" d=\"M7.646 4.646a.5.5 0 0 1 .708 0l6 6a.5.5 0 0 1-.708.708L8 5.707l-5.646 5.647a.5.5 0 0 1-.708-.708z\"/>\n</svg>";
function o(o, { emit: s }) {
	let c = n(o, "collapsible"), l = n(o, "id"), u = n(o, "isCollapsed"), d = n(o, "texts"), f = t(!1), p = e(() => f.value ? a : i), m = e(() => d.value?.collapseOpen || "_A_FIELDSET_COLLAPSE_OPEN_"), h = e(() => d.value?.collapseClose || "_A_FIELDSET_COLLAPSE_CLOSE_"), g = e(() => f.value ? m.value : h.value);
	return r(u, () => {
		f.value = u.value || !1;
	}), {
		iconCollapse: p,
		initIsCollapsedLocal: () => {
			c.value ? f.value = u.value || !1 : f.value = !1;
		},
		isCollapsedLocal: f,
		titleCollapse: g,
		toggleCollapse: () => {
			f.value = !f.value, s("toggleCollapse", {
				isCollapsed: f.value,
				id: l.value,
				props: o
			});
		}
	};
}
//#endregion
export { o as default };
