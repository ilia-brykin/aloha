import e from "../../../../compositionAPI/AFiltersAPI.js";
import { getTranslatedText as t } from "../../../../ATranslation/compositionAPI/UtilsAPI.js";
import n from "../../../../ui/AInputNumberRange/utils/Types.js";
import { AKeyLabel as r } from "../../../../const/AKeys.js";
import { typesModelArray as i } from "../../../../ui/const/AUiTypes.js";
import { computed as a, toRef as o } from "vue";
import { filter as s, get as c, isFunction as l, isNil as u } from "lodash-es";
// src/AFilters/AFilterCenter/AFilterCenterItem/compositionAPI/ModelValuesAPI.js
function d(d, { filterLabel: f = a(() => ""), filterLabelForTitle: p = a(() => ""), hasCurrentFilter: m = a(() => !1) }) {
	let h = o(d, "dataKeyByKeyIdPerFilter"), g = o(d, "filter"), _ = o(d, "model"), { filterBoolean: v, filterDate: y } = e(), b = a(() => {
		if (g.value) return h.value[g.value.id];
	}), x = a(() => _.value?.length ? s(_.value, (e) => b.value && b.value[e]) : []), S = ({ label: e, suffixTranslated: n }) => {
		let r = t({ placeholder: e });
		return n ? `${r} ${n}` : r;
	};
	return { modelValuesForCurrentFilter: a(() => {
		if (!m.value) return [];
		if (g.value.type === "switch" || g.value.type === "oneCheckbox") return [{
			filterLabelTranslated: S({ label: f.value }),
			filterLabelForTitleTranslated: S({ label: p.value }),
			label: v(_.value)
		}];
		if (g.value.type === "date") return [{
			filterLabelTranslated: S({ label: f.value }),
			filterLabelForTitleTranslated: S({ label: p.value }),
			label: y(_.value)
		}];
		if (g.value.type === "select" || g.value.type === "radio") {
			let e = c(b.value, `${_.value}.${r}`);
			return e ? [{
				filterLabelTranslated: S({ label: f.value }),
				filterLabelForTitleTranslated: S({ label: p.value }),
				label: e
			}] : [];
		}
		if (i.value[g.value.type] || g.value.type === "radio" && g.value.isModelArray) {
			if (x.value.length) {
				if (x.value.length === 1) {
					let e = b.value?.[x.value[0]], t = e?.[r];
					if (g.value.mode === "one_per_group" && g.value.keyGroup) {
						let n = c(e, g.value.keyGroup);
						t = l(g.value.keyGroupCallback) ? `${g.value.keyGroupCallback({
							item: e,
							inDropdown: !1,
							group: n
						})} "${t}"` : `${n} "${t}"`;
					}
					return [{
						filterLabelTranslated: S({ label: f.value }),
						filterLabelForTitleTranslated: S({ label: p.value }),
						label: t,
						item: e,
						modelArray: x.value
					}];
				}
				return [{
					filterLabelTranslated: S({ label: f.value }),
					filterLabelForTitleTranslated: S({ label: p.value }),
					label: t({
						placeholder: "_A_FILTERS_SELECTED_{{count}}_",
						extra: {
							count: x.value.length,
							modelArray: x.value
						}
					}),
					modelArray: x.value,
					extra: {
						count: x.value.length,
						modelArray: x.value
					}
				}];
			}
			return [];
		}
		if (g.value.type === "dateRange") {
			let e = g.value.keyFrom || "from", n = g.value.keyUntil || "until", r = [];
			if (!u(_.value?.[e]) && _.value?.[e] !== "") {
				let n = t({ placeholder: g.value.labelFrom || "_A_DATEPICKER_RANGE_FROM_" });
				r.push({
					filterLabelTranslated: S({
						label: f.value,
						suffixTranslated: n
					}),
					filterLabelForTitleTranslated: S({
						label: p.value,
						suffixTranslated: n
					}),
					label: y(_.value[e]),
					idSuffix: "_from",
					keyId: e
				});
			}
			if (!u(_.value?.[n]) && _.value?.[n] !== "") {
				let e = t({ placeholder: g.value.labelUntil || "_A_DATEPICKER_RANGE_UNTIL_" });
				r.push({
					filterLabelTranslated: S({
						label: f.value,
						suffixTranslated: e
					}),
					filterLabelForTitleTranslated: S({
						label: p.value,
						suffixTranslated: e
					}),
					label: y(_.value[n]),
					idSuffix: "_until",
					keyId: n
				});
			}
			return r;
		}
		if (n.indexOf(g.value.type) !== -1) {
			let e = g.value.keyMax || "max", n = g.value.keyMin || "min", r = [];
			if (!u(_.value?.[n]) && _.value?.[n] !== "") {
				let e = t({ placeholder: g.value.labelMin || "_A_INPUT_NUMBER_RANGE_LABEL_MIN_" });
				r.push({
					filterLabelTranslated: S({
						label: f.value,
						suffixTranslated: e
					}),
					filterLabelForTitleTranslated: S({
						label: p.value,
						suffixTranslated: e
					}),
					label: _.value[n],
					idSuffix: "_min",
					keyId: n
				});
			}
			if (!u(_.value?.[e]) && _.value?.[e] !== "") {
				let n = t({ placeholder: g.value.labelMax || "_A_INPUT_NUMBER_RANGE_LABEL_MAX_" });
				r.push({
					filterLabelTranslated: S({
						label: f.value,
						suffixTranslated: n
					}),
					filterLabelForTitleTranslated: S({
						label: p.value,
						suffixTranslated: n
					}),
					label: _.value[e],
					idSuffix: "_max",
					keyId: e
				});
			}
			return r;
		}
		return [{
			label: _.value,
			filterLabelTranslated: S({ label: f.value }),
			filterLabelForTitleTranslated: S({ label: p.value })
		}];
	}) };
}
export { d as default };
