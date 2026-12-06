import { computed as e, toRef as t } from "vue";
//#region src/ui/ALabel/compositionAPI/IdAPI.js
function n(n, { hideForLocal: r = e(() => !1), hideIdLocal: i = e(() => !1) }) {
	let a = t(n, "id"), o = t(n, "idSuffix"), s = t(n, "readonly"), c = e(() => {
		if (!i.value) return `${a.value}${o.value}`;
	});
	return {
		forLabelLocal: e(() => {
			if (!(r.value || s.value)) return a.value;
		}),
		idLabelLocal: c
	};
}
//#endregion
export { n as default };
