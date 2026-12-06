import { computed as e, toRef as t } from "vue";
import { cloneDeep as n, forEach as r, isArray as i, isString as a } from "lodash-es";
//#region src/compositionAPI/FocusByDestroyAPI.js
function o(o) {
	let s = t(o, "selectorClose"), c = t(o, "selectorCloseIds"), l = e(() => {
		let e = [];
		return c.value && (a(c.value) ? e.push(`#${c.value}`) : i(c.value) && r(c.value, (t) => {
			e.push(`#${t}`);
		})), s.value && (a(s.value) ? e.push(s.value) : i(s.value) && e.push(...s.value)), e;
	}), u = ({ selector: e }) => {
		let t = document.querySelector(e);
		return t ? (t.focus(), !0) : !1;
	};
	return { setFocusByDestroy: ({ fallback: e } = {}) => {
		if (!l.value.length && !e) return;
		let t = n(l.value);
		setTimeout(() => {
			let n = !1;
			r(t, (e) => {
				if (n = u({ selector: e }), n) return !1;
			}), !n && e && e();
		}, 300);
	} };
}
//#endregion
export { o as default };
