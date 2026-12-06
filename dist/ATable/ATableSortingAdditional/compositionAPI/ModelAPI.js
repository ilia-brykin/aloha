import e from "../../../utils/EventBus.js";
import { aLast as t } from "../../../utils/utilsArray.js";
import { computed as n, inject as r, ref as i, toRef as a } from "vue";
import { cloneDeep as o, forEach as s, startsWith as c } from "lodash-es";
//#region src/ATable/ATableSortingAdditional/compositionAPI/ModelAPI.js
function l(l, { closeDropdown: u = () => {}, countColumnsAll: d = n(() => 0), initDataForForm: f = () => {}, unappliedModelSort: p = i([]), wasOpenDropdown: m = i(!1) }) {
	let h = a(l, "isSortingMultiColumn"), g = a(l, "modelSort"), _ = r("changeModelSort"), v = r("tableId"), y = ({ model: e } = {}) => {
		if (m.value && !e) return;
		m.value = !0;
		let t = e || o(g.value);
		t.length < d.value && t.push(void 0), h.value || t.length > 1 && (t.length = 1);
		let n = [];
		s(t, (e) => {
			let t = e && e.replace(/^-/, ""), r = c(e, "-") ? "desc" : "asc";
			n.push({
				sortId: t,
				sortMode: r
			});
		}), p.value = n, f({ unappliedModelSort: n });
	}, b = ({ model: e }) => !h.value || e.length >= d.value ? !1 : !!t(e).sortId, x = ({ fullModel: e }) => {
		b({ model: e }) && e.push({
			sortId: void 0,
			sortMode: "asc"
		}), p.value = e, f({ unappliedModelSort: p.value });
	}, S = ({ item: e }) => {
		let t = e.additionalProps.index;
		t === p.value.length - 1 ? p.value[t].sortId = void 0 : p.value.splice(t, 1);
		let n = p.value.length - 1;
		p.value?.[n]?.sortId && p.value.push({
			sortId: void 0,
			sortMode: "asc"
		}), f({ unappliedModelSort: p.value });
	}, C = () => {
		let e = [];
		s(p.value, (t) => {
			t.sortId && e.push(`${t.sortMode === "asc" ? "" : "-"}${t.sortId}`);
		}), _({ modelAll: e }), u();
	}, w = ({ modelSort: e = [], tableId: t }) => {
		t === v.value && y({ model: e });
	}, T = () => {
		e.$on("changeTableSorting", w);
	}, E = () => {
		e.$off("changeTableSorting", w);
	}, D = n(() => g.value?.length || 0);
	return {
		changeModelSortInTable: C,
		countModelSort: D,
		destroyEventBus: E,
		initEventBus: T,
		initUnappliedModelSort: y,
		removeUnappliedModelSort: S,
		textCountModelSort: n(() => {
			if (D.value) return D.value;
		}),
		updateUnappliedModelSort: x
	};
}
//#endregion
export { l as default };
