import e from "../../AValidatedJson/compositionAPI/AValidatedJsonErrorLabelsAPI.js";
import { getHtmlId as t } from "../../compositionApi/UiAPI.js";
import { AKeyChildren as n, AKeyId as r, AKeyLabel as i, AKeyLink as a } from "../../../const/AKeys.js";
import { computed as o, toRef as s } from "vue";
import { forEach as c, isUndefined as l } from "lodash-es";
// src/ui/AErrors/compositionAPI/LabelsAPI.js
function u(u) {
	let d = s(u, "optionsList"), f = s(u, "idPrefix"), p = s(u, "useFlatErrors"), { aValidatedJsonErrorLabels: m } = e(), h = ({ children: e }) => {
		let o = {};
		return c(e, (e) => {
			let s = t({
				id: e.id,
				idPrefix: e.idPrefix || f.value,
				htmlId: e.htmlId
			});
			o[e.id] = {
				[i]: e.labelError || e.label,
				[a]: l(e.isErrorLink) ? !0 : e.isErrorLink,
				[r]: s
			}, e.type === "validatedJson" && ["list", "json"].includes(e.mode) ? o[e.id][n] = _({
				options: e,
				htmlId: s
			}) : e?.children?.length && (p.value ? o = {
				...o,
				...h({ children: e.children })
			} : o[e.id][n] = h({ children: e.children }));
		}), o;
	}, g = o(() => {
		let e = {};
		return d.value.forEach((o) => {
			let s = t({
				id: o.id,
				idPrefix: o.idPrefix || f.value,
				htmlId: o.htmlId
			});
			e[o.id] = {
				[i]: o.labelError || o.label,
				[a]: l(o.isErrorLink) ? !0 : o.isErrorLink,
				[r]: s
			}, o.type === "validatedJson" && ["list", "json"].includes(o.mode) ? e[o.id][n] = _({
				options: o,
				htmlId: s
			}) : o.children && o.children.length && (p.value ? e = {
				...e,
				...h({ children: o.children })
			} : e[o.id][n] = h({ children: o.children }));
		}), e;
	});
	function _({ options: e, htmlId: o }) {
		let s = {}, l = m.value[e.id];
		return l && c(l, (c, l) => {
			s[l] = {
				[i]: c,
				[a]: !0,
				[r]: t({
					id: l,
					idPrefix: `${o}_`
				})
			}, e?.children?.length && (s[l][n] = h({ children: e.children }));
		}), s;
	}
	return { labelsLocal: g };
}
export { u as default };
