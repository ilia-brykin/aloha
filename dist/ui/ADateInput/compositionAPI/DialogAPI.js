import { computed as e, onBeforeUnmount as t, ref as n, watch as r } from "vue";
//#region src/ui/ADateInput/compositionAPI/DialogAPI.js
function i({ emit: i }, { commit: a = () => {}, formatDate: o = () => "", htmlIdLocal: s = e(() => ""), texts: c = n({}) }) {
	let l = n(null), u = {}, d = {}, f = ({ focusButton: e = !0, preventScroll: t = !1 } = {}) => {
		let n = l.value;
		n !== null && (l.value = null, i("close", { index: n }), e && u[n]?.focus({ preventScroll: t }));
	}, p = (e) => {
		l.value !== e && (f({ focusButton: !1 }), l.value = e, i("open", { index: e }));
	}, m = (e) => {
		l.value === e ? f() : p(e);
	}, h = (e, t) => {
		c.value[`date${e}`] = o(t), f(), a();
	}, g = (e) => {
		let t = !!e.target.closest?.(`.a_date_input__dialog[data-owner="${s.value}"]`);
		l.value !== null && !t && !d[l.value]?.contains(e.target) && f({ focusButton: !1 });
	};
	return r(l, (e, t) => {
		e !== null && t === null ? document.addEventListener("pointerdown", g) : e === null && document.removeEventListener("pointerdown", g);
	}), t(() => {
		document.removeEventListener("pointerdown", g);
	}), {
		buttonRefs: u,
		closeDialog: f,
		fieldRefs: d,
		openDialog: p,
		openIndex: l,
		selectDate: h,
		toggleDialog: m
	};
}
//#endregion
export { i as default };
