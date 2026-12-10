import e from "./UiErrorsAPI.js";
import t from "./UiLabelPositionAPI.js";
import { hasMissingTranslation as n } from "../../ATranslation/compositionAPI/MissingTranslationAPI.js";
import { computed as r, ref as i, toRef as a, toRefs as o } from "vue";
import { isUndefined as s } from "lodash-es";
// src/ui/compositionApi/UiAPI.js
function c(c, { emit: u }, { setFocus: d = () => {} } = {}) {
	let f = a(c, "change"), p = a(c, "default"), m = a(c, "disabled"), h = a(c, "helpText"), g = a(c, "htmlId"), _ = a(c, "id"), v = a(c, "idPrefix"), y = a(c, "labelDescription"), b = a(c, "modelUndefined"), x = a(c, "modelValue"), { isLabelFloatLocal: S, isLabelInset: C, labelPositionLocal: w } = t(c), T = i(!1), E = i(!1), D = i(void 0), O = r(() => l({
		id: _.value,
		idPrefix: v.value,
		htmlId: g.value
	})), { errorsId: k, isErrors: A } = e(c, { htmlIdLocal: O }), j = ({ model: e, currentModel: t, item: n, init: r, trigger: i = "change", triggerDetails: a } = {}) => {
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
			let e = [];
			return y.value && !S.value && !(c.hideLabelDescriptionWithoutTranslation && n([y.value])) && e.push(F.value), h.value && !(c.hideHelpTextWithoutTranslation && n([h.value])) && e.push(P.value), A.value && e.push(k.value), e.join(" ") || void 0;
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
export { c as default, l as getHtmlId };
