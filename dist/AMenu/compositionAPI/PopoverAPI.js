import { getElementId as e } from "../utils/utils.js";
import { computed as t, ref as n, toRef as r } from "vue";
import { clone as i, forEach as a } from "lodash-es";
import { autoUpdate as o, computePosition as s, flip as c, limitShift as l, shift as u } from "@floating-ui/vue";
//#region src/AMenu/compositionAPI/PopoverAPI.js
function d(d, { menuRef: f = n(void 0), isMenuOpen: p = t(() => !1), panelParentsOpen: m = n([]) }) {
	let h = r(d, "menuId"), g = n({}), _ = n(!1), v = ({ id: t }) => {
		let n = e({
			menuId: h.value,
			id: t,
			suffix: "link"
		});
		return document.getElementById(n);
	}, y = ({ id: t }) => {
		let n = e({
			menuId: h.value,
			id: t,
			suffix: "panel"
		});
		return document.getElementById(n);
	}, b = (e) => {
		f.value.contains(e.target) || (m.value = []);
	}, x = () => {
		_.value || (_.value = !0, document.addEventListener("click", b));
	}, S = () => {
		_.value = !1, document.removeEventListener("click", b);
	}, C = (e) => {
		if (g.value[e]) {
			g.value[e](), delete g.value[e];
			let t = y({ id: e });
			t?.style.removeProperty("left"), t?.style.removeProperty("top");
		}
	};
	return {
		destroyPopover: () => {
			a(g.value, (e, t) => {
				C(t);
			}), S();
		},
		startPopper: () => {
			if (p.value) return;
			x();
			let e = i(g.value);
			a(m.value, (t) => {
				if (g.value[t]) {
					delete e[t];
					return;
				}
				let n = v({ id: t }), r = y({ id: t });
				n && r && (g.value[t] = o(n, r, () => {
					n && r && s(n, r, {
						placement: "right",
						middleware: [c(), u({ limiter: l() })]
					}).then(({ x: e, y: t }) => {
						Object.assign(r.style, {
							left: `${e}px`,
							top: `${t}px`
						});
					});
				}));
			}), a(e, (e, t) => {
				C(t);
			});
		}
	};
}
//#endregion
export { d as default };
