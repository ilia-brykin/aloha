import e from "../../../compositionAPI/AFloatingAPI.js";
import t from "../../../compositionAPI/AEventOutsideAPI.js";
import { computed as n, onBeforeUnmount as r, ref as i, toRef as a } from "vue";
//#region src/ui/ASelect/compositionAPI/ToggleAPI.js
var o = ".a_select__element_clickable:not([disabled]):not([data-hide])";
function s(s, { emit: c }, { closePopup: l = () => {}, htmlIdLocal: u = n(() => ""), moveFocusVirtual: d = () => !1, onShowVirtual: f = () => {}, openPopup: p = () => {} }) {
	let m = a(s, "disabled"), h = a(s, "menuWidthType"), g = i(void 0), _ = i(void 0), v = () => _.value || g.value, y = i(!1), b = i(void 0), x = i(void 0), S = i(void 0), C = n(() => [
		_.value,
		g.value,
		b.value
	]), w = n(() => {
		if (h.value === "as_button") return v().clientWidth;
	}), { setEventClickOutside: T, destroyEventClickOutside: E } = t({
		$elements: C,
		clickOutsideCallback: K
	}), D = () => Array.from(x.value?.querySelectorAll(o) || []), O = ({ key: e }) => {
		let t = D();
		if (t.length === 0) return !1;
		if (d({
			key: e,
			elements: t
		})) return !0;
		let n = t.indexOf(document.activeElement), r = t.length, i;
		if (e === "ArrowDown") i = n === -1 ? t[0] : t[(n + 1) % r];
		else if (e === "ArrowUp") i = n === -1 ? t[r - 1] : t[(n - 1 + r) % r];
		else if (e === "Home") i = t[0];
		else if (e === "End") i = t[r - 1];
		else {
			let n = e.toLowerCase(), r = t.filter((e) => e.getAttribute("role") === "option"), a = r.indexOf(document.activeElement);
			for (let e = 1; e <= r.length; e++) {
				let t = r[(Math.max(a, -1) + e + r.length) % r.length];
				if (t.textContent.trim().toLowerCase().startsWith(n)) {
					i = t;
					break;
				}
			}
		}
		return i ? (i.focus(), !0) : !1;
	}, k = () => {
		g.value?.focus();
	}, A = () => {
		let e = document.activeElement;
		return !!e && (!!v()?.contains(e) || !!b.value?.contains(e));
	}, j = (e) => e.key.length === 1 && e.key !== " " && !e.ctrlKey && !e.metaKey && !e.altKey, M = (e) => {
		if (e.key === "Escape") {
			K(), k(), e.preventDefault(), e.stopPropagation();
			return;
		}
		if (!A()) return;
		let t = ["INPUT", "TEXTAREA"].indexOf(document.activeElement?.tagName) !== -1;
		["ArrowDown", "ArrowUp"].indexOf(e.key) !== -1 || !t && ([
			"Home",
			"End",
			"PageUp",
			"PageDown"
		].indexOf(e.key) !== -1 || j(e)) ? O({ key: e.key }) && e.preventDefault() : e.key === "Tab" && (K(), k());
	}, { isFloatingStarted: N, startFloating: P, stopFloating: F } = e(s, {}, {
		floatingRef: x,
		getReference: v,
		onPositioned: () => {
			v()?.clientWidth ? w.value && Object.assign(x.value.style, {
				maxWidth: `${w.value}px`,
				minWidth: `${w.value}px`
			}) : K();
		},
		onReferenceHidden: ({ isFocusInside: e }) => {
			K(), e && g.value?.focus({ preventScroll: !0 });
		}
	}), I = () => {
		F();
	}, L = () => {
		p({ id: u.value }), c("open");
	}, R = () => {
		let e = x.value.querySelector(o);
		e && e.focus();
	}, z = () => {
		S.value || (S.value = !0, document.addEventListener("keydown", M));
	}, B = () => {
		L(), setTimeout(() => {
			f(), R(), z();
		});
	}, V = () => {
		!N() && g.value && x.value && (P(), B());
	}, H = () => {
		m.value || (y.value = !0, V(), setTimeout(() => {
			T();
		}, 100));
	}, U = () => {
		y.value ? (K(), k()) : H();
	}, W = (e) => {
		e.key === "Enter" || e.key === " " ? (U(), e.preventDefault()) : !y.value && (e.key === "ArrowUp" || e.key === "ArrowDown") && (H(), e.preventDefault(), e.stopPropagation());
	}, G = () => {
		S.value && (S.value = !1, document.removeEventListener("keydown", M));
	};
	function K() {
		y.value = !1, I(), E(), G(), l({ id: u.value });
	}
	return r(() => G()), {
		buttonRef: g,
		handleKeydown: W,
		isOpen: y,
		menuParentRef: b,
		menuRef: x,
		togglePopover: U,
		toggleRef: _
	};
}
//#endregion
export { s as default };
