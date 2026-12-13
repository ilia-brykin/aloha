import { computed as e, onBeforeUnmount as t, ref as n, watch as r } from "vue";
//#region src/ui/ADateInput/compositionAPI/TimeListAPI.js
function i({ commit: i = () => {}, htmlIdLocal: a = e(() => ""), texts: o = n({}) }) {
	let s = n(null), c = {}, l = ({ focusButton: e = !0, preventScroll: t = !1 } = {}) => {
		let n = s.value;
		s.value = null, e && n && c[n]?.focus({ preventScroll: t });
	}, u = (e) => {
		s.value = s.value === e.key ? null : e.key;
	}, d = (e, t) => {
		o.value[e.key] = t.text, l(), i();
	}, f = (e) => {
		let t = s.value;
		!t || c[t]?.contains(e.target) || e.target.closest?.(`.a_date_input__time_list[data-owner="${a.value}"]`) || l({ focusButton: !1 });
	};
	return r(s, (e, t) => {
		e && !t ? document.addEventListener("pointerdown", f) : e || document.removeEventListener("pointerdown", f);
	}), t(() => {
		document.removeEventListener("pointerdown", f);
	}), {
		closeTimeList: l,
		openTimeKey: s,
		selectTime: d,
		timeButtonRefs: c,
		toggleTimeList: u
	};
}
//#endregion
export { i as default };
