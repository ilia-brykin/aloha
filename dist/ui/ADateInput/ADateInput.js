import e from "../../AIcon/AIcon.js";
import { getTranslatedText as t } from "../../ATranslation/compositionAPI/UtilsAPI.js";
import { hasMissingTranslation as n } from "../../ATranslation/compositionAPI/MissingTranslationAPI.js";
import r from "../../ATranslation/compositionAPI/PlaceholderAPI.js";
import { getPropDefault as i } from "../../plugins/AComponentsPlugin.js";
import { FLOATING_PROP_NAMES as a, getFloatingProps as o } from "../../compositionAPI/AFloatingAPI.js";
import s from "../../ATooltip/compositionAPI/PopperContainerAPI.js";
import c from "../compositionApi/UIExcludeRenderAttributesAPI.js";
import l from "../../AIcon/Icons/Close.js";
import u from "../AErrorsText/AErrorsText.js";
import d from "../AFormHelpText/AFormHelpText.js";
import f from "../AFormLabelDescription/AFormLabelDescription.js";
import p from "../ALabel/ALabel.js";
import m from "../AFormReadonly/AFormReadonly.js";
import h from "../compositionApi/UiAPI.js";
import g from "../compositionApi/UiDisabledAPI.js";
import _ from "../compositionApi/UiStyleHideAPI.js";
import { compareByUnit as v } from "./utils/dateUtils.js";
import ee from "./compositionAPI/LocaleAPI.js";
import te from "../../AIcon/Icons/ChevronDown.js";
import y from "./ADateInputDialog/ADateInputDialog.js";
import b from "./ADateInputTimeList/ADateInputTimeList.js";
import x from "./compositionAPI/DialogAPI.js";
import S from "./compositionAPI/FieldsAPI.js";
import C from "./compositionAPI/TimeListAPI.js";
import w from "../../AIcon/Icons/Calendar.js";
import { Teleport as T, computed as E, h as D, onMounted as ne, ref as O, watch as re } from "vue";
import { isFunction as ie, isNil as ae, pick as k, uniqueId as A } from "lodash-es";
//#region src/ui/ADateInput/ADateInput.js
var j = {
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
			default: () => A("a_date_input_")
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
			default: () => i({
				componentName: "ADateInput",
				propName: "inBody",
				defaultValue: !0
			})
		},
		...o({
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
			default: () => i({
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
	setup(e, i) {
		let { disabledAttribut: a } = g(e), { placeholderAttributes: o } = r(e), { attributesToExcludeFromRender: l } = c(e), { componentStyleHide: u } = _(e), { changeModel: d, errorsId: f, helpTextId: p, htmlIdLocal: m, isErrors: te, isLabelFloatLocal: y, isLabelInset: b, labelDescriptionId: w } = h(e, i), { dateFormatHint: T, dateOrder: D, firstDayOfWeekLocale: k, formatDate: A, formatDateLong: j, formatMonthTitle: oe, unit: M } = ee(e), { addPopperContainerInBody: se, popperContainerIdSelector: ce } = s(e);
		ne(() => {
			se({ className: "a_popup_container" });
		});
		let le = E(() => e.mode === "week" ? 1 : ae(e.firstDayOfWeek) ? k.value : e.firstDayOfWeek), { applyModel: ue, clearField: de, commit: N, errorsAll: fe, fields: P, getAriaInvalid: pe, getDateOfIndex: F, getFieldText: I, getTimeOptions: me, hasDate: L, hasTime: he, inputFields: R, isErrorsAll: z, isRangeSingle: B, maxDate: ge, minDate: _e, onInput: ve, onKeydown: ye, texts: V } = S(e, {
			changeModel: d,
			dateOrder: D,
			formatDate: A,
			htmlIdLocal: m,
			isErrors: te,
			unit: M
		}), { buttonRefs: be, closeDialog: H, fieldRefs: xe, openDialog: Se, openIndex: U, selectDate: W, toggleDialog: Ce } = x(i, {
			commit: N,
			formatDate: A,
			htmlIdLocal: m,
			texts: V
		}), { closeTimeList: we, openTimeKey: G, selectTime: Te, timeButtonRefs: Ee, toggleTimeList: De } = C({
			commit: N,
			htmlIdLocal: m,
			texts: V
		}), Oe = {}, K = O(0), q = O(""), J = (e) => M.value === "year" ? `${e.year}` : M.value === "week" ? A(e) : M.value === "month" ? oe(e) : j(e), ke = (e, n) => {
			q.value = t({
				placeholder: "_A_DATE_INPUT_RANGE_ANNOUNCE_",
				extra: {
					start: J(e),
					end: J(n)
				}
			});
		}, Y = (e) => {
			q.value = t({
				placeholder: "_A_DATE_INPUT_RANGE_START_ANNOUNCE_",
				extra: { date: J(e) }
			});
		}, X = (e, t) => {
			let [n, r] = v(t, e, M.value) < 0 ? [t, e] : [e, t];
			V.value.date0 = A(n), V.value.date1 = A(r), ke(n, r);
		}, Ae = (t) => {
			if (!e.range) {
				W(0, t);
				return;
			}
			let n = F(0), r = F(1);
			K.value === 1 && n ? (X(n, t), K.value = 0) : (V.value.date0 = A(t), r && v(r, t, M.value) < 0 && (V.value.date1 = ""), K.value = 1, Y(t)), N();
		}, Z = O(null);
		re(U, () => {
			Z.value = null;
		});
		let je = (e) => {
			let t = Z.value;
			t ? (X(t, e), H(), N()) : (Z.value = e, Y(e));
		}, Me = (e) => {
			ue(ie(e.value) ? e.value() : e.value), H();
		}, Ne = (e) => {
			de(e), document.getElementById(e.id)?.focus();
		}, Pe = E(() => `${m.value}_format`), Fe = E(() => {
			let n = [];
			return L.value && n.push(T.value), he.value && n.push(t({ placeholder: e.withSeconds ? "_A_DATE_INPUT_TIME_SECONDS_LETTERS_" : "_A_DATE_INPUT_TIME_LETTERS_" })), t({
				placeholder: "_A_DATE_INPUT_FORMAT_",
				extra: { format: n.join(", ") }
			});
		}), Q = E(() => R.value.length > 1), $ = E(() => y.value && !Q.value), Ie = E(() => !$.value || P.value.some((e) => V.value[e.key]) || U.value !== null || !!G.value), Le = E(() => b.value && !Q.value), Re = E(() => [
			Pe.value,
			e.labelDescription && !$.value && !(e.hideLabelDescriptionWithoutTranslation && n([e.labelDescription])) ? w.value : void 0,
			e.helpText && !(e.hideHelpTextWithoutTranslation && n([e.helpText])) ? p.value : void 0,
			z.value ? f.value : void 0
		].filter(Boolean).join(" ")), ze = E(() => L.value && !e.disabled && !e.readonly && !e.inline), Be = (e = 0) => {
			ze.value && Se(B.value ? 0 : e);
		}, Ve = () => H({ focusButton: !1 }), He = E(() => (e.range ? [0, 1] : [0]).map((e) => P.value.filter((t) => t.index === e).map((e) => V.value[e.key]).filter(Boolean).join(", ")).filter(Boolean).join(" – "));
		return i.expose({
			close: Ve,
			focus: () => {
				document.getElementById(m.value)?.focus();
			},
			open: Be
		}), {
			announcement: q,
			labelSpaceStyle: E(() => {
				let t = R.value[0];
				if (t) return {
					"--a_date_input_label_buttons": (e.clearable && !e.disabled && I(t) ? 1 : 0) + +(t.kind === "date" && !e.inline) + (e.showTimeList && t.kind === "time" ? 1 : 0),
					"--a_date_input_label_width": `var(--a_date_input_${t.isRange ? "range" : t.kind}_width)`
				};
			}),
			placeholderAttributes: o,
			closeTimeList: we,
			controlRefs: Oe,
			firstDayOfWeekLocal: le,
			getTimeOptions: me,
			inlineIndex: K,
			openTimeKey: G,
			popperContainerIdSelector: ce,
			selectInline: Ae,
			selectTime: Te,
			timeButtonRefs: Ee,
			toggleTimeList: De,
			ariaDescribedbyInput: Re,
			isGroup: Q,
			isLabelFloatEffective: $,
			isLabelUp: Ie,
			isLabelInsetEffective: Le,
			clearFieldAndFocus: Ne,
			formatSelected: J,
			selectShortcut: Me,
			unit: M,
			attributesToExcludeFromRender: l,
			buttonRefs: be,
			closeDialog: H,
			commit: N,
			componentStyleHide: u,
			disabledAttribut: a,
			errorsAll: fe,
			errorsId: f,
			fieldRefs: xe,
			fields: P,
			formatHint: Fe,
			formatHintId: Pe,
			getAriaInvalid: pe,
			getDateOfIndex: F,
			getFieldText: I,
			helpTextId: p,
			htmlIdLocal: m,
			inputFields: R,
			isErrorsAll: z,
			isRangeSingle: B,
			labelDescriptionId: w,
			maxDate: ge,
			minDate: _e,
			onInput: ve,
			onKeydown: ye,
			openIndex: U,
			rangePending: Z,
			readonlyText: He,
			selectDate: W,
			selectRangePopup: je,
			texts: V,
			toggleDialog: Ce
		};
	},
	render() {
		if (!this.isRender) return null;
		if (this.readonly) return D(m, {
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
		let n = this.isGroup, r = this.isLabelFloatEffective, i = D("div", {
			id: this.formatHintId,
			class: "a_date_input__format"
		}, this.formatHint), o = (e) => {
			let n = this.getDateOfIndex(e.index), r = e.subLabel ? `${t({ placeholder: e.subLabel })}: ` : "", i = e.isRange ? [n, this.getDateOfIndex(1)].map((e) => e ? this.formatSelected(e) : "").join(" – ").replace(/^ – $/, "") : n && this.formatSelected(n);
			return {
				SELECTED: n,
				BUTTON_LABEL: r + t(i ? {
					placeholder: "_A_DATE_INPUT_CHANGE_DATE_",
					extra: { date: i }
				} : { placeholder: "_A_DATE_INPUT_CHOOSE_DATE_" }),
				DIALOG_ID: `${e.id}_dialog`,
				IS_OPEN: this.openIndex === e.index
			};
		}, s = (t) => {
			let { BUTTON_LABEL: n, DIALOG_ID: r, IS_OPEN: i } = o(t);
			return D("button", {
				ref: (e) => {
					this.buttonRefs[t.index] = e;
				},
				type: "button",
				class: "a_date_input__toggle",
				disabled: this.disabledAttribut,
				"aria-label": n,
				title: n,
				"aria-haspopup": "dialog",
				"aria-expanded": i ? "true" : "false",
				"aria-controls": i ? r : void 0,
				onClick: () => this.toggleDialog(t.index)
			}, [D(e, {
				icon: w,
				class: "a_date_input__toggle__icon"
			})]);
		}, c = {};
		this.$slots.day && (c.day = this.$slots.day), this.$slots.footer && (c.footer = this.$slots.footer);
		let h = (e) => ({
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
		}), g = (e) => D(T, {
			to: this.popperContainerIdSelector,
			disabled: !this.inBody
		}, [e]), _ = () => {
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
		}, v = (e) => {
			let { SELECTED: t, BUTTON_LABEL: n, DIALOG_ID: r, IS_OPEN: i } = o(e);
			return i && g(D(y, {
				...h(e.index),
				id: r,
				label: n,
				inBody: this.inBody,
				...k(this.$props, a),
				getReference: () => this.controlRefs[e.key],
				selected: t,
				onSelect: (t) => this.selectDate(e.index, t),
				onClose: (e) => this.closeDialog(e),
				...e.isRange ? _() : {}
			}, c));
		}, ee = () => {
			if (!this.inline || !this.fields.some((e) => e.kind === "date") || this.disabled) return null;
			let e = this.range ? this.inlineIndex : 0;
			return D("div", { class: "a_date_input__inline" }, [D(y, {
				...h(e),
				id: `${this.htmlIdLocal}_calendar`,
				label: t({ placeholder: "_A_DATE_INPUT_CHOOSE_DATE_" }),
				inline: !0,
				rangeBackwards: this.range,
				selected: this.getDateOfIndex(e),
				onSelect: this.selectInline
			}, c)]);
		}, x = (n) => {
			if (!this.showTimeList || n.kind !== "time") return null;
			let r = `${n.id}_times`, i = this.openTimeKey === n.key, a = (n.subLabel ? `${t({ placeholder: n.subLabel })}: ` : "") + t({ placeholder: "_A_DATE_INPUT_TIME_LIST_" });
			return D("button", {
				ref: (e) => {
					this.timeButtonRefs[n.key] = e;
				},
				type: "button",
				class: "a_date_input__toggle",
				disabled: this.disabledAttribut,
				"aria-label": a,
				title: a,
				"aria-haspopup": "listbox",
				"aria-expanded": i ? "true" : "false",
				"aria-controls": i ? r : void 0,
				onClick: () => this.toggleTimeList(n)
			}, [D(e, {
				icon: te,
				class: "a_date_input__toggle__icon"
			})]);
		}, S = (e) => this.openTimeKey === e.key ? g(D(b, {
			id: `${e.id}_times`,
			label: (e.subLabel ? `${t({ placeholder: e.subLabel })}: ` : "") + t({ placeholder: "_A_DATE_INPUT_TIME_LIST_" }),
			options: this.getTimeOptions(e.index),
			selected: this.texts[e.key],
			inBody: this.inBody,
			...k(this.$props, a),
			getReference: () => this.controlRefs[e.key],
			ownerId: this.htmlIdLocal,
			onSelect: (t) => this.selectTime(e, t),
			onClose: (e) => this.closeTimeList(e)
		})) : null, C = (n) => {
			if (!this.clearable || this.disabled || !this.getFieldText(n)) return null;
			let r = t({
				placeholder: "_A_DATE_INPUT_CLEAR_",
				extra: { label: t({
					placeholder: n.subLabel || `${this.label ?? this.labelScreenReader ?? ""}`,
					extra: this.extra
				}) }
			});
			return D("button", {
				type: "button",
				class: "a_date_input__clear",
				"aria-label": r,
				title: r,
				onClick: () => this.clearFieldAndFocus(n)
			}, [D(e, {
				icon: l,
				class: "a_date_input__toggle__icon"
			})]);
		};
		return D("div", {
			...this.$attrs,
			style: this.componentStyleHide,
			...this.attributesToExcludeFromRender
		}, [D("div", {
			class: ["a_form_element__parent a_date_input__parent", {
				a_form_element__parent_float: r,
				a_form_element__parent_inset: this.isLabelInsetEffective,
				a_form_element__parent_not_empty: this.isLabelUp
			}],
			style: r ? this.labelSpaceStyle : void 0
		}, [
			(this.label || this.labelScreenReader) && D(p, {
				id: this.htmlIdLocal,
				alwaysTranslate: this.alwaysTranslate,
				extra: this.extra,
				hideFor: n,
				isError: this.isErrorsAll,
				isLabelFloat: r,
				label: this.label,
				labelClass: this.labelClass,
				labelScreenReader: this.labelScreenReader,
				required: this.required
			}),
			D(f, {
				hideWithoutTranslation: this.hideLabelDescriptionWithoutTranslation,
				id: this.labelDescriptionId,
				alwaysTranslate: this.alwaysTranslate,
				html: this.labelDescription,
				extra: this.extra,
				isLabelFloat: r
			}),
			!r && i,
			D("div", {
				class: ["a_date_input", { a_date_input_range: this.range }],
				role: n ? "group" : void 0,
				"aria-labelledby": n && (this.label || this.labelScreenReader) ? `${this.htmlIdLocal}_label` : void 0
			}, this.inputFields.map((e) => D("div", {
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
				n && D("label", {
					for: e.id,
					class: "a_date_input__sub_label"
				}, t({ placeholder: e.subLabel })),
				D("div", {
					ref: (t) => {
						this.controlRefs[e.key] = t;
					},
					class: ["a_form_control a_date_input__control", {
						a_form_control_invalid: !!this.getAriaInvalid(e),
						disabled: this.disabled
					}]
				}, [
					D("input", {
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
					C(e),
					e.kind === "date" && !this.inline && s(e),
					x(e)
				]),
				e.kind === "date" && v(e),
				S(e)
			]))),
			ee(),
			this.range && D("span", {
				class: "a_sr_only",
				role: "status"
			}, this.announcement),
			r && i,
			D(d, {
				hideWithoutTranslation: this.hideHelpTextWithoutTranslation,
				id: this.helpTextId,
				alwaysTranslate: this.alwaysTranslate,
				html: this.helpText,
				extra: this.extra
			}),
			this.isErrorsAll && D(u, {
				id: this.errorsId,
				alwaysTranslate: this.alwaysTranslate,
				errors: this.errorsAll,
				errorsClass: this.errorsClass
			})
		])]);
	}
};
//#endregion
export { j as default };
