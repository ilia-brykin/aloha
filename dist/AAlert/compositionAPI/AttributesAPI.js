import { computed as e, toRef as t } from "vue";
import { isNil as n } from "lodash-es";
//#region src/AAlert/compositionAPI/AttributesAPI.js
var r = {
	alert: {
		role: "alert",
		ariaAtomic: "true"
	},
	"alert-changes": {
		role: "alert",
		ariaAtomic: "false"
	},
	status: {
		role: "status",
		ariaAtomic: "true"
	},
	"status-changes": {
		role: "status",
		ariaAtomic: "false"
	},
	none: {
		role: void 0,
		ariaAtomic: void 0
	}
};
function i(i) {
	let a = t(i, "announce"), o = t(i, "ariaAtomic"), s = t(i, "role"), c = e(() => r[a.value] || r.alert);
	return {
		ariaAtomicLocal: e(() => !n(o.value) && o.value !== "" ? String(o.value) : c.value.ariaAtomic),
		roleLocal: e(() => s.value ? s.value : c.value.role)
	};
}
//#endregion
export { r as ANNOUNCE_ATTRIBUTES, i as default };
