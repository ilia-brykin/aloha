import { getTranslatedText as e } from "../../../../ATranslation/compositionAPI/UtilsAPI.js";
import { AKeyLabel as t } from "../../../../const/AKeys.js";
import n from "../../../../compositionAPI/AFiltersAPI.js";
import { typesModelArray as r } from "../../../../ui/const/AUiTypes.js";
import i from "../../../../ui/AInputNumberRange/utils/Types.js";
import { computed as a, toRef as o } from "vue";
import { filter as s, get as c, isFunction as l, isNil as u } from "lodash-es";
//#region src/AFilters/AFilterCenter/AFilterCenterItem/compositionAPI/ModelValuesAPI.js
function d(d, { filterLabel: f = a(() => ""), filterLabelForTitle: p = a(() => ""), hasCurrentFilter: m = a(() => !1) }) {
	let h = o(d, "dataKeyByKeyIdPerFilter"), g = o(d, "filter"), _ = o(d, "model"), { filterBoolean: v, filterDate: y } = n(), b = a(() => {
		if (g.value) return h.value[g.value.id];
	}), x = a(() => _.value?.length ? s(_.value, (e) => b.value && b.value[e]) : []), S = ({ label: t, suffixTranslated: n }) => {
		let r = e({ placeholder: t });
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
			let e = c(b.value, `${_.value}.${t}`);
			return e ? [{
				filterLabelTranslated: S({ label: f.value }),
				filterLabelForTitleTranslated: S({ label: p.value }),
				label: e
			}] : [];
		}
		if (r.value[g.value.type] || g.value.type === "radio" && g.value.isModelArray) {
			if (x.value.length) {
				if (x.value.length === 1) {
					let e = b.value?.[x.value[0]], n = e?.[t];
					if (g.value.mode === "one_per_group" && g.value.keyGroup) {
						let t = c(e, g.value.keyGroup);
						n = l(g.value.keyGroupCallback) ? `${g.value.keyGroupCallback({
							item: e,
							inDropdown: !1,
							group: t
						})} "${n}"` : `${t} "${n}"`;
					}
					return [{
						filterLabelTranslated: S({ label: f.value }),
						filterLabelForTitleTranslated: S({ label: p.value }),
						label: n,
						item: e,
						modelArray: x.value
					}];
				}
				return [{
					filterLabelTranslated: S({ label: f.value }),
					filterLabelForTitleTranslated: S({ label: p.value }),
					label: e({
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
			let t = g.value.keyFrom || "from", n = g.value.keyUntil || "until", r = [];
			if (!u(_.value?.[t]) && _.value?.[t] !== "") {
				let n = e({ placeholder: g.value.labelFrom || "_A_DATEPICKER_RANGE_FROM_" });
				r.push({
					filterLabelTranslated: S({
						label: f.value,
						suffixTranslated: n
					}),
					filterLabelForTitleTranslated: S({
						label: p.value,
						suffixTranslated: n
					}),
					label: y(_.value[t]),
					idSuffix: "_from",
					keyId: t
				});
			}
			if (!u(_.value?.[n]) && _.value?.[n] !== "") {
				let t = e({ placeholder: g.value.labelUntil || "_A_DATEPICKER_RANGE_UNTIL_" });
				r.push({
					filterLabelTranslated: S({
						label: f.value,
						suffixTranslated: t
					}),
					filterLabelForTitleTranslated: S({
						label: p.value,
						suffixTranslated: t
					}),
					label: y(_.value[n]),
					idSuffix: "_until",
					keyId: n
				});
			}
			return r;
		}
		if (i.indexOf(g.value.type) !== -1) {
			let t = g.value.keyMax || "max", n = g.value.keyMin || "min", r = [];
			if (!u(_.value?.[n]) && _.value?.[n] !== "") {
				let t = e({ placeholder: g.value.labelMin || "_A_INPUT_NUMBER_RANGE_LABEL_MIN_" });
				r.push({
					filterLabelTranslated: S({
						label: f.value,
						suffixTranslated: t
					}),
					filterLabelForTitleTranslated: S({
						label: p.value,
						suffixTranslated: t
					}),
					label: _.value[n],
					idSuffix: "_min",
					keyId: n
				});
			}
			if (!u(_.value?.[t]) && _.value?.[t] !== "") {
				let n = e({ placeholder: g.value.labelMax || "_A_INPUT_NUMBER_RANGE_LABEL_MAX_" });
				r.push({
					filterLabelTranslated: S({
						label: f.value,
						suffixTranslated: n
					}),
					filterLabelForTitleTranslated: S({
						label: p.value,
						suffixTranslated: n
					}),
					label: _.value[t],
					idSuffix: "_max",
					keyId: t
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
//#endregion
export { d as default };
