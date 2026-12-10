import { getTranslatedText as e, isPlaceholderTranslate as t } from "../../ATranslation/compositionAPI/UtilsAPI.js";
import n from "../const/AKeyBreadcrumbs.js";
import { AKeyChildren as r, AKeyId as i, AKeyLabel as a, AKeyParent as o } from "../../const/AKeys.js";
import { computed as s, toRef as c } from "vue";
import { clone as l, cloneDeep as u, forEach as d, get as f, isNil as p, keyBy as m } from "lodash-es";
// src/AMenu/compositionAPI/DataAPI.js
function h(h) {
	let g = c(h, "data"), _ = c(h, "isTranslated"), v = c(h, "keyChildren"), y = c(h, "keyId"), b = c(h, "keyLabel"), x = c(h, "keyLabelCallback"), S = ({ breadcrumbs: e = [], parentId: t, parentLabel: n }) => {
		let r = l(e);
		return t && r.push({
			parentId: t,
			label: n
		}), r;
	}, C = ({ dataClone: s, dataFlat: c = [], parentId: l, parentLabel: u, breadcrumbs: p = [] }) => (d(s, (s) => {
		s[i] = f(s, y.value), s[o] = l, s[n] = S({
			breadcrumbs: p,
			parentId: l,
			parentLabel: u
		});
		let d;
		if (d = x.value ? x.value({ item: s }) : f(s, b.value), _.value && t(d) && (d = e({ placeholder: d })), s[a] = d, v.value) {
			let e = f(s, v.value);
			e && e.length && (C({
				dataClone: e,
				parentId: s[i],
				parentLabel: s[a],
				dataFlat: c,
				breadcrumbs: s[n]
			}), s[r] = e);
		}
		c.push(s);
	}), c), w = s(() => {
		let e = u(g.value), t = [];
		return t = C({
			dataClone: e,
			dataFlat: t
		}), t;
	}), T = s(() => {
		let e = [], t = {};
		return d(w.value, (n) => {
			let r = n[o];
			p(r) ? e.push(n) : (t[r] = t[r] || [], t[r].push(n));
		}), {
			main: e,
			children: t
		};
	});
	return {
		dataKeyById: s(() => m(w.value, i)),
		dataProParent: T
	};
}
export { h as default };
