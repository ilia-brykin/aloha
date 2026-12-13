import { computed as e, ref as t, toRef as n } from "vue";
import { cloneDeep as r, forEach as i, get as a, isEmpty as o, unset as s } from "lodash-es";
//#region src/ui/AValidatedJson/AValidatedJsonModalCreateOrUpdate/composiitionAPI/DataFormAPI.js
function c(c, { model: l = t({}), updateModel: u = () => {} }) {
	let d = n(c, "children"), f = n(c, "typedBaseId"), p = n(c, "typedChildren"), m = e(() => !(o(p.value) || !f.value)), h = e(() => a(l.value, f.value)), g = e(() => h.value && p.value[h.value]?.length ? p.value[h.value] : []);
	return {
		changeDataForm: ({ fullModel: e, id: t } = {}) => {
			if (t === f.value) {
				let t = r(e) || {};
				i(g.value, (e) => {
					s(t, e.id);
				}), u(t);
			} else u(e);
		},
		dataForm: e(() => m.value ? [...d.value, ...g.value] : d.value)
	};
}
//#endregion
export { c as default };
