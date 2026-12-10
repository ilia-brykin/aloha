import e from "./ADateInputDialog/ADateInputDialog.js";
import t from "./ADateInputTimeList/ADateInputTimeList.js";
import n from "../AErrorsText/AErrorsText.js";
import r from "../AFormHelpText/AFormHelpText.js";
import i from "../AFormLabelDescription/AFormLabelDescription.js";
import a from "../AFormReadonly/AFormReadonly.js";
import o from "../../AIcon/AIcon.js";
import s from "../ALabel/ALabel.js";
import c from "./compositionAPI/DialogAPI.js";
import l from "./compositionAPI/FieldsAPI.js";
import u from "./compositionAPI/LocaleAPI.js";
import d from "../../ATranslation/compositionAPI/PlaceholderAPI.js";
import f from "../../ATooltip/compositionAPI/PopperContainerAPI.js";
import p from "./compositionAPI/TimeListAPI.js";
import m from "../compositionApi/UIExcludeRenderAttributesAPI.js";
import h from "../compositionApi/UiAPI.js";
import ee from "../compositionApi/UiDisabledAPI.js";
import g from "../compositionApi/UiStyleHideAPI.js";
import { getTranslatedText as _ } from "../../ATranslation/compositionAPI/UtilsAPI.js";
import { hasMissingTranslation as v } from "../../ATranslation/compositionAPI/MissingTranslationAPI.js";
import y from "../../AIcon/Icons/Calendar.js";
import b from "../../AIcon/Icons/ChevronDown.js";
import x from "../../AIcon/Icons/Close.js";
import { compareByUnit as S } from "./utils/dateUtils.js";
import { FLOATING_PROP_NAMES as C, getFloatingProps as w } from "../../compositionAPI/AFloatingAPI.js";
import { getPropDefault as T } from "../../plugins/AComponentsPlugin.js";
import { Teleport as E, computed as D, h as O, onMounted as te, ref as k, watch as ne } from "vue";
import { isFunction as re, isNil as ie, pick as A, uniqueId as j } from "lodash-es";
// src/ui/ADateInput/ADateInput.js
var M = {
	name: "ADateInput",
	inheritAttrs: !1,
	props: {
		alwaysTranslate: {
			type: Boolean,
			required: !1
		},
		autoFormat: {
			type: Boolean,
			required: !1
		},
		change: {
			type: Function,
			required: !1,
			default: () => {}
		},
		clearable: {
			type: Boolean,
			required: !1
		},
		defaultTime: {
			type: [String, Array],
			required: !1,
			default: void 0
		},
		dependencies: {
			type: [Array, Object],
			required: !1,
			default: void 0
		},
		disabled: {
			type: Boolean,
			required: !1
		},
		errors: {
			type: [String, Array],
			required: !1,
			default: void 0
		},
		errorsClass: {
			type: [String, Object],
			required: !1,
			default: void 0
		},
		excludeRenderAttributes: {
			type: Array,
			required: !1,
			default: () => []
		},
		extra: {
			type: Object,
			required: !1,
			default: void 0
		},
		firstDayOfWeek: {
			type: Number,
			required: !1,
			default: void 0
		},
		hideHelpTextWithoutTranslation: {
			type: Boolean,
			required: !1,
			default: !1
		},
		helpText: {
			type: String,
			required: !1,
			default: void 0
		},
		htmlId: {
			type: String,
			required: !1,
			default: void 0
		},
		id: {
			type: [String, Number],
			required: !1,
			default: () => j("a_date_input_")
		},
		idPrefix: {
			type: String,
			required: !1,
			default: void 0
		},
		inputAttributes: {
			type: Object,
			required: !1,
			default: () => ({})
		},
		inputClass: {
			type: [String, Object],
			required: !1,
			default: void 0
		},
		inBody: {
			type: Boolean,
			required: !1,
			default: () => T({
				componentName: "ADateInput",
				propName: "inBody",
				defaultValue: !0
			})
		},
		...w({
			componentName: "ADateInput",
			floatingOffset: 4
		}),
		inline: {
			type: Boolean,
			required: !1
		},
		isDateDisabled: {
			type: Function,
			required: !1,
			default: void 0
		},
		isTimeDisabled: {
			type: Function,
			required: !1,
			default: void 0
		},
		isHide: {
			type: Boolean,
			required: !1
		},
		isLabelFloat: {
			type: Boolean,
			required: !1,
			default: void 0
		},
		isRender: {
			type: Boolean,
			required: !1,
			default: !0
		},
		label: {
			type: [String, Number],
			required: !1,
			default: void 0
		},
		labelClass: {
			type: [String, Object],
			required: !1,
			default: void 0
		},
		hideLabelDescriptionWithoutTranslation: {
			type: Boolean,
			required: !1,
			default: !1
		},
		labelDescription: {
			type: String,
			required: !1,
			default: void 0
		},
		labelPosition: {
			type: String,
			required: !1,
			default: void 0,
			validator: (e) => [
				"float",
				"inset",
				"top"
			].indexOf(e) !== -1
		},
		labelScreenReader: {
			type: [String, Number],
			required: !1,
			default: void 0
		},
		locale: {
			type: String,
			required: !1,
			default: void 0
		},
		max: {
			type: String,
			required: !1,
			default: void 0
		},
		maxDays: {
			type: Number,
			required: !1,
			default: void 0
		},
		maxTime: {
			type: String,
			required: !1,
			default: void 0
		},
		min: {
			type: String,
			required: !1,
			default: void 0
		},
		minDays: {
			type: Number,
			required: !1,
			default: void 0
		},
		minTime: {
			type: String,
			required: !1,
			default: void 0
		},
		minuteStep: {
			type: Number,
			required: !1,
			default: 1
		},
		mode: {
			type: String,
			required: !1,
			default: "date",
			validator: (e) => [
				"date",
				"datetime",
				"month",
				"quarter",
				"time",
				"week",
				"year"
			].includes(e)
		},
		modelDependencies: {
			type: Object,
			required: !1,
			default: () => ({})
		},
		modelFormat: {
			type: String,
			required: !1,
			default: "iso"
		},
		modelUndefined: {
			type: [
				Array,
				Object,
				String
			],
			required: !1,
			default: null
		},
		modelValue: {
			type: [
				String,
				Array,
				Number,
				Date
			],
			required: !1,
			default: void 0
		},
		months: {
			type: Number,
			required: !1,
			default: 1
		},
		placeholder: {
			type: String,
			required: !1,
			default: void 0
		},
		popperContainerId: {
			type: String,
			required: !1,
			default: () => T({
				componentName: "ADateInput",
				propName: "popperContainerId",
				defaultValue: "a_date_input_container"
			})
		},
		range: {
			type: Boolean,
			required: !1
		},
		readonly: {
			type: Boolean,
			required: !1
		},
		readonlyDefault: {
			type: String,
			required: !1,
			default: ""
		},
		readonlyValueParentClass: {
			type: [
				String,
				Object,
				Array
			],
			required: !1,
			default: void 0
		},
		required: {
			type: Boolean,
			required: !1,
			default: !1
		},
		shortcuts: {
			type: Array,
			required: !1,
			default: () => []
		},
		showTimeList: {
			type: Boolean,
			required: !1
		},
		showToday: {
			type: Boolean,
			required: !1
		},
		showWeekNumbers: {
			type: Boolean,
			required: !1
		},
		type: {
			type: String,
			required: !1,
			default: "dateInput"
		},
		utc: {
			type: Boolean,
			required: !1
		},
		withSeconds: {
			type: Boolean,
			required: !1
		}
	},
	emits: [
		"close",
		"open",
		"update:modelValue"
	],
	setup(e, t) {
		let { disabledAttribut: n } = ee(e), { placeholderAttributes: r } = d(e), { attributesToExcludeFromRender: i } = m(e), { componentStyleHide: a } = g(e), { changeModel: o, errorsId: s, helpTextId: y, htmlIdLocal: b, isErrors: x, isLabelFloatLocal: C, isLabelInset: w, labelDescriptionId: T } = h(e, t), { dateFormatHint: E, dateOrder: O, firstDayOfWeekLocale: A, formatDate: j, formatDateLong: M, formatMonthTitle: ae, unit: N } = u(e), { addPopperContainerInBody: oe, popperContainerIdSelector: se } = f(e);
		te(() => {
			oe({ className: "a_popup_container" });
		});
		let ce = D(() => e.mode === "week" ? 1 : ie(e.firstDayOfWeek) ? A.value : e.firstDayOfWeek), { applyModel: le, clearField: ue, commit: P, errorsAll: de, fields: F, getAriaInvalid: fe, getDateOfIndex: I, getFieldText: L, getTimeOptions: pe, hasDate: R, hasTime: me, inputFields: z, isErrorsAll: B, isRangeSingle: V, maxDate: he, minDate: ge, onInput: _e, onKeydown: ve, texts: H } = l(e, {
			changeModel: o,
			dateOrder: O,
			formatDate: j,
			htmlIdLocal: b,
			isErrors: x,
			unit: N
		}), { buttonRefs: ye, closeDialog: U, fieldRefs: be, openDialog: xe, openIndex: W, selectDate: G, toggleDialog: Se } = c(t, {
			commit: P,
			formatDate: j,
			htmlIdLocal: b,
			texts: H
		}), { closeTimeList: Ce, openTimeKey: K, selectTime: we, timeButtonRefs: Te, toggleTimeList: Ee } = p({
			commit: P,
			htmlIdLocal: b,
			texts: H
		}), De = {}, q = k(0), J = k(""), Y = (e) => N.value === "year" ? `${e.year}` : N.value === "week" ? j(e) : N.value === "month" ? ae(e) : M(e), Oe = (e, t) => {
			J.value = _({
				placeholder: "_A_DATE_INPUT_RANGE_ANNOUNCE_",
				extra: {
					start: Y(e),
					end: Y(t)
				}
			});
		}, ke = (e) => {
			J.value = _({
				placeholder: "_A_DATE_INPUT_RANGE_START_ANNOUNCE_",
				extra: { date: Y(e) }
			});
		}, Ae = (e, t) => {
			let [n, r] = S(t, e, N.value) < 0 ? [t, e] : [e, t];
			H.value.date0 = j(n), H.value.date1 = j(r), Oe(n, r);
		}, je = (t) => {
			if (!e.range) {
				G(0, t);
				return;
			}
			let n = I(0), r = I(1);
			q.value === 1 && n ? (Ae(n, t), q.value = 0) : (H.value.date0 = j(t), r && S(r, t, N.value) < 0 && (H.value.date1 = ""), q.value = 1, ke(t)), P();
		}, X = k(null);
		ne(W, () => {
			X.value = null;
		});
		let Me = (e) => {
			let t = X.value;
			t ? (Ae(t, e), U(), P()) : (X.value = e, ke(e));
		}, Ne = (e) => {
			le(re(e.value) ? e.value() : e.value), U();
		}, Pe = (e) => {
			ue(e), document.getElementById(e.id)?.focus();
		}, Z = D(() => `${b.value}_format`), Fe = D(() => {
			let t = [];
			return R.value && t.push(E.value), me.value && t.push(_({ placeholder: e.withSeconds ? "_A_DATE_INPUT_TIME_SECONDS_LETTERS_" : "_A_DATE_INPUT_TIME_LETTERS_" })), _({
				placeholder: "_A_DATE_INPUT_FORMAT_",
				extra: { format: t.join(", ") }
			});
		}), Q = D(() => z.value.length > 1), $ = D(() => C.value && !Q.value), Ie = D(() => !$.value || F.value.some((e) => H.value[e.key]) || W.value !== null || !!K.value), Le = D(() => w.value && !Q.value), Re = D(() => [
			Z.value,
			e.labelDescription && !$.value && !(e.hideLabelDescriptionWithoutTranslation && v([e.labelDescription])) ? T.value : void 0,
			e.helpText && !(e.hideHelpTextWithoutTranslation && v([e.helpText])) ? y.value : void 0,
			B.value ? s.value : void 0
		].filter(Boolean).join(" ")), ze = D(() => R.value && !e.disabled && !e.readonly && !e.inline), Be = (e = 0) => {
			ze.value && xe(V.value ? 0 : e);
		}, Ve = () => U({ focusButton: !1 }), He = D(() => (e.range ? [0, 1] : [0]).map((e) => F.value.filter((t) => t.index === e).map((e) => H.value[e.key]).filter(Boolean).join(", ")).filter(Boolean).join(" – "));
		return t.expose({
			close: Ve,
			focus: () => {
				document.getElementById(b.value)?.focus();
			},
			open: Be
		}), {
			announcement: J,
			labelSpaceStyle: D(() => {
				let t = z.value[0];
				if (t) return {
					"--a_date_input_label_buttons": (e.clearable && !e.disabled && L(t) ? 1 : 0) + +(t.kind === "date" && !e.inline) + (e.showTimeList && t.kind === "time" ? 1 : 0),
					"--a_date_input_label_width": `var(--a_date_input_${t.isRange ? "range" : t.kind}_width)`
				};
			}),
			placeholderAttributes: r,
			closeTimeList: Ce,
			controlRefs: De,
			firstDayOfWeekLocal: ce,
			getTimeOptions: pe,
			inlineIndex: q,
			openTimeKey: K,
			popperContainerIdSelector: se,
			selectInline: je,
			selectTime: we,
			timeButtonRefs: Te,
			toggleTimeList: Ee,
			ariaDescribedbyInput: Re,
			isGroup: Q,
			isLabelFloatEffective: $,
			isLabelUp: Ie,
			isLabelInsetEffective: Le,
			clearFieldAndFocus: Pe,
			formatSelected: Y,
			selectShortcut: Ne,
			unit: N,
			attributesToExcludeFromRender: i,
			buttonRefs: ye,
			closeDialog: U,
			commit: P,
			componentStyleHide: a,
			disabledAttribut: n,
			errorsAll: de,
			errorsId: s,
			fieldRefs: be,
			fields: F,
			formatHint: Fe,
			formatHintId: Z,
			getAriaInvalid: fe,
			getDateOfIndex: I,
			getFieldText: L,
			helpTextId: y,
			htmlIdLocal: b,
			inputFields: z,
			isErrorsAll: B,
			isRangeSingle: V,
			labelDescriptionId: T,
			maxDate: he,
			minDate: ge,
			onInput: _e,
			onKeydown: ve,
			openIndex: W,
			rangePending: X,
			readonlyText: He,
			selectDate: G,
			selectRangePopup: Me,
			texts: H,
			toggleDialog: Se
		};
	},
	render() {
		if (!this.isRender) return null;
		if (this.readonly) return O(a, {
			...this.$attrs,
			valueParentClass: this.readonlyValueParentClass,
			id: this.htmlIdLocal,
			alwaysTranslate: this.alwaysTranslate,
			excludeRenderAttributes: this.excludeRenderAttributes,
			extra: this.extra,
			helpText: this.helpText,
			hideHelpTextWithoutTranslation: this.hideHelpTextWithoutTranslation,
			label: this.label,
			labelClass: this.labelClass,
			labelScreenReader: this.labelScreenReader,
			modelValue: this.readonlyText,
			readonlyDefault: this.readonlyDefault,
			required: this.required,
			style: this.componentStyleHide
		});
		let c = this.isGroup, l = this.isLabelFloatEffective, u = O("div", {
			id: this.formatHintId,
			class: "a_date_input__format"
		}, this.formatHint), d = (e) => {
			let t = this.getDateOfIndex(e.index), n = e.subLabel ? `${_({ placeholder: e.subLabel })}: ` : "", r = e.isRange ? [t, this.getDateOfIndex(1)].map((e) => e ? this.formatSelected(e) : "").join(" – ").replace(/^ – $/, "") : t && this.formatSelected(t);
			return {
				SELECTED: t,
				BUTTON_LABEL: n + _(r ? {
					placeholder: "_A_DATE_INPUT_CHANGE_DATE_",
					extra: { date: r }
				} : { placeholder: "_A_DATE_INPUT_CHOOSE_DATE_" }),
				DIALOG_ID: `${e.id}_dialog`,
				IS_OPEN: this.openIndex === e.index
			};
		}, f = (e) => {
			let { BUTTON_LABEL: t, DIALOG_ID: n, IS_OPEN: r } = d(e);
			return O("button", {
				ref: (t) => {
					this.buttonRefs[e.index] = t;
				},
				type: "button",
				class: "a_date_input__toggle",
				disabled: this.disabledAttribut,
				"aria-label": t,
				title: t,
				"aria-haspopup": "dialog",
				"aria-expanded": r ? "true" : "false",
				"aria-controls": r ? n : void 0,
				onClick: () => this.toggleDialog(e.index)
			}, [O(o, {
				icon: y,
				class: "a_date_input__toggle__icon"
			})]);
		}, p = {};
		this.$slots.day && (p.day = this.$slots.day), this.$slots.footer && (p.footer = this.$slots.footer);
		let m = (e) => ({
			firstDayOfWeek: this.firstDayOfWeekLocal,
			isDateDisabled: this.isDateDisabled,
			locale: this.locale,
			max: this.maxDate,
			min: this.minDate,
			months: this.months,
			ownerId: this.htmlIdLocal,
			rangeEnd: this.range ? this.getDateOfIndex(1) : void 0,
			rangeIndex: this.range ? e : void 0,
			rangeStart: this.range ? this.getDateOfIndex(0) : void 0,
			shortcuts: this.shortcuts,
			showToday: this.showToday,
			showWeekNumbers: this.showWeekNumbers || this.mode === "week",
			unit: this.unit,
			onShortcut: this.selectShortcut
		}), h = (e) => O(E, {
			to: this.popperContainerIdSelector,
			disabled: !this.inBody
		}, [e]), ee = () => {
			let e = this.rangePending;
			return {
				months: Math.max(this.months, 2),
				rangeBackwards: !0,
				rangeEnd: e ? void 0 : this.getDateOfIndex(1),
				rangeIndex: e ? 1 : void 0,
				rangeStart: e || this.getDateOfIndex(0),
				selected: e || this.getDateOfIndex(0),
				onSelect: this.selectRangePopup
			};
		}, g = (t) => {
			let { SELECTED: n, BUTTON_LABEL: r, DIALOG_ID: i, IS_OPEN: a } = d(t);
			return a && h(O(e, {
				...m(t.index),
				id: i,
				label: r,
				inBody: this.inBody,
				...A(this.$props, C),
				getReference: () => this.controlRefs[t.key],
				selected: n,
				onSelect: (e) => this.selectDate(t.index, e),
				onClose: (e) => this.closeDialog(e),
				...t.isRange ? ee() : {}
			}, p));
		}, v = () => {
			if (!this.inline || !this.fields.some((e) => e.kind === "date") || this.disabled) return null;
			let t = this.range ? this.inlineIndex : 0;
			return O("div", { class: "a_date_input__inline" }, [O(e, {
				...m(t),
				id: `${this.htmlIdLocal}_calendar`,
				label: _({ placeholder: "_A_DATE_INPUT_CHOOSE_DATE_" }),
				inline: !0,
				rangeBackwards: this.range,
				selected: this.getDateOfIndex(t),
				onSelect: this.selectInline
			}, p)]);
		}, S = (e) => {
			if (!this.showTimeList || e.kind !== "time") return null;
			let t = `${e.id}_times`, n = this.openTimeKey === e.key, r = (e.subLabel ? `${_({ placeholder: e.subLabel })}: ` : "") + _({ placeholder: "_A_DATE_INPUT_TIME_LIST_" });
			return O("button", {
				ref: (t) => {
					this.timeButtonRefs[e.key] = t;
				},
				type: "button",
				class: "a_date_input__toggle",
				disabled: this.disabledAttribut,
				"aria-label": r,
				title: r,
				"aria-haspopup": "listbox",
				"aria-expanded": n ? "true" : "false",
				"aria-controls": n ? t : void 0,
				onClick: () => this.toggleTimeList(e)
			}, [O(o, {
				icon: b,
				class: "a_date_input__toggle__icon"
			})]);
		}, w = (e) => this.openTimeKey === e.key ? h(O(t, {
			id: `${e.id}_times`,
			label: (e.subLabel ? `${_({ placeholder: e.subLabel })}: ` : "") + _({ placeholder: "_A_DATE_INPUT_TIME_LIST_" }),
			options: this.getTimeOptions(e.index),
			selected: this.texts[e.key],
			inBody: this.inBody,
			...A(this.$props, C),
			getReference: () => this.controlRefs[e.key],
			ownerId: this.htmlIdLocal,
			onSelect: (t) => this.selectTime(e, t),
			onClose: (e) => this.closeTimeList(e)
		})) : null, T = (e) => {
			if (!this.clearable || this.disabled || !this.getFieldText(e)) return null;
			let t = _({
				placeholder: "_A_DATE_INPUT_CLEAR_",
				extra: { label: _({
					placeholder: e.subLabel || `${this.label ?? this.labelScreenReader ?? ""}`,
					extra: this.extra
				}) }
			});
			return O("button", {
				type: "button",
				class: "a_date_input__clear",
				"aria-label": t,
				title: t,
				onClick: () => this.clearFieldAndFocus(e)
			}, [O(o, {
				icon: x,
				class: "a_date_input__toggle__icon"
			})]);
		};
		return O("div", {
			...this.$attrs,
			style: this.componentStyleHide,
			...this.attributesToExcludeFromRender
		}, [O("div", {
			class: ["a_form_element__parent a_date_input__parent", {
				a_form_element__parent_float: l,
				a_form_element__parent_inset: this.isLabelInsetEffective,
				a_form_element__parent_not_empty: this.isLabelUp
			}],
			style: l ? this.labelSpaceStyle : void 0
		}, [
			(this.label || this.labelScreenReader) && O(s, {
				id: this.htmlIdLocal,
				alwaysTranslate: this.alwaysTranslate,
				extra: this.extra,
				hideFor: c,
				isError: this.isErrorsAll,
				isLabelFloat: l,
				label: this.label,
				labelClass: this.labelClass,
				labelScreenReader: this.labelScreenReader,
				required: this.required
			}),
			O(i, {
				hideWithoutTranslation: this.hideLabelDescriptionWithoutTranslation,
				id: this.labelDescriptionId,
				alwaysTranslate: this.alwaysTranslate,
				html: this.labelDescription,
				extra: this.extra,
				isLabelFloat: l
			}),
			!l && u,
			O("div", {
				class: ["a_date_input", { a_date_input_range: this.range }],
				role: c ? "group" : void 0,
				"aria-labelledby": c && (this.label || this.labelScreenReader) ? `${this.htmlIdLocal}_label` : void 0
			}, this.inputFields.map((e) => O("div", {
				key: e.key,
				ref: e.kind === "date" ? (t) => {
					this.fieldRefs[e.index] = t;
				} : void 0,
				class: [
					"a_date_input__field",
					`a_date_input__field_${e.kind}`,
					{ a_date_input__field_range: e.isRange }
				]
			}, [
				c && O("label", {
					for: e.id,
					class: "a_date_input__sub_label"
				}, _({ placeholder: e.subLabel })),
				O("div", {
					ref: (t) => {
						this.controlRefs[e.key] = t;
					},
					class: ["a_form_control a_date_input__control", {
						a_form_control_invalid: !!this.getAriaInvalid(e),
						disabled: this.disabled
					}]
				}, [
					O("input", {
						id: e.id,
						type: "text",
						class: ["a_date_input__input", this.inputClass],
						value: this.getFieldText(e),
						...this.placeholderAttributes,
						disabled: this.disabledAttribut,
						autocomplete: "off",
						spellcheck: "false",
						"aria-required": this.required ? "true" : void 0,
						"aria-invalid": this.getAriaInvalid(e),
						"aria-describedby": this.ariaDescribedbyInput,
						...this.inputAttributes,
						onInput: (t) => this.onInput(e, t),
						onChange: this.commit,
						onKeydown: this.onKeydown
					}),
					T(e),
					e.kind === "date" && !this.inline && f(e),
					S(e)
				]),
				e.kind === "date" && g(e),
				w(e)
			]))),
			v(),
			this.range && O("span", {
				class: "a_sr_only",
				role: "status"
			}, this.announcement),
			l && u,
			O(r, {
				hideWithoutTranslation: this.hideHelpTextWithoutTranslation,
				id: this.helpTextId,
				alwaysTranslate: this.alwaysTranslate,
				html: this.helpText,
				extra: this.extra
			}),
			this.isErrorsAll && O(n, {
				id: this.errorsId,
				alwaysTranslate: this.alwaysTranslate,
				errors: this.errorsAll,
				errorsClass: this.errorsClass
			})
		])]);
	}
};
export { M as default };
