import { ref as e } from "vue";
import { debounce as t } from "lodash-es";
//#region src/AVerticalScroll/compositionAPI/ObserverAPI.js
function n({ checkScroll: n = () => {}, containerRef: r = e(void 0), scrollContentChildRef: i = e(void 0) }) {
	let a = e(void 0), o = e(!1), s = e(void 0), c = e(!1), l = e(0), u = e(0), d = (e) => {
		let t = e[0].contentRect.height;
		(l.value === 0 || l.value !== t) && (l.value = t, n());
	}, f = (e) => {
		let t = e[0].contentRect.height;
		(u.value === 0 || u.value !== t) && (u.value = t, n());
	}, p = () => {
		a.value = new ResizeObserver(t((e) => d(e), 300));
	}, m = () => {
		s.value = new ResizeObserver(t((e) => f(e), 300));
	}, h = () => {
		o.value ||= (a.value.observe(r.value), !0);
	}, g = () => {
		o.value &&= (a.value.unobserve(r.value), !1);
	}, _ = () => {
		a.value.disconnect();
	}, v = () => {
		c.value ||= (s.value.observe(i.value), !0);
	}, y = () => {
		c.value &&= (s.value.unobserve(i.value), !1);
	}, b = () => {
		s.value.disconnect();
	};
	return {
		connectObservers: () => {
			h(), v();
		},
		destroyObservers: () => {
			_(), b();
		},
		disconnectObservers: () => {
			g(), y();
		},
		initObservers: () => {
			p(), m();
		}
	};
}
//#endregion
export { n as default };
