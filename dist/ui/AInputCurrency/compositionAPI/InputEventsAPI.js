import e from "../../../const/AKeysCode.js";
import { computed as t, ref as n, toRef as r } from "vue";
import { includes as i, isNil as a, times as o } from "lodash-es";
//#region src/ui/AInputCurrency/compositionAPI/InputEventsAPI.js
function s(s, { adjustFloatPartAndDivider: c = () => {}, decrease: l = () => {}, getCleanIntValue: u = () => {}, increase: d = () => {}, modelNumber: f = t(() => void 0), modelUndefinedLocal: p = t(() => void 0), normalizeValueFromModel: m = (e) => e, onBlur: h = () => {}, onFocus: g = () => {}, setCurrentValue: _ = () => {} }) {
	let v = r(s, "decimalDivider"), y = n(void 0), b = r(s, "integerPartMaxLength"), x = r(s, "max"), S = r(s, "min"), C = r(s, "modelValue"), w = r(s, "readonly"), T = r(s, "required"), E = r(s, "skipRequiredModelInit"), D = r(s, "decimalPartLength"), O = r(s, "thousandDivider"), k = r(s, "validationOnChange"), A = n(0), j = navigator.userAgent.indexOf("Firefox") === -1 ? 0 : 1, M = [
		e.tab,
		e.del,
		e.escape,
		e.backspace,
		e.arrowLeft,
		e.arrowRight,
		e.home,
		e.end
	], N = t(() => !D.value), P = (e) => Number(`${e}`.replaceAll(O.value, "").replace(v.value, ".")), F = ({ value: e, start: t, end: n, replacement: r = "" }) => `${e.slice(0, t)}${r}${e.slice(n)}`, I = (e) => e === "0" || e === "-0", L = ({ value: e, updateOutside: t, trigger: n, triggerDetails: r }) => {
		_({
			value: e,
			updateOutside: t,
			trigger: n,
			triggerDetails: r
		});
	}, R = (e) => {
		requestAnimationFrame(() => {
			y.value?.setSelectionRange(e, e);
		});
	}, z = (e) => {
		let t = e.indexOf(v.value);
		R(t === -1 ? e.length : t);
	}, B = ({ trigger: e, triggerDetails: t } = {}) => {
		let n = c(x.value);
		L({
			value: n,
			trigger: e,
			triggerDetails: t
		});
	}, V = ({ trigger: e, triggerDetails: t } = {}) => {
		let n = c(S.value);
		L({
			value: n,
			trigger: e,
			triggerDetails: t
		});
	}, H = (e) => {
		if (!k.value || (!T.value || E.value) && (a(e) || e === "")) return !1;
		let t = P(e);
		return Number.isNaN(t) ? !1 : !a(x.value) && t > x.value ? (f.value < x.value && B(), !0) : !a(S.value) && t < S.value && (f.value > S.value && V(), !0);
	}, U = (e, { value: t, updateOutside: n = !1, triggerDetails: r = "keydown" } = {}) => {
		if ((!T.value || E.value) && a(t) && !e?.target?.value) {
			L({
				value: t,
				updateOutside: n,
				triggerDetails: r
			});
			return;
		}
		let i;
		i = n ? m(t) : a(t) ? e.target.value : `${t}`;
		let s = i.indexOf(v.value) !== -1, c = y.value?.selectionStart, l = i.split(v.value), d = l[0].length && l[0][0] === "-" ? "-" : "", f = Number(l[0].replace(/[^0-9]/g, "")).toString(), p = l[1] ? l[1].substring(0, D.value) : "";
		if (a(f) || f === "") return;
		let h = O.value ? u({
			value: f,
			thousandDivider: O.value
		}) : f, g;
		if (N.value) g = `${d}${h}`;
		else if (n) {
			let e = p || "", t = o(D.value - e.length, () => "0").join("");
			g = `${d}${h}${v.value}${e}${t}`;
		} else g = p ? `${d}${h}${v.value}${p}` : s ? `${d}${h}${v.value}` : `${d}${h}`;
		k.value && H(g) || (L({
			value: g,
			updateOutside: n,
			triggerDetails: r
		}), R(c));
	}, W = ({ value: e, cursorPosition: t }) => {
		if (!(S.value >= 0)) {
			if (a(e) || e === "") {
				let e = c("-0");
				if (H(e)) return;
				L({
					value: e,
					triggerDetails: "decrement"
				}), z(e);
			} else e[0] !== "-" && (A.value++, requestAnimationFrame(() => {
				let n = `-${e}`;
				H(n) || (L({
					value: n,
					triggerDetails: "decrement"
				}), R(t + 1)), A.value--;
			}, j));
		}
	}, G = ({ value: e, cursorPosition: t }) => {
		e[0] === "-" && (A.value++, requestAnimationFrame(() => {
			let n = e.replace("-", "");
			H(n) || (L({
				value: n,
				triggerDetails: "increment"
			}), R(t > 0 ? t - 1 : 0)), A.value--;
		}, j));
	}, K = ({ value: e }, t) => {
		t.shiftKey || (A.value++, requestAnimationFrame(() => {
			let t = y.value?.selectionStart;
			if (O.value && e[t - 1] === O.value) {
				let e = t - 1;
				R(e);
			}
			A.value--;
		}, j));
	}, q = ({ value: e }, t) => {
		t.shiftKey || requestAnimationFrame(() => {
			A.value++;
			let t = y.value?.selectionStart;
			if (O.value && e[t - 1] === O.value) {
				let e = t + 1;
				R(e);
			}
			A.value--;
		}, j);
	}, J = ({ value: e, cursorPosition: t }, n) => {
		requestAnimationFrame(() => {
			A.value++;
			let r = y.value?.value;
			if (n) {
				let t = e.length + 1;
				r[r.length - 1] === v.value && (r += o(D.value, () => "0").join(""), L({
					value: r,
					triggerDetails: "keydown"
				}), R(t));
			} else {
				let n = e.substring(0, t).split("").reverse().join("").replaceAll(O.value, "").match(/.{1,3}/g).join(O.value).split("").reverse().join(""), r = e.substring(t, e.length).replace(/[^0-9]/g, "").substring(0, D.value);
				r = `${r}${o(D.value - r.length, () => "0").join("")}`;
				let i = [n, r].join(v.value);
				L({
					value: i,
					triggerDetails: "keydown"
				}), R(n.length + 1);
			}
			A.value--;
		});
	}, Y = ({ cursorPosition: e, numberOfSymbols: t }) => {
		let n = e && e - 1;
		y.value?.value?.length < t - 1 && n > 0 && n--, R(n);
	}, X = ({ hasDecimalDivider: e, value: t, cursorPosition: n }) => {
		let r = t.length;
		if (!N.value) {
			let i = t.indexOf(v.value);
			if (e && i === n - 1) {
				let e = t.split(v.value)[0];
				A.value++, requestAnimationFrame(() => {
					Y({
						cursorPosition: n,
						numberOfSymbols: r
					}), L({
						value: e,
						triggerDetails: "backspace"
					}), A.value--;
				}, j);
				return;
			}
			A.value++, requestAnimationFrame(() => {
				Y({
					cursorPosition: n,
					numberOfSymbols: r
				}), A.value--;
			}, j);
		}
	}, Z = ({ value: e, $event: t, hasDecimalDivider: n, cursorPosition: r }) => {
		if (!N.value && n && e[r] === v.value) {
			let t = e.split(v.value)[0];
			L({
				value: t,
				triggerDetails: "delete"
			}), R(r);
		} else if (O.value) {
			if (e[r] === O.value) {
				t.preventDefault();
				let i = r, a = e.split(v.value), o = a[0], s = a[1], c = o.split("");
				c.splice(r + 1, 1), c = c.reverse().join("").replaceAll(O.value, "").match(/.{1,3}/g).join(O.value).split("").reverse().join("");
				let l;
				l = N.value ? c : s ? `${c}${v.value}${s}` : n ? `${c}${v.value}` : c, L({
					value: l,
					triggerDetails: "delete"
				}), R(i + 1);
			} else requestAnimationFrame(() => {
				A.value++, (y.value?.value).length < e.length - 1 && R(r > 0 ? r - 1 : 0), A.value--;
			}, j);
		}
	}, Q = (t) => {
		if (A.value) {
			t.preventDefault();
			return;
		}
		let n = y.value?.selectionStart, r = y.value?.selectionEnd, a = r - n > 0, o = t.target.value, s = t.keyCode, c = t.key, u = t.ctrlKey || t.metaKey, f = /^[0-9]$/.test(c), p = c === "0", m = c === "-", h = c === "+", g = c === v.value && !!D.value, _ = t.target.value.indexOf(v.value), x = _ !== -1, S = y.value?.selectionStart, C = S === o.length, w = {
			value: o,
			keyCode: s,
			keyValue: c,
			keyIsNumber: f,
			keyIsDecimalDivider: g,
			hasDecimalDivider: x,
			cursorPosition: S,
			$event: t
		};
		if (s === e.arrowUp) d(), t.preventDefault();
		else if (s === e.arrowDown) l(), t.preventDefault();
		else if (m) W(w), t.preventDefault();
		else if (h) G(w), t.preventDefault();
		else if (s === e.arrowLeft) K(w, t);
		else if (s === e.arrowRight) q(w, t);
		else if (g) {
			if (x) {
				R(_ + 1), t.preventDefault();
				return;
			}
			C || t.preventDefault(), J(w, C);
		} else if (t.keyCode === e.backspace) {
			let e = !N.value && x && _ === S - 1 ? o.split(v.value)[0] : F(a ? {
				value: o,
				start: n,
				end: r
			} : {
				value: o,
				start: Math.max(n - 1, 0),
				end: r
			});
			if (H(e)) {
				t.preventDefault();
				return;
			}
			if (y.value?.selectionStart !== y.value?.selectionEnd) return;
			X(w);
		} else if (t.keyCode === e.del) {
			let e = !N.value && x && o[S] === v.value ? o.split(v.value)[0] : F(a ? {
				value: o,
				start: n,
				end: r
			} : {
				value: o,
				start: n,
				end: Math.min(r + 1, o.length)
			});
			if (H(e)) {
				t.preventDefault();
				return;
			}
			Z(w);
		} else {
			if (f && !u) {
				if (x) {
					let e = o.indexOf(v.value), n = o.split(v.value), r = n[0], i = n[1];
					if (S > e) {
						if (i.length === D.value) {
							if (C) {
								t.preventDefault();
								return;
							}
							t.preventDefault();
							let e = o.split("");
							e[S] = c;
							let n = e.join("");
							if (H(n)) return;
							L({
								value: n,
								triggerDetails: "keydown"
							}), A.value++, requestAnimationFrame(() => {
								R(S + 1), A.value--;
							}, j);
							return;
						}
					} else {
						let e = r.replaceAll(O.value, "");
						if (p && I(e) && !a || e.length >= b.value && !a) {
							t.preventDefault();
							return;
						}
					}
				} else {
					let e = o.replaceAll(O.value, "");
					if (p && I(e) && !a || e.length >= b.value && !a) {
						t.preventDefault();
						return;
					}
				}
				let e = S === 0 && o.length && o[0] === "0" ? `${c}${o.slice(1)}` : F({
					value: o,
					start: n,
					end: r,
					replacement: c
				});
				if (H(e)) {
					t.preventDefault();
					return;
				}
			}
			if (!f && !u && !i(M, t.keyCode) && t.preventDefault(), f && !u && t.keyCode) {
				if (S === 0 && o.length && o[0] === "0") {
					t.preventDefault();
					let e = `${c}${o.slice(1)}`;
					if (H(e)) return;
					L({
						value: e,
						triggerDetails: "keydown"
					}), R(1);
				} else {
					let e = o.length;
					A.value++, requestAnimationFrame(() => {
						let t = S + 1, n = y.value?.value?.length;
						n - 1 > e ? t++ : n === e && t--, R(t), A.value--;
					}, j);
				}
			}
		}
	}, $ = (e, t, n) => {
		let r = n - t === 0;
		return e.split(v.value)[0].replaceAll(O.value, "").length >= b.value && r;
	};
	return {
		handleInput: U,
		handleKeydown: Q,
		handlePaste: (e) => {
			e.preventDefault();
			let t = y.value?.value, n = y.value?.selectionStart, r = y.value?.selectionEnd;
			if ($(t, n, r)) return;
			let i = (e.clipboardData || window.clipboardData).getData("text").split(v.value), a = i[0].replace(/[^0-9]/g, ""), o = i[1]?.replace(/[^0-9]/g, "") || "", s, c = t.indexOf(v.value) !== -1, l = t.substring(n, r).indexOf(v.value) !== -1;
			s = c && !l ? o ? [a, o].join("") : a : o ? [a, o].join(v.value) : a;
			let u = (t.slice(0, n) + s + t.slice(r)).split(v.value), d = u[0], f = u[1], p = [d.replaceAll(O.value, "").substring(0, b.value).split("").reverse().join("").match(/.{1,3}/g).join(O.value).split("").reverse().join(""), f].join(v.value);
			H(p) || U(null, {
				value: p,
				triggerDetails: "paste"
			});
		},
		initFirstCheck: () => {
			w.value || requestAnimationFrame(() => {
				let e = C.value || C.value === 0, t;
				if (e) {
					if (t = m(C.value), v.value) {
						let e = t.toString().split(v.value), n = e[0], r = n[0] === "-" ? "-" : "", i = r ? n.slice(1) : n, a = e.length > 1 ? e[1] : "", s = a.length, c = o(D.value - s, () => "0").join("");
						t = `${r}${i}${v.value}${a}${c}`;
					}
				} else t = T.value && !E.value ? [
					"0",
					v.value,
					o(D.value, () => "0").join("")
				].join("") : p.value;
				let n = T.value && !E.value && !e;
				U(null, {
					value: t,
					updateOutside: !n,
					triggerDetails: "init"
				});
			});
		},
		inputRef: y,
		onBlurNumber: (e) => {
			let t = e.target.value;
			if (N.value || (t = t.split(v.value)[0]), a(t) || t === "") {
				if (T.value && !E.value) {
					if (S.value > 0) {
						let e = v.value ? `0${v.value}${o(D.value, () => "0").join("")}` : "0";
						L({
							value: e,
							trigger: "blur",
							triggerDetails: "blur"
						});
					} else V({
						trigger: "blur",
						triggerDetails: "blur"
					});
				} else {
					let e = p.value;
					L({
						value: e,
						trigger: "blur",
						triggerDetails: "blur"
					});
				}
				h(e);
			} else if (!a(S.value) && f.value < S.value) V({
				trigger: "blur",
				triggerDetails: "blur"
			});
			else if (!a(x.value) && f.value > x.value) B({ triggerDetails: "blur" });
			else {
				if (D.value) {
					let t = `${e.target.value}`, n = t.split(v.value)[1];
					t.indexOf(v.value) === -1 ? t += `${v.value}${o(D.value, () => "0").join("")}` : n.length < D.value && (t += `${o(D.value - n.length, () => "0").join("")}`), L({
						value: t,
						trigger: "blur",
						triggerDetails: "blur"
					});
				}
				h(e);
			}
		},
		onFocusNumber: (e) => {
			g(e), A.value++, requestAnimationFrame(() => {
				let t = y.value, n = e.target.selectionStart, r = e.target.value, i = t.selectionStart;
				if (i === t.selectionEnd && i === r.length) {
					let e = r.indexOf(v.value);
					e !== -1 && R(e);
				} else O.value && O.value === r[n - 1] && R(n - 1);
				A.value--;
			});
		}
	};
}
//#endregion
export { s as default };
