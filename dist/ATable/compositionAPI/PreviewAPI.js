import { getPreviewRightId as e, getRowIdOrIndex as t } from "../utils/utils.js";
import n from "../../compositionAPI/ADropdownGlobalAPI.js";
import r from "./PreviewRightResizeAPI.js";
import { setFocusToElement as i } from "../../utils/utilsDOM.js";
import { computed as a, ref as o, toRef as s } from "vue";
import { isNil as c, isUndefined as l } from "lodash-es";
// src/ATable/compositionAPI/PreviewAPI.js
function u(u, d, { aTableRef: f = o({}), isMobile: p = o(void 0), previewBoxWidthRemLocal: m = a(() => 0), rowsLocalAll: h = a(() => []), tableGrandparentRef: g = o({}) }) {
	let { isDropdownGlobalOpen: _ } = n(), { addEventListenerWindowResize: v, mousedownResizePreviewRight: y, mousemoveResizePreviewRight: b, mouseupResizePreviewRight: x, removeEventListenerWindowResize: S, togglePreviewResize: C } = r(u, d, {
		aTableRef: f,
		previewBoxWidthRemLocal: m,
		tableGrandparentRef: g
	}), w = s(u, "keyId"), T = s(u, "preview"), E = s(u, "id"), D = d.emit, O = o({}), k = o(void 0), A = o(void 0), j = a(() => !!T.value), M = ({ rowIndex: e }) => {
		window.isScrollDisabled || setTimeout(() => {
			let t = `#${E.value}_${e}`;
			i({ selector: t });
		});
	}, N = () => {
		window.isScrollDisabled || setTimeout(() => {
			let t = `#${e({ tableId: E.value })}`;
			i({ selector: t });
		});
	}, P = a(() => T.value === "right" || p.value), F = a(() => !c(k.value)), I = () => {
		M({ rowIndex: k.value }), D("togglePreview", {
			row: h.value[k.value],
			rowIndex: k.value,
			typeToggle: "close"
		}), A.value = k.value, k.value = void 0, S();
	}, L = () => {
		c(k.value) || (D("togglePreview", {
			row: h.value[k.value],
			rowIndex: k.value,
			typeToggle: "close"
		}), A.value = void 0, k.value = void 0, S());
	}, R = a(() => T.value === "down"), z = ({ rowIndex: e, row: n }) => {
		let r = t({
			row: n,
			rowIndex: e,
			keyId: w.value
		});
		delete O.value[r];
	}, B = () => {
		O.value = {};
	}, V = () => {
		L(), B();
	}, H = ({ oldRows: e = [], newRows: n = [] } = {}) => {
		let r = k.value;
		c(r) || (!w.value || c(n[r]) || t({
			row: e[r],
			keyId: w.value
		}) !== t({
			row: n[r],
			keyId: w.value
		})) && L(), w.value || B();
	}, U = ({ rowIndex: e, row: t } = {}) => {
		P.value ? I() : R.value && z({
			rowIndex: e,
			row: t
		});
	}, W = ({ rowIndex: e }) => {
		let t = !c(k.value);
		!p.value && l(k.value) && v(), D("togglePreview", {
			row: h.value[e],
			rowIndex: e,
			typeToggle: "open"
		}), k.value = e, A.value = void 0, t || N();
	}, G = ({ rowIndex: e }) => {
		k.value === e ? I() : W({ rowIndex: e });
	}, K = ({ rowIndex: e, row: n }) => {
		let r = t({
			row: n,
			rowIndex: e,
			keyId: w.value
		});
		O.value[r] ? delete O.value[r] : O.value[r] = !0;
	};
	return {
		closePreview: U,
		closePreviewAll: V,
		closePreviewOnDataChange: H,
		hasPreview: j,
		isPreviewDown: R,
		isPreviewRightOpen: F,
		mousedownResizePreviewRight: y,
		mousemoveResizePreviewRight: b,
		mouseupResizePreviewRight: x,
		onTogglePreview: ({ row: e, rowIndex: t }) => {
			_.value || (P.value ? G({ rowIndex: t }) : R.value && K({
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
export { u as default };
