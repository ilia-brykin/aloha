import { toRef as e } from "vue";
import { cloneDeep as t, isFunction as n, set as r } from "lodash-es";
//#region src/ui/AFieldset/compositionAPI/ModelAPI.js
function i(i, { emit: a }) {
	let o = e(i, "change"), s = e(i, "id"), c = e(i, "modelAll"), l = e(i, "modelValue"), u = e(i, "parentId"), d = e(i, "skipOwnIdInModelPath"), f = e(i, "useFlatModel");
	return { onUpdateModelLocal: ({ currentModel: e, id: i, item: p, model: m, props: h, component: g, fullModel: _ }) => {
		if (_) {
			let r = t(_);
			o.value({
				currentModel: e,
				id: i,
				item: p,
				fullModel: r,
				model: m,
				props: h
			}), n(g.change) && g.change({
				currentModel: e,
				id: i,
				item: p,
				fullModel: r,
				model: m,
				props: h
			});
			return;
		}
		let v = f.value ? t(l.value || {}) : t(c.value || l.value || {});
		if (f.value) r(v, i, t(m));
		else {
			let e = (d.value ? [...u.value, i] : [
				...u.value,
				s.value,
				i
			]).join(".");
			r(v, e, t(m));
		}
		a("update:modelValue", v), o.value({
			currentModel: e,
			id: i,
			item: p,
			fullModel: v,
			model: m,
			props: h
		}), n(g.change) && g.change({
			currentModel: e,
			id: i,
			item: p,
			fullModel: v,
			model: m,
			props: h
		});
	} };
}
//#endregion
export { i as default };
