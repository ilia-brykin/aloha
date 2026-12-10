import { ref as e } from "vue";
// src/ui/AValidatedJson/compositionAPI/AValidatedJsonErrorLabelsAPI.js
var t = e({});
function n({ parentId: e, id: n, label: r }) {
	t.value[e] = t.value[e] || {}, t.value[e][n] = r;
}
function r() {
	return {
		aValidatedJsonErrorLabels: t,
		setErrorLabel: n
	};
}
export { t as aValidatedJsonErrorLabels, r as default, n as setErrorLabel };
