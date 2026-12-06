import { isReferenceHidden as e } from "../../../utils/isReferenceHidden.js";
import { onUnmounted as t, ref as n, toRef as r } from "vue";
import { autoUpdate as i, computePosition as a, flip as o, limitShift as s, shift as c } from "@floating-ui/vue";
//#region src/ui/ADatepicker/compositionAPI/PopoverAPI.js
function l(l, { calendarRef: u = n(void 0), focusByCloseRef: d = n(void 0), inputRef: f = n(void 0) }) {
	let p = r(l, "placement"), m = r(l, "disabled"), h = r(l, "isCloseByButtonInvisibleInViewport"), g = n(void 0), _ = n(void 0), v = () => {
		document.addEventListener("click", T);
	}, y = () => {
		document.removeEventListener("click", T);
	}, b = () => {
		!g.value && !m.value && f.value && u.value && (g.value = i(f.value, u.value, () => {
			u.value && f.value && a(f.value, u.value, {
				placement: p.value,
				middleware: [o(), c({ limiter: s() })]
			}).then(({ x: t, y: n }) => {
				if (u.value) {
					if (h.value && e(f.value, u.value)) {
						let e = u.value.contains(document.activeElement);
						C(), e && d.value?.focus?.({ preventScroll: !0 });
					} else Object.assign(u.value.style, {
						left: `${t}px`,
						top: `${n}px`
					});
				}
			});
		}), setTimeout(() => {
			v();
		}, 300));
	}, x = () => {
		d.value && d.value.focus && d.value.focus();
	}, S = () => {
		g.value &&= (g.value(), void 0);
	};
	function C(e) {
		y(), S(), _.value = !1, e && x();
	}
	let w = () => {
		_.value = !0;
	};
	function T(e) {
		u.value.contains(e.target) || C();
	}
	return t(() => {
		S(), y();
	}), {
		closePopover: C,
		destroyPopover: S,
		initCalendar: w,
		openPopoverWithFloatingUi: b,
		popupVisible: _,
		setCloseFocus: x
	};
}
//#endregion
export { l as default };
