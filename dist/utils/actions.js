import { aLast as e } from "./utilsArray.js";
import { filter as t, forEach as n } from "lodash-es";
//#region src/utils/actions.js
function r({ actions: r }) {
	let i = t(r, (e) => !e.isHidden), a = [];
	n(i, (t) => {
		(t.type !== "divider" || a.length > 0 && e(a).type !== "divider") && a.push(t);
	});
	let o = e(a);
	return o && o.type === "divider" && a.pop(), a;
}
function i({ actions: t }) {
	let r = [];
	n(t, (t) => {
		(t.type !== "divider" || r.length > 0 && e(r).type !== "divider") && r.push(t);
	});
	let i = e(r);
	return i && i.type === "divider" && r.pop(), r;
}
function a({ class1: e, class2: t, defaultValue: n = void 0 }) {
	return e ? t ? `${e} ${t}` : e : t || n;
}
//#endregion
export { a as concatTwoStringsWithSpace, i as filterActionsDivider, r as filterActionsHiddenAndDivider };
