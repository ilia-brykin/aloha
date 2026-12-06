import { typesLabelProps as e } from "../../const/AUiTypes.js";
import { computed as t, toRef as n } from "vue";
import { isUndefined as r } from "lodash-es";
//#region src/ui/ALabel/compositionAPI/PropsTypeAPI.js
function i(i) {
	let a = n(i, "hideFor"), o = n(i, "hideId"), s = n(i, "prevent"), c = n(i, "stop"), l = n(i, "type"), u = t(() => e.value[l.value] || {}), d = ({ prop: e, propForType: t }) => r(e) ? t : e, f = t(() => d({
		prop: c.value,
		propForType: u.value.stop
	})), p = t(() => d({
		prop: s.value,
		propForType: u.value.prevent
	})), m = t(() => d({
		prop: o.value,
		propForType: u.value.hideId
	}));
	return {
		hideForLocal: t(() => d({
			prop: a.value,
			propForType: u.value.hideFor
		})),
		hideIdLocal: m,
		preventLocal: p,
		stopLocal: f
	};
}
//#endregion
export { i as default };
