import e from "../../../compositionAPI/AFloatingAPI.js";
import { closePopup as t, openPopup as n } from "../../../compositionAPI/APopupAPI.js";
import r from "../../../compositionAPI/AEventOutsideAPI.js";
import { computed as i, nextTick as a, onBeforeUnmount as o, ref as s, toRef as c } from "vue";
//#region src/ui/AColorPicker/compositionAPI/PopoverAPI.js
var l = "button:not([disabled]), input:not([disabled]), [tabindex='0']";
function u(u, { emit: d }, { htmlIdLocal: f = i(() => ""), setColorFromModel: p = () => {} }) {
	let m = c(u, "disabled"), h = s(!1), g = s(!1), _ = s(void 0), v = s(void 0), y = i(() => `${f.value}_popup`), b = i(() => [v.value, _.value]), x = () => {
		_.value?.scrollIntoView?.({ block: "nearest" }), D()[0]?.focus({ preventScroll: !0 });
	}, { isFloatingStarted: S, startFloating: C, stopFloating: w } = e(u, {}, {
		floatingRef: _,
		getReference: () => v.value,
		onPositioned: () => {
			g.value || (g.value = !0, a(x));
		},
		onReferenceHidden: ({ isFocusInside: e }) => {
			A(), e && v.value?.focus({ preventScroll: !0 });
		}
	}), T = () => {
		S() || C();
	}, E = () => {
		v.value?.focus();
	}, D = () => _.value ? [..._.value.querySelectorAll(l)] : [], { destroyEventClickOutside: O, setEventClickOutside: k } = r({
		$elements: b,
		clickOutsideCallback: () => A()
	});
	function A({ isFocusToggle: e = !1 } = {}) {
		h.value && (h.value = !1, g.value = !1, w(), O(), t({ id: y.value }), d("close"), e && E());
	}
	let j = () => {
		m.value || h.value || (p(), h.value = !0, n({ id: y.value }), d("open"), a(() => {
			T(), setTimeout(k, 100);
		}));
	};
	return o(() => {
		w(), h.value && t({ id: y.value });
	}), {
		closePopover: A,
		isOpen: h,
		isPositioned: g,
		onPopupKeydown: (e) => {
			if (e.key === "Escape") {
				e.preventDefault(), e.stopPropagation(), A({ isFocusToggle: !0 });
				return;
			}
			if (e.key !== "Tab") return;
			let t = D();
			if (!t.length) return;
			let n = t[0], r = t[t.length - 1];
			e.shiftKey && document.activeElement === n ? (e.preventDefault(), r.focus()) : !e.shiftKey && document.activeElement === r && (e.preventDefault(), n.focus());
		},
		onToggleKeydown: (e) => {
			!h.value && (e.key === "ArrowDown" || e.key === "ArrowUp") && (e.preventDefault(), j());
		},
		popupId: y,
		popupRef: _,
		toggleRef: v,
		togglePopover: () => {
			h.value ? A({ isFocusToggle: !0 }) : j();
		}
	};
}
//#endregion
export { u as default };
