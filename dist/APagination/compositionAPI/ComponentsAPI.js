import e from "../APaginationCountPerPage/APaginationCountPerPage.js";
import t from "../APaginationPages/APaginationPages.js";
import { aSortBy as n } from "../../utils/utils.js";
import { computed as r, h as i, toRef as a } from "vue";
import { forEach as o, omit as s } from "lodash-es";
// src/APagination/compositionAPI/ComponentsAPI.js
function c(c, { slots: l = {}, updateLimit: u = () => {}, updateOffset: d = () => {} }) {
	let f = a(c, "disabled"), p = a(c, "limit"), m = a(c, "limitsPerPage"), h = a(c, "maxPages"), g = a(c, "modes"), _ = a(c, "offset"), v = a(c, "rowsLength"), y = a(c, "texts"), b = a(c, "totalCount"), x = r(() => {
		let e = [];
		return o(g.value, (t, n) => {
			e.push({
				...t,
				component: n
			});
		}), n(e, "position");
	});
	return { components: r(() => {
		let n = [];
		return o(x.value, (r) => {
			r.component === "perPage" ? n.push(i(e, {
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
			})) : r.component === "pagination" && n.push(i(t, {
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
		}), n;
	}) };
}
export { c as default };
