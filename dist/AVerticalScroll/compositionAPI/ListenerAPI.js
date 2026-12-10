import { ref as e } from "vue";
// src/AVerticalScroll/compositionAPI/ListenerAPI.js
function t({ onScroll: t = () => {}, scrollContentRef: n = e(void 0) }) {
	return {
		addScrollListener: () => {
			n.value.addEventListener("scroll", t);
		},
		destroyScrollListener: () => {
			n.value.removeEventListener("scroll", t);
		}
	};
}
export { t as default };
