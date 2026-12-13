import { formatJson as e, parseJson as t } from "../utils/format.js";
import { getAt as n, parsePointer as r } from "../utils/jsonPointer.js";
import { computed as i, ref as a, shallowRef as o, toRef as s, watch as c } from "vue";
import { isEqual as l, isFunction as u, isString as d } from "lodash-es";
//#region src/ui/AJsonEditor/compositionAPI/DocumentAPI.js
function f(f, { changeModel: p = () => {}, formatOptions: m = i(() => ({})) }) {
	let h = s(f, "modelValue"), g = s(f, "modelType"), _ = s(f, "resetValue"), v = s(f, "undoLimit"), y = o(void 0), b = o(void 0), x = o([]), S = a(0), C = a(null), w = o(/* @__PURE__ */ new Map()), T, E = 0, D = (e) => {
		let i = t(e, { bigNumbers: f.bigNumbers });
		return i.error || (w.value = new Map(i.unsafe.map(({ pointer: e }) => [e, e === null ? null : n(i.value, r(e))]))), i;
	}, O = (e) => g.value === "string" ? u(f.parse) ? { value: f.parse(e) } : !d(e) || e.trim() === "" ? { value: void 0 } : D(e) : { value: e }, k = (t) => g.value === "string" ? u(f.stringify) ? f.stringify(t) : t === void 0 ? "" : e(t, m.value) : t, A = () => {
		T = k(y.value), p({ model: T });
	}, j = (e) => {
		let t = O(e);
		C.value = t.error || null, y.value = t.error ? void 0 : t.value, b.value = _.value === void 0 ? y.value : O(_.value).value, x.value = [{
			document: y.value,
			label: "_A_JSON_EDITOR_HISTORY_START_",
			time: Date.now()
		}], S.value = 0;
	};
	c(h, (e) => {
		l(e, T) || j(e);
	}, { immediate: !0 });
	let M = (e, { label: t, extra: n, mergeKey: r } = {}) => {
		if (e === y.value) return !1;
		let i = Date.now(), a = x.value[S.value], o = r && a?.mergeKey === r && S.value === x.value.length - 1 && i - E < 1e3, s = x.value.slice(0, S.value + 1);
		return o ? s[s.length - 1] = {
			...a,
			document: e,
			time: i
		} : s.push({
			document: e,
			label: t,
			extra: n,
			mergeKey: r,
			time: i
		}), v.value && s.length > v.value + 1 && (s = [s[0], ...s.slice(s.length - v.value)]), E = i, x.value = s, S.value = s.length - 1, y.value = e, C.value = null, A(), !0;
	}, N = (e) => e < 0 || e >= x.value.length || e === S.value ? !1 : (S.value = e, y.value = x.value[e].document, E = 0, A(), !0), P = i(() => S.value > 0), F = i(() => S.value < x.value.length - 1), I = i(() => !l(y.value, b.value));
	return {
		canRedo: F,
		canReset: I,
		canUndo: P,
		commit: M,
		document: y,
		goToHistory: N,
		history: x,
		historyIndex: S,
		initialDocument: b,
		modelParseError: C,
		parseText: D,
		redo: () => N(S.value + 1),
		reset: () => I.value ? M(b.value, { label: "_A_JSON_EDITOR_HISTORY_RESET_" }) : !1,
		undo: () => N(S.value - 1),
		unsafeNumbers: w
	};
}
//#endregion
export { f as default };
