import { AKeyId as e, AKeyParent as t } from "../../const/AKeys.js";
import { computed as n, getCurrentInstance as r, ref as i, toRef as a } from "vue";
import { forEach as o, isFunction as s } from "lodash-es";
//#region src/AMenu/compositionAPI/CheckRoutesAPI.js
function c(c, { dataKeyById: l = n(() => ({})), dataProParent: u = n(() => ({
	main: [],
	children: {}
})), isMenuLinkClicked: d = i(!1), isMenuOpen: f = n(() => !1), panelParentsOpen: p = i([]) }) {
	let m = a(c, "compareUrlCallback"), h = r().appContext.config.globalProperties.$router, g = i([]), _ = n(() => h.currentRoute), v = ({ route: e = {}, ids: n = [] }) => {
		let r = e[t];
		return r && (n.unshift(r), v({
			route: l.value[r],
			ids: n
		})), n;
	}, y = ({ routerFullPath: e, route: t }) => {
		let { fullPath: n } = h.resolve(t.to);
		return s(m.value) ? m.value({
			fullPath: n,
			routerFullPath: e,
			item: t,
			currentRoute: h.currentRoute.value
		}) : n === e;
	}, b = ({ routes: t = [], routerFullPath: n = "/" }) => {
		let r = !1;
		return o(t, (t) => {
			if (t.to && y({
				routerFullPath: n,
				route: t
			})) {
				let n = v({
					route: t,
					ids: []
				});
				return !d.value && f.value && (p.value = n), g.value = [...n, t[e]], r = !0, !1;
			}
		}), r;
	};
	return {
		activeRoutesIds: g,
		checkAllRoutes: () => {
			let e = h.currentRoute.value.fullPath, t = !1;
			t = b({
				routes: u.value.main,
				routerFullPath: e
			}), !t && (o(u.value.children, (n) => {
				if (t = b({
					routes: n,
					routerFullPath: e
				}), t) return !1;
			}), d.value &&= !1);
		},
		currentRoute: _
	};
}
//#endregion
export { c as default };
