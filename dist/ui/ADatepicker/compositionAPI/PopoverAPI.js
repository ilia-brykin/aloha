import e from "../../../compositionAPI/AFloatingAPI.js";
import { onUnmounted as t, ref as n, toRef as r } from "vue";
//#region src/ui/ADatepicker/compositionAPI/PopoverAPI.js
function i(i, { calendarRef: a = n(void 0), focusByCloseRef: o = n(void 0), inputRef: s = n(void 0) }) {
	let c = r(i, "disabled"), l = n(void 0), { isFloatingStarted: u, startFloating: d, stopFloating: f } = e(i, {}, {
		floatingRef: a,
		getReference: () => s.value,
		onReferenceHidden: ({ isFocusInside: e }) => {
			v(), e && o.value?.focus?.({ preventScroll: !0 });
		}
	}), p = () => {
		document.addEventListener("click", b);
	}, m = () => {
		document.removeEventListener("click", b);
	}, h = () => {
		!u() && !c.value && s.value && a.value && (d(), setTimeout(() => {
			u() && p();
		}, 300));
	}, g = () => {
		o.value && o.value.focus && o.value.focus();
	}, _ = () => {
		f();
	};
	function v(e) {
		m(), _(), l.value = !1, e && g();
	}
	let y = () => {
		l.value = !0;
	};
	function b(e) {
		a.value.contains(e.target) || v();
	}
	return t(() => {
		_(), m();
	}), {
		closePopover: v,
		destroyPopover: _,
		initCalendar: y,
		openPopoverWithFloatingUi: h,
		popupVisible: l,
		setCloseFocus: g
	};
}
//#endregion
export { i as default };
