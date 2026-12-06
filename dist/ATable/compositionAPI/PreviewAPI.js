import { setFocusToElement as e } from "../../utils/utilsDOM.js";
import t from "../../compositionAPI/ADropdownGlobalAPI.js";
import { getPreviewRightId as n, getRowIdOrIndex as r } from "../utils/utils.js";
import i from "./PreviewRightResizeAPI.js";
import { computed as a, ref as o, toRef as s } from "vue";
import { isNil as c, isUndefined as l } from "lodash-es";
//#region src/ATable/compositionAPI/PreviewAPI.js
function u(u, d, { aTableRef: f = o({}), isMobile: p = o(void 0), previewBoxWidthRemLocal: m = a(() => 0), rowsLocalAll: h = a(() => []), tableGrandparentRef: g = o({}) }) {
	let { isDropdownGlobalOpen: _ } = t(), { addEventListenerWindowResize: v, mousedownResizePreviewRight: y, mousemoveResizePreviewRight: b, mouseupResizePreviewRight: x, removeEventListenerWindowResize: S, togglePreviewResize: C } = i(u, d, {
		aTableRef: f,
		previewBoxWidthRemLocal: m,
		tableGrandparentRef: g
	}), w = s(u, "keyId"), T = s(u, "preview"), E = s(u, "id"), D = d.emit, O = o({}), k = o(void 0), A = o(void 0), j = a(() => !!T.value), M = ({ rowIndex: t }) => {
		window.isScrollDisabled || setTimeout(() => {
			let n = `#${E.value}_${t}`;
			e({ selector: n });
		});
	}, N = () => {
		window.isScrollDisabled || setTimeout(() => {
			let t = `#${n({ tableId: E.value })}`;
			e({ selector: t });
		});
	}, P = a(() => T.value === "right" || p.value), F = a(() => !c(k.value)), I = () => {
		M({ rowIndex: k.value }), D("togglePreview", {
			row: h.value[k.value],
			rowIndex: k.value,
			typeToggle: "close"
		}), A.value = k.value, k.value = void 0, S();
	}, L = () => {
		D("togglePreview", {
			row: h.value[k.value],
			rowIndex: k.value,
			typeToggle: "close"
		}), A.value = void 0, k.value = void 0, S();
	}, R = a(() => T.value === "down"), z = ({ rowIndex: e, row: t }) => {
		let n = r({
			row: t,
			rowIndex: e,
			keyId: w.value
		});
		delete O.value[n];
	}, B = () => {
		O.value = {};
	}, V = () => {
		L(), B();
	}, H = ({ rowIndex: e, row: t } = {}) => {
		P.value ? I() : R.value && z({
			rowIndex: e,
			row: t
		});
	}, U = ({ rowIndex: e }) => {
		!p.value && l(k.value) && v(), D("togglePreview", {
			row: h.value[e],
			rowIndex: e,
			typeToggle: "open"
		}), k.value = e, A.value = void 0, N();
	}, W = ({ rowIndex: e }) => {
		k.value === e ? I() : U({ rowIndex: e });
	}, G = ({ rowIndex: e, row: t }) => {
		let n = r({
			row: t,
			rowIndex: e,
			keyId: w.value
		});
		O.value[n] ? delete O.value[n] : O.value[n] = !0;
	};
	return {
		closePreview: H,
		closePreviewAll: V,
		hasPreview: j,
		isPreviewRightOpen: F,
		mousedownResizePreviewRight: y,
		mousemoveResizePreviewRight: b,
		mouseupResizePreviewRight: x,
		onTogglePreview: ({ row: e, rowIndex: t }) => {
			_.value || (P.value ? W({ rowIndex: t }) : R.value && G({
				row: e,
				rowIndex: t
			}));
		},
		previewDownRowIds: O,
		previewRightRowIndex: k,
		previewRightRowIndexLast: A,
		togglePreviewResize: C
	};
}
//#endregion
export { u as default };
