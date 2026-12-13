import e from "../../compositionAPI/AMobileAPI.js";
import { aLast as t } from "../../utils/utilsArray.js";
import { concatTwoStringsWithSpace as n, filterActionsHiddenAndDivider as r } from "../../utils/actions.js";
import { computed as i, toRef as a } from "vue";
import { cloneDeep as o, forEach as s } from "lodash-es";
//#region src/AGroupButtonDropdown/compositionAPI/ActionsAPI.js
function c(c) {
	let l = a(c, "actions"), u = a(c, "indexFirstDropdownAction"), d = a(c, "indexFirstDropdownActionMobile"), f = a(c, "minDropdownActions"), { isMobileWidth: p } = e(), m = i(() => r({ actions: l.value })), h = i(() => {
		let e = o(m.value);
		return s(e, (e) => {
			e.classButton = n({
				class1: e.classButton,
				class2: e.class
			}), e.class = n({
				class1: e.classDropdown,
				class2: e.class
			}), delete e.classDropdown, e.classExtra && (e.class = n({
				class1: e.classExtra,
				class2: e.class
			}));
		}), e;
	}), g = i(() => p.value ? d.value : u.value), _ = ({ actions: e = [], minCountActions: t = 0 }) => {
		let n = 0;
		return s(e, (e) => {
			if (n >= t) return !1;
			e.type !== "divider" && n++;
		}), n >= t;
	}, v = i(() => {
		let e = o(h.value), n = {
			buttons: [],
			dropdown: []
		}, r = 0, i = !0;
		return s(e, (a, o) => {
			if (r === g.value) {
				let t = e.slice(o, e.length);
				if (_({
					actions: t,
					minCountActions: f.value
				})) return n.dropdown = e.splice(o, e.length), g.value === 0 && n.buttons.push({
					type: "group",
					children: []
				}), !1;
			}
			a.type === "divider" ? i = !0 : (a.actionNotDividerIndex = r, r++, i ? n.buttons.push({
				type: "group",
				children: [a]
			}) : t(n.buttons).children.push(a), i = !1);
		}), n;
	}), y = i(() => v.value.dropdown.length > 0);
	return {
		actionsAllWithClassesFiltered: h,
		actionsGrouped: v,
		hasActionsAllFiltered: i(() => h.value.length > 0),
		hasDropdownActions: y
	};
}
//#endregion
export { c as default };
