import { ref as e, toRef as t, watch as n } from "vue";
//#region src/AInfiniteScroll/compositionAPI/ObserverAPI.js
function r(r) {
	let i = t(r, "callback"), a = t(r, "disabled"), o = t(r, "rootMargin"), s = t(r, "threshold"), c = {}, l = e(void 0), u, d = () => {
		c = {
			rootMargin: o.value,
			threshold: s.value
		};
	}, f = () => {
		u = new IntersectionObserver((e) => {
			let [t] = e;
			t.isIntersecting && i.value();
		}, c);
	}, p = () => {
		!a.value && u && l.value && u.observe(l.value);
	}, m = () => {
		u && u.disconnect();
	};
	return n(a, (e) => {
		e ? m() : p();
	}), {
		disconnectObserver: m,
		sentinelRef: l,
		setIntersectionObserver: f,
		setObserverOptions: d,
		startObserver: p
	};
}
//#endregion
export { r as default };
