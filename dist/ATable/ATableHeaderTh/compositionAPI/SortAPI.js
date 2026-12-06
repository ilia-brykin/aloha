import e from "../../../AIcon/AIcon.js";
import { getComponentOption as t } from "../../../plugins/AComponentsPlugin.js";
import { computed as n, h as r, inject as i, toRef as a } from "vue";
//#region src/ATable/ATableHeaderTh/compositionAPI/SortAPI.js
var o = "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"16\" height=\"16\" fill=\"currentColor\" class=\"bi bi-caret-down-fill\" viewBox=\"0 0 16 16\">\n  <path d=\"M7.247 11.14 2.451 5.658C1.885 5.013 2.345 4 3.204 4h9.592a1 1 0 0 1 .753 1.659l-4.796 5.48a1 1 0 0 1-1.506 0z\"/>\n</svg>", s = "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"16\" height=\"16\" fill=\"currentColor\" class=\"bi bi-caret-up-fill\" viewBox=\"0 0 16 16\">\n  <path d=\"m7.247 4.86-4.796 5.481c-.566.647-.106 1.659.753 1.659h9.592a1 1 0 0 0 .753-1.659l-4.796-5.48a1 1 0 0 0-1.506 0z\"/>\n</svg>";
function c(c) {
	let l = a(c, "column"), u = a(c, "columnIndex"), d = a(c, "disabledSort"), f = a(c, "isSortingMultiColumn"), p = a(c, "modelSort"), m = a(c, "showFirstSortingSequenceNumber"), h = i("changeModelSort"), g = i("tableId"), _ = n(() => l.value.sortId), v = n(() => !!_.value), y = n(() => p.value.indexOf(_.value)), b = n(() => p.value.indexOf(`-${_.value}`)), x = n(() => y.value !== -1), S = n(() => b.value !== -1), C = n(() => v.value && (x.value || S.value)), w = n(() => {
		if (v.value) {
			let e = "none";
			return x.value ? e = "ascending" : S.value && (e = "descending"), { "aria-sort": e };
		}
		return {};
	}), T = n(() => r(e, {
		icon: s,
		class: "a_table__th__sort__icon a_table__th__sort__icon_up"
	})), E = n(() => r(e, {
		icon: o,
		class: "a_table__th__sort__icon a_table__th__sort__icon_down"
	})), D = n(() => {
		let e = [];
		return v.value && (S.value || e.push(T.value), x.value || e.push(E.value)), e;
	}), O = ({ $event: e }) => {
		d.value || h({
			$event: e,
			sortId: _.value
		});
	}, k = n(() => `${g.value}_th_${u.value}_screen_reader`);
	return {
		ariaSort: w,
		attributesForButtonSort: n(() => v.value ? {
			type: "button",
			disabled: d.value,
			isTitleHtml: t("ATable", "config")?.isHtmlTitleSort || !1,
			"aria-describedby": k.value,
			onClick: O
		} : { tag: "span" }),
		columnTextScreenReaderId: k,
		iconsSortable: D,
		isSortable: v,
		isSorting: C,
		sequenceNumberSort: n(() => {
			if ((f.value || C.value) && !(p.value.length <= 1 && !m.value)) {
				if (y.value !== -1) return y.value + 1;
				if (b.value !== -1) return b.value + 1;
			}
		}),
		titlesSort: n(() => {
			let e = [];
			return v.value && (e.push("_A_TABLE_SORT_TITLE_"), f.value && e.push("_A_TABLE_SORT_TITLE_MULTI_COLUMN_")), e;
		})
	};
}
//#endregion
export { c as default };
