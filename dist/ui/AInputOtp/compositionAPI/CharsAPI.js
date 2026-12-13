import { computed as e, nextTick as t, ref as n, toRef as r, watch as i } from "vue";
import { isFunction as a, isNil as o } from "lodash-es";
//#region src/ui/AInputOtp/compositionAPI/CharsAPI.js
var s = {
	numeric: /^\d$/,
	alphanumeric: /^[\p{L}\p{N}]$/u
};
function c(c, { emit: l }, { changeModel: u = () => {} }) {
	let d = r(c, "charType"), f = r(c, "isUppercase"), p = r(c, "length"), m = r(c, "modelUndefined"), h = r(c, "modelValue"), g = r(c, "validator"), _ = n([]), v = e(() => o(h.value) ? "" : `${h.value}`), y = e(() => _.value.join("")), b = e(() => [...Array(p.value).keys()]), x = e(() => _.value.length === p.value && _.value.every((e) => !!e)), S = e(() => {
		let e = _.value.findIndex((e) => !e);
		return e === -1 ? _.value.length < p.value ? _.value.length : p.value - 1 : e;
	}), C = (e) => f.value ? e.toLocaleUpperCase() : e, w = ({ char: e, index: t }) => {
		if (a(g.value)) return !!g.value({
			char: e,
			index: t
		});
		let n = s[d.value];
		return n ? n.test(e) : !/\s/.test(e);
	}, T = () => {
		if (v.value === y.value) return;
		let e = [...v.value].slice(0, p.value);
		_.value = b.value.map((t) => e[t] || "");
	}, E = ({ triggerDetails: e }) => {
		let n = y.value;
		u({
			model: n === "" ? m.value : n,
			triggerDetails: e
		}), x.value && t(() => {
			l("finish", { model: n });
		});
	};
	return i([h, p], T, { immediate: !0 }), {
		charsLocal: _,
		clearChar: ({ index: e, triggerDetails: t = "delete" }) => {
			if (!_.value[e]) return !1;
			let n = [..._.value];
			return n[e] = "", _.value = n, E({ triggerDetails: t }), !0;
		},
		indexes: b,
		indexFirstEmpty: S,
		isCharAllowed: w,
		isComplete: x,
		modelLocal: y,
		setText: ({ text: e, index: t, triggerDetails: n = "input" }) => {
			let r = [..._.value], i = t, a = 0;
			return [...e].forEach((e) => {
				i >= p.value || w({
					char: e,
					index: i
				}) && (r[i] = C(e), i++, a++);
			}), a && (_.value = r, E({ triggerDetails: n })), a;
		}
	};
}
//#endregion
export { c as default };
