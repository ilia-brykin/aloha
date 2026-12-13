import { computed as e, toRef as t } from "vue";
import { find as n, keyBy as r } from "lodash-es";
//#region src/ATable/compositionAPI/ViewsAPI.js
function i(i, { emit: a }, { closePreviewAll: o = () => {} }) {
	let s = t(i, "views"), c = t(i, "modelFilters"), l = t(i, "modelView"), u = e(() => r(s.value, "id")), d = e(() => u.value[l.value]), f = e(() => s.value.length > 1);
	return {
		hasViews: f,
		initViewCurrent: () => {
			if (f.value) {
				let e = n(s.value, ["active", !0]), t = s.value[0].id;
				e && (t = e.id), a("updateView", {
					_modelView: t,
					view: u.value[t],
					modelFilters: c.value,
					init: !0
				});
			}
		},
		isViewTableVisible: e(() => !d.value || d.value.type === "table"),
		updateViewCurrent: (e) => {
			o(), a("updateView", {
				_modelView: e,
				view: u.value[e],
				modelFilters: c.value
			});
		},
		viewCurrent: d
	};
}
//#endregion
export { i as default };
