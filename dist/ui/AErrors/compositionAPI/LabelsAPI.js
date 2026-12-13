import { AKeyChildren as e, AKeyId as t, AKeyLabel as n, AKeyLink as r } from "../../../const/AKeys.js";
import { getHtmlId as i } from "../../compositionApi/UiAPI.js";
import a from "../../AValidatedJson/compositionAPI/AValidatedJsonErrorLabelsAPI.js";
import { computed as o, toRef as s } from "vue";
import { forEach as c, isUndefined as l } from "lodash-es";
//#region src/ui/AErrors/compositionAPI/LabelsAPI.js
function u(u) {
	let d = s(u, "optionsList"), f = s(u, "idPrefix"), p = s(u, "useFlatErrors"), { aValidatedJsonErrorLabels: m } = a(), h = ({ children: a }) => {
		let o = {};
		return c(a, (a) => {
			let s = i({
				id: a.id,
				idPrefix: a.idPrefix || f.value,
				htmlId: a.htmlId
			});
			o[a.id] = {
				[n]: a.labelError || a.label,
				[r]: l(a.isErrorLink) ? !0 : a.isErrorLink,
				[t]: s
			}, a.type === "validatedJson" && ["list", "json"].includes(a.mode) ? o[a.id][e] = _({
				options: a,
				htmlId: s
			}) : a?.children?.length && (p.value ? o = {
				...o,
				...h({ children: a.children })
			} : o[a.id][e] = h({ children: a.children }));
		}), o;
	}, g = o(() => {
		let a = {};
		return d.value.forEach((o) => {
			let s = i({
				id: o.id,
				idPrefix: o.idPrefix || f.value,
				htmlId: o.htmlId
			});
			a[o.id] = {
				[n]: o.labelError || o.label,
				[r]: l(o.isErrorLink) ? !0 : o.isErrorLink,
				[t]: s
			}, o.type === "validatedJson" && ["list", "json"].includes(o.mode) ? a[o.id][e] = _({
				options: o,
				htmlId: s
			}) : o.children && o.children.length && (p.value ? a = {
				...a,
				...h({ children: o.children })
			} : a[o.id][e] = h({ children: o.children }));
		}), a;
	});
	function _({ options: a, htmlId: o }) {
		let s = {}, l = m.value[a.id];
		return l && c(l, (c, l) => {
			s[l] = {
				[n]: c,
				[r]: !0,
				[t]: i({
					id: l,
					idPrefix: `${o}_`
				})
			}, a?.children?.length && (s[l][e] = h({ children: a.children }));
		}), s;
	}
	return { labelsLocal: g };
}
//#endregion
export { u as default };
