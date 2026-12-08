import { startFloatingPosition as e } from "../../compositionAPI/AFloatingAPI.js";
import { getElementId as t } from "../utils/utils.js";
import { computed as n, ref as r, toRef as i } from "vue";
import { clone as a, forEach as o } from "lodash-es";
//#region src/AMenu/compositionAPI/PopoverAPI.js
function s(s, { menuRef: c = r(void 0), isMenuOpen: l = n(() => !1), panelParentsOpen: u = r([]) }) {
	let d = i(s, "menuId"), f = r({}), p = r(!1), m = ({ id: e }) => {
		let n = t({
			menuId: d.value,
			id: e,
			suffix: "link"
		});
		return document.getElementById(n);
	}, h = ({ id: e }) => {
		let n = t({
			menuId: d.value,
			id: e,
			suffix: "panel"
		});
		return document.getElementById(n);
	}, g = (e) => {
		c.value.contains(e.target) || (u.value = []);
	}, _ = () => {
		p.value || (p.value = !0, document.addEventListener("click", g));
	}, v = () => {
		p.value = !1, document.removeEventListener("click", g);
	}, y = (e) => {
		if (f.value[e]) {
			f.value[e](), delete f.value[e];
			let t = h({ id: e });
			t?.style.removeProperty("left"), t?.style.removeProperty("top");
		}
	};
	return {
		destroyPopover: () => {
			o(f.value, (e, t) => {
				y(t);
			}), v();
		},
		startPopper: () => {
			if (l.value) return;
			_();
			let t = a(f.value);
			o(u.value, (n) => {
				if (f.value[n]) {
					delete t[n];
					return;
				}
				let r = m({ id: n }), i = h({ id: n });
				r && i && (f.value[n] = e({
					getFloating: () => i,
					getOptions: () => ({
						floatingFlip: { use: !0 },
						floatingShift: {
							use: !0,
							limiter: !0
						},
						placement: "right"
					}),
					getReference: () => r
				}));
			}), o(t, (e, t) => {
				y(t);
			});
		}
	};
}
//#endregion
export { s as default };
