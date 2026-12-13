import e from "../../../const/AKeysCode.js";
import { computed as t, ref as n, toRef as r } from "vue";
import { isNumber as i } from "lodash-es";
//#region src/ui/AInputNumber/compositionAPI/InputEventsAPI.js
function a(a, { decrease: o = () => {}, increase: s = () => {}, inputRef: c = n({}), onBlur: l = () => {}, setCurrentValue: u = () => {}, userInput: d = n(null), currentValue: f = n(void 0), displayValue: p = t(() => ""), isTypeNumber: m = t(() => !0) }) {
	let h = r(a, "type"), g = r(a, "eAllowed"), _ = r(a, "min"), v = r(a, "modelValue");
	return {
		handleInput: (e) => {
			if (m.value) {
				let t = e.target.value;
				d.value = t, u(t === "" ? null : Number(t), !1);
				return;
			}
			let t = e.target.value.trim();
			if (h.value === "integerNonNegative") {
				let e = t.match(/\d+/g);
				if (e !== null) {
					let n = parseInt(e.join(""), 10);
					n = Math.max(n, 0), t = n;
				} else t = null;
				u(t), c.value.value = t;
			} else if (h.value === "integerPositive") {
				if (t === "0") t = null;
				else {
					let e = t.match(/\d+/g);
					if (e !== null) {
						let n = parseInt(e.join(""), 10);
						n = Math.max(n, 1), t = n;
					} else t = null;
				}
				u(t), c.value.value = t;
			} else if (h.value === "integer") {
				let e = t.match(/\d+/g);
				if (e !== null) {
					let n = parseInt(e.join(""), 10);
					t.indexOf("-") !== -1 && (n = -n), t = n, u(t), c.value.value = t;
				} else t === "-" ? (t = "-", c.value.value = t) : (t = null, u(t), c.value.value = t);
			}
		},
		handleInputChange: (e) => {
			if (!m.value) return;
			let t = e.target.value, n = t === "" ? "" : Number(t);
			(i(n) && !Number.isNaN(n) || t === "") && u(n), d.value = null;
		},
		handleKeydown: (t) => {
			t.keyCode === e.arrowUp ? (s(), t.preventDefault()) : t.keyCode === e.arrowDown ? (o(), t.preventDefault()) : (!g.value && (t.key === "e" || t.key === "E") || _.value >= 0 && t.key === "-" || t.key === "+") && (t.preventDefault(), t.stopPropagation());
		},
		onBlurNumber: (e) => {
			(d.value !== null || !v.value && v.value !== 0) && (d.value = null, f.value = v.value, c.value.value = p.value), l(e);
		}
	};
}
//#endregion
export { a as default };
