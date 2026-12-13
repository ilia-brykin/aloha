import { isBrowser as e } from "../../utils/isBrowser.js";
import { resolveElement as t } from "../utils/utils.js";
import { onBeforeUnmount as n, onMounted as r, ref as i, toRef as a, watch as o } from "vue";
//#region src/AScrollMenu/compositionAPI/ActiveAPI.js
var s = 150, c = 2;
function l(l, { emit: u }, { getElementByItemId: d = () => void 0, itemsLocal: f = i([]) }) {
	let p = a(l, "modelValue"), m = a(l, "offset"), h = a(l, "scrollContainer"), g = i(p.value), _, v, y, b, x = (e) => {
		g.value !== e && (g.value = e, u("update:modelValue", e));
	}, S = () => {
		if (b === globalThis.window || !b) {
			let e = document.documentElement;
			return {
				scrollTop: globalThis.scrollY || e.scrollTop || 0,
				clientHeight: globalThis.innerHeight || e.clientHeight,
				scrollHeight: e.scrollHeight,
				top: 0
			};
		}
		return {
			scrollTop: b.scrollTop,
			clientHeight: b.clientHeight,
			scrollHeight: b.scrollHeight,
			top: b.getBoundingClientRect().top
		};
	}, C = () => {
		y = void 0;
		let e = f.value;
		if (!e.length) return;
		if (_) {
			x(_);
			return;
		}
		let t = S();
		if (t.scrollHeight > t.clientHeight && t.scrollTop + t.clientHeight >= t.scrollHeight - c) {
			x(e[e.length - 1].id);
			return;
		}
		let n = e[0].id;
		for (let r of e) {
			let e = d(r.id);
			if (e) {
				if (e.getBoundingClientRect().top - t.top <= m.value + 1) n = r.id;
				else break;
			}
		}
		x(n);
	}, w = () => {
		y === void 0 && (typeof requestAnimationFrame == "function" ? y = requestAnimationFrame(C) : C());
	}, T = () => {
		_ = void 0, w();
	}, E = () => {
		_ && (clearTimeout(v), v = setTimeout(T, s)), w();
	}, D = (e) => {
		_ = e, x(e), clearTimeout(v), v = setTimeout(T, 750);
	}, O = () => {
		b && b.removeEventListener("scroll", E), e() && globalThis.removeEventListener("resize", w), b = void 0;
	}, k = () => {
		O(), e() && (b = t(h.value, globalThis.window), b.addEventListener("scroll", E, { passive: !0 }), globalThis.addEventListener("resize", w));
	};
	return r(() => {
		k(), C();
	}), n(() => {
		O(), clearTimeout(v), y !== void 0 && typeof cancelAnimationFrame == "function" && cancelAnimationFrame(y);
	}), o(p, (e) => {
		e !== g.value && (g.value = e);
	}), o(h, k), o(f, w), o(m, w), {
		activeId: g,
		lock: D,
		recalculate: C
	};
}
//#endregion
export { l as default };
