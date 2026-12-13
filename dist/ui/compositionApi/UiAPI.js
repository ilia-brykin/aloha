import { hasMissingTranslation as e } from "../../ATranslation/compositionAPI/MissingTranslationAPI.js";
import t from "./UiErrorsAPI.js";
import n from "./UiLabelPositionAPI.js";
import { computed as r, ref as i, toRef as a, toRefs as o } from "vue";
import { isUndefined as s } from "lodash-es";
//#region src/ui/compositionApi/UiAPI.js
function c(c, { emit: u }, { setFocus: d = () => {} } = {}) {
	let f = a(c, "change"), p = a(c, "default"), m = a(c, "disabled"), h = a(c, "helpText"), g = a(c, "htmlId"), _ = a(c, "id"), v = a(c, "idPrefix"), y = a(c, "labelDescription"), b = a(c, "modelUndefined"), x = a(c, "modelValue"), { isLabelFloatLocal: S, isLabelInset: C, labelPositionLocal: w } = n(c), T = i(!1), E = i(!1), D = i(void 0), O = r(() => l({
		id: _.value,
		idPrefix: v.value,
		htmlId: g.value
	})), { errorsId: k, isErrors: A } = t(c, { htmlIdLocal: O }), j = ({ model: e, currentModel: t, item: n, init: r, trigger: i = "change", triggerDetails: a } = {}) => {
		u("update:modelValue", e);
		let s = {
			currentModel: t,
			id: _.value,
			item: n,
			model: e,
			props: o(c),
			init: r,
			trigger: i
		};
		a && (s.triggerDetails = a), f.value(s);
	}, M = r(() => !!(x.value || x.value === 0)), N = () => {
		m.value || (j({
			model: b.value,
			triggerDetails: "clear"
		}), d());
	}, P = r(() => `${O.value}_help_text`), F = r(() => `${O.value}_label_description`);
	return {
		ariaDescribedbyLocal: r(() => {
			let t = [];
			return y.value && !S.value && !(c.hideLabelDescriptionWithoutTranslation && e([y.value])) && t.push(F.value), h.value && !(c.hideHelpTextWithoutTranslation && e([h.value])) && t.push(P.value), A.value && t.push(k.value), t.join(" ") || void 0;
		}),
		changeModel: j,
		clearModel: N,
		errorsId: k,
		helpTextId: P,
		htmlIdLocal: O,
		initDefaultModel: () => {
			!s(p.value) && s(x.value) && j({
				model: p.value,
				currentModel: p.value,
				init: !0,
				triggerDetails: "init"
			});
		},
		isErrors: A,
		isFocus: T,
		isFocusIn: E,
		isLabelFloatLocal: S,
		isLabelInset: C,
		isModel: M,
		labelDescriptionId: F,
		labelPositionLocal: w,
		onBlur: (e) => {
			T.value = !1, u("blur", {
				event: e,
				props: c
			});
		},
		onFocus: (e) => {
			T.value = !0, u("focus", {
				event: e,
				props: c
			});
		},
		onFocusin: (e) => {
			E.value || (E.value = !0, u("focusin", {
				event: e,
				props: c
			}));
		},
		onFocusout: (e) => {
			E.value && D.value && !D.value.contains(e.relatedTarget) && (E.value = !1, u("focusout", {
				event: e,
				props: c
			}));
		},
		rootRef: D
	};
}
function l({ id: e, idPrefix: t, htmlId: n }) {
	return n || `${t || ""}${e}`;
}
//#endregion
export { c as default, l as getHtmlId };
