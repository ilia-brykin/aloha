import e from "./PreviewRightRewAPI.js";
import { computed as t, onBeforeUnmount as n, ref as r } from "vue";
import { debounce as i, get as a } from "lodash-es";
//#region src/ATable/compositionAPI/PreviewRightResizeAPI.js
function o(o, { emit: s }, { aTableRef: c = r({}), previewBoxWidthRemLocal: l = t(() => 0), tableGrandparentRef: u = r({}) }) {
	let { previewRef: d, removePreviewRef: f } = e(), p, m = 0, h = 0, g = 0, _ = () => {
		c.value?.getBoundingClientRect && (h = c.value.getBoundingClientRect().left);
	}, v = ({ clientWidth: e }) => {
		m = e, p = e / 100 * 50, _();
	}, y = ({ clientWidthLocal: e, clientXTableParent: t, previewBoxWidth: n }) => {
		if (!c.value) return;
		let r = e - t - n;
		c.value.style.width = `${r}px`;
	}, b = ({ clientX: e = 0, previewRef: t, previewBoxWidth: n = 0 }) => {
		let r = n || m - e;
		r < 200 ? r = 200 : r > p && (r = p), y({
			clientWidthLocal: m,
			clientXTableParent: h,
			previewBoxWidth: r
		}), t && (t.style.width = `${r}px`);
	}, x = ({ previewRef: e }) => {
		a(e, "style.removeProperty") && e.style.removeProperty("width"), a(c, "value.style.removeProperty") && c.value.style.removeProperty("width");
	}, S = ({ previewRef: e }) => {
		m = document.documentElement.clientWidth, g = a(u, "value.offsetWidth", 0), _(), b({
			previewRef: e,
			previewBoxWidth: l.value
		});
	}, C = ({ previewRef: e, isOpen: t }) => {
		t ? S({ previewRef: e }) : x({ previewRef: e });
	}, w = ({ previewRightWidth: e }) => {
		s("mouseupResizePreviewRight", { previewRightWidth: e });
	}, T = () => {
		S({ previewRef: d.value });
	}, E = new ResizeObserver(i((e) => {
		let t = e[0].contentRect;
		g !== t.width && (g = t.width, T());
	}, 300)), D = () => {
		E.observe(u.value);
	}, O = () => {
		E.unobserve(u.value);
	};
	return n(() => {
		f(), O();
	}), {
		addEventListenerWindowResize: D,
		mousedownResizePreviewRight: v,
		mousemoveResizePreviewRight: b,
		mouseupResizePreviewRight: w,
		removeEventListenerWindowResize: O,
		togglePreviewResize: C
	};
}
//#endregion
export { o as default };
