import { ref as e, toRef as t } from "vue";
// src/AAlert/compositionAPI/CloseAPI.js
function n(n, { emit: r }) {
	let i = t(n, "closable"), a = t(n, "removeAlertOnClose"), o = e(!1);
	return {
		close: () => {
			i.value && (a.value && (o.value = !0), r("close"));
		},
		isHidden: o
	};
}
export { n as default };
