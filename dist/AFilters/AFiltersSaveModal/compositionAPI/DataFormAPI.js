import { computed as e, ref as t, toRef as n } from "vue";
import { forEach as r } from "lodash-es";
//#region src/AFilters/AFiltersSaveModal/compositionAPI/DataFormAPI.js
function i(i, { model: a = t({}) }) {
	let o = n(i, "filtersSaved"), s = e(() => {
		let e = {};
		return r(o.value, (t) => {
			e[t.label] = !0;
		}), e;
	}), c = e(() => s.value[a.value.name]), l = e(() => {
		if (c.value) return "_A_FILTERS_SAVE_MODAL_NAME_HELP_TEXT_{{name}}_";
	});
	return {
		dataForm: e(() => [{
			id: "name",
			label: "_A_FILTERS_SAVE_LABEL_NAME_",
			type: "text",
			required: !0,
			extra: { name: a.value.name || "" },
			helpText: l.value
		}]),
		isUpdate: c
	};
}
//#endregion
export { i as default };
