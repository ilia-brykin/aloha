import { computed as e, toRef as t, toRefs as n } from "vue";
import { cloneDeep as r } from "lodash-es";
//#region src/ui/ARouterLinkConfig/compositionAPI/ModelLocalAPI.js
function i(i, { emit: a }) {
	let o = t(i, "change"), s = t(i, "id"), c = t(i, "modelValue"), l = t(i, "type"), u = e(() => {
		if (c.value) return c.value;
		if (l.value === "routerLinkConfig") return {};
	}), d = ({ model: e, item: t }) => {
		a("update:modelValue", e), o.value({
			currentModel: e,
			id: s.value,
			item: t,
			model: e,
			props: n(i)
		});
	};
	return {
		changeParamModel: ({ model: e, id: t }) => {
			let n = r(c.value) || {};
			n.param = n.param || {}, n.param[t] = e, d({ model: n });
		},
		changeQueryModel: ({ model: e }) => {
			let t = r(c.value) || {};
			t.query = e, d({ model: t });
		},
		changeRouteModel: ({ model: e }) => {
			d(e ? { model: {
				route: e,
				query: c.value?.query
			} } : { model: {} });
		},
		changeRouteModelSelect: ({ currentModel: e, model: t, item: r }) => {
			a("update:modelValue", t), o.value({
				currentModel: e,
				id: s.value,
				item: r,
				model: t,
				props: n(i)
			});
		},
		changeTargetModel: ({ model: e }) => {
			let t = r(c.value) || {};
			t.target = e, d({ model: t });
		},
		modelLocal: u
	};
}
//#endregion
export { i as default };
