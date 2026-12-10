import { forEach as e } from "lodash-es";
// src/ui/ARouterLinkConfig/utils/routes.js
function t({ routes: t = [], excludedPathRoutes: n = [] } = {}) {
	let r = [], i = {};
	return n.length && e(n, (e) => {
		i[e] = !0;
	}), e(t, (e) => {
		let t = e.path;
		e.name && !i[t] && r.push({
			path: e.path,
			name: e.name,
			meta: e.meta
		});
	}), r;
}
export { t as getRoutesFromRouter };
