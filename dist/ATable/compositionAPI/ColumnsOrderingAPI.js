import { computed as e, toRef as t, watch as n } from "vue";
import { cloneDeep as r, forEach as i } from "lodash-es";
//#region src/ATable/compositionAPI/ColumnsOrderingAPI.js
function a(a, { emit: o }, { checkVisibleColumns: s = () => {}, columnIdsGroupByLocked: c = e(() => ({
	true: [],
	false: [],
	trueObject: {},
	falseObject: {},
	trueColumns: [],
	falseColumns: []
})), columnsFilteredForRenderIndexesMapping: l = e(() => ({})) }) {
	let u = t(a, "columns"), d = t(a, "modelColumnsOrdering"), f = ({ columnIndexDraggable: e, columnIndexOver: t, reset: n, inHeader: i }) => {
		if (e === t && !n) return;
		i && (e = l.value[e], t = l.value[t]);
		let a = [...c.value.true, ...c.value.false], u;
		if (n) u = a;
		else {
			u = d.value?.length ? r(d.value) : a;
			let n = u[e];
			u.splice(e, 1), u.splice(t, 0, n);
		}
		o("changeColumnsOrdering", {
			columnIndexDraggable: e,
			columnIndexOver: t,
			modelColumnsOrdering: u
		}), setTimeout(() => {
			s();
		});
	}, p = () => {
		let e = [], t = !1;
		if (!d.value.length) e = [...c.value.true, ...c.value.false];
		else {
			e = [...c.value.true];
			let n = r(c.value.falseObject);
			i(d.value, (t) => {
				n[t] && (e.push(t), delete n[t]);
			}), i(n, (t, n) => {
				e.push(n);
			}), JSON.stringify(d.value) !== JSON.stringify(e) && (t = !0);
		}
		return {
			shouldFixColumns: t,
			modelColumnsOrderingLocal: e
		};
	}, m = () => {
		let { shouldFixColumns: e, modelColumnsOrderingLocal: t } = p();
		e && o("changeColumnsOrdering", {
			modelColumnsOrdering: t,
			shouldFixColumns: e
		});
	};
	return n(u, () => {
		m();
	}, { deep: !0 }), {
		changeColumnsOrdering: f,
		checkColumnsOrdering: p
	};
}
//#endregion
export { a as default };
