import { computed as e, toRef as t } from "vue";
import { forEach as n, get as r } from "lodash-es";
//#region src/ui/ARouterLinkConfig/compositionAPI/RouteAPI.js
function i(i) {
	let a = t(i, "filterRoutes"), o = t(i, "keyIdRoute"), s = t(i, "routes"), c = t(i, "type"), l = e(() => a.value ? a.value({ routes: s.value }) : s.value), u = e(() => {
		if (c.value === "selectRoute") return "select";
		if (c.value === "multiselectRoute") return "multiselect";
	});
	return {
		routePathKeyByKeyId: e(() => {
			let e = {};
			return n(l.value, (t) => {
				let n = r(t, o.value);
				e[n] = t.path;
			}), e;
		}),
		routesLocal: l,
		routeType: u
	};
}
//#endregion
export { i as default };
