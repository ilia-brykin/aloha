import { computed as e, ref as t, toRef as n } from "vue";
import { get as r, isEmpty as i, isNil as a, size as o } from "lodash-es";
//#region src/ui/AValidatedJson/compositionAPI/SingleModeAPI.js
function s(s, { childrenFiltered: c = e(() => []), htmlIdLocal: l = e(() => void 0), onChange: u = () => {} }) {
	let d = n(s, "mode"), f = n(s, "modelValue"), p = n(s, "modeOptions"), m = n(s, "readonly"), h = n(s, "required"), g = n(s, "typedBaseId"), _ = n(s, "typedChildren"), v = t(void 0), y = e(() => p.value?.labelCheckbox || "_A_VALIDATED_JSON_SINGLE_LABEL_CHECKBOX_"), b = e(() => !(i(_.value) || !g.value)), x = e(() => r(f.value, g.value)), S = e(() => x.value && _.value[x.value]?.length ? _.value[x.value] : []), C = ({ model: e }) => {
		v.value = e, e || u({
			currentModel: void 0,
			model: void 0,
			fullModel: void 0
		});
	}, w = e(() => !!(a(v.value) && o(f.value) > 0 || h.value || v.value)), T = e(() => ({
		class: "a_column a_column_12",
		modelValue: w.value,
		type: "oneCheckbox",
		falseValue: !1,
		id: `${l.value}_show_form_checkbox`,
		label: y.value,
		change: C
	}));
	return {
		initSingleModeModelCheckbox: () => {
			d.value === "single" && !m.value && o(f.value) === 0 && (v.value = p.value.optionalSingleDefault);
		},
		singleModeChildren: e(() => w.value ? b.value ? [...c.value, ...S.value] : c.value : []),
		singleModeDataFormCheckbox: T
	};
}
//#endregion
export { s as default };
