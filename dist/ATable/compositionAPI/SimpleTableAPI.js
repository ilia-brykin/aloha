import e from "../../compositionAPI/AMobileAPI.js";
import { computed as t, ref as n, toRef as r } from "vue";
//#region src/ATable/compositionAPI/SimpleTableAPI.js
function i(i) {
	let a = r(i, "hasMobile"), o = r(i, "isActionColumnVisible"), s = r(i, "isActionIconVisible"), c = r(i, "isColumnsDnd"), l = r(i, "isSimpleTable"), u = r(i, "modelIsTableWithoutScrollStart"), d = r(i, "rowActions"), f = n(void 0), p = () => {
		f.value = u.value;
	}, { isMobileWidth: m } = e();
	return {
		initModelIsTableWithoutScroll: p,
		isActionColumnVisibleLocal: t(() => l.value ? d.value && !!d.value.length && o.value : o.value),
		isActionIconVisibleLocal: t(() => !(!s.value || l.value)),
		isColumnsDndLocal: t(() => !(!c.value || l.value)),
		isMobile: t(() => a.value ? !!m.value : !1),
		modelIsTableWithoutScroll: f,
		modelIsTableWithoutScrollComputed: t(() => !l.value && f.value)
	};
}
//#endregion
export { i as default };
