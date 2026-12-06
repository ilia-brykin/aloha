import { computed as e, toRef as t } from "vue";
import { cloneDeep as n, isFunction as r, set as i } from "lodash-es";
//#region src/ui/AForm/compositionAPI/ModelAPI.js
function a(a, { emit: o }) {
	let s = t(a, "modelValue"), c = e(() => s.value || {});
	return {
		modelValueLocal: c,
		onUpdateModelLocal: ({ currentModel: e, id: t, item: a, model: s, props: l, component: u, fullModel: d }) => {
			if (d) {
				let i = n(d);
				o("update:modelValue", i), o("change", {
					currentModel: e,
					id: t,
					item: a,
					fullModel: i,
					model: s,
					props: l
				}), r(u.change) && u.change({
					currentModel: e,
					id: t,
					item: a,
					fullModel: i,
					model: s,
					props: l
				});
				return;
			}
			let f = n(c.value);
			i(f, t, n(s)), o("update:modelValue", f), o("change", {
				currentModel: e,
				id: t,
				item: a,
				fullModel: f,
				model: s,
				props: l
			}), r(u.change) && u.change({
				currentModel: e,
				id: t,
				item: a,
				fullModel: f,
				model: s,
				props: l
			});
		}
	};
}
//#endregion
export { a as default };
