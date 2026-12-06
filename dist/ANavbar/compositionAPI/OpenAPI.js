import { onBeforeUnmount as e, ref as t, toRef as n, watch as r } from "vue";
//#region src/ANavbar/compositionAPI/OpenAPI.js
function i(i, { getContainers: a = () => [] }) {
	let o = n(i, "closeDelay"), s = n(i, "openDelay"), c = t(""), l, u = (e) => c.value === e || c.value.startsWith(`${e}.`), d = (e) => e.split(".").slice(0, -1).join("."), f = (e) => {
		clearTimeout(l), c.value = e;
	}, p = (e) => {
		clearTimeout(l), u(e) && (c.value = d(e));
	}, m = () => {
		clearTimeout(l), c.value = "";
	}, h = (e) => {
		u(e) ? p(e) : f(e);
	}, g = (e) => {
		clearTimeout(l), l = setTimeout(() => f(e), s.value);
	}, _ = (e) => {
		clearTimeout(l), l = setTimeout(() => p(e), o.value);
	}, v = (e) => !!e && a().some((t) => t?.contains(e)), y = (e) => {
		v(e.target) || m();
	};
	return r(c, (e, t) => {
		e && !t ? document.addEventListener("pointerdown", y) : e || document.removeEventListener("pointerdown", y);
	}), e(() => {
		clearTimeout(l), document.removeEventListener("pointerdown", y);
	}), {
		close: p,
		closeAll: m,
		closeLater: _,
		getParentPath: d,
		isOpen: u,
		onFocusout: (e) => {
			e.relatedTarget && !v(e.relatedTarget) && m();
		},
		open: f,
		openLater: g,
		openPath: c,
		toggle: h
	};
}
//#endregion
export { i as default };
