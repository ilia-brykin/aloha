import { aSortBy as e } from "../../utils/utils.js";
import t from "../APaginationCountPerPage/APaginationCountPerPage.js";
import n from "../APaginationPages/APaginationPages.js";
import { computed as r, h as i, toRef as a } from "vue";
import { forEach as o, omit as s } from "lodash-es";
//#region src/APagination/compositionAPI/ComponentsAPI.js
function c(c, { slots: l = {}, updateLimit: u = () => {}, updateOffset: d = () => {} }) {
	let f = a(c, "disabled"), p = a(c, "limit"), m = a(c, "limitsPerPage"), h = a(c, "maxPages"), g = a(c, "modes"), _ = a(c, "offset"), v = a(c, "rowsLength"), y = a(c, "texts"), b = a(c, "totalCount"), x = r(() => {
		let t = [];
		return o(g.value, (e, n) => {
			t.push({
				...e,
				component: n
			});
		}), e(t, "position");
	});
	return { components: r(() => {
		let e = [];
		return o(x.value, (r) => {
			r.component === "perPage" ? e.push(i(t, {
				disabled: f.value,
				limit: p.value,
				limitsPerPage: m.value,
				mode: r.mode,
				offset: _.value,
				rowsLength: v.value,
				showTextCountFromTo: r.showTextCountFromTo,
				texts: y.value,
				totalCount: b.value,
				"onUpdate:limit": u
			})) : r.component === "pagination" && e.push(i(n, {
				...s(r, ["component", "position"]),
				disabled: f.value,
				limit: p.value,
				maxPages: h.value,
				mode: r.mode,
				offset: _.value,
				texts: y.value,
				totalCount: b.value,
				"onUpdate:limit": u,
				"onUpdate:offset": d
			}, l));
		}), e;
	}) };
}
//#endregion
export { c as default };
