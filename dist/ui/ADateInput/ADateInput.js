import e from "../../AIcon/AIcon.js";
import { getTranslatedText as t } from "../../ATranslation/compositionAPI/UtilsAPI.js";
import { hasMissingTranslation as n } from "../../ATranslation/compositionAPI/MissingTranslationAPI.js";
import r from "../../ATranslation/compositionAPI/PlaceholderAPI.js";
import { getPropDefault as i } from "../../plugins/AComponentsPlugin.js";
import a from "../../ATooltip/compositionAPI/PopperContainerAPI.js";
import o from "../compositionApi/UIExcludeRenderAttributesAPI.js";
import s from "../../AIcon/Icons/Close.js";
import c from "../AErrorsText/AErrorsText.js";
import l from "../AFormHelpText/AFormHelpText.js";
import u from "../AFormLabelDescription/AFormLabelDescription.js";
import d from "../ALabel/ALabel.js";
import f from "../AFormReadonly/AFormReadonly.js";
import p from "../compositionApi/UiAPI.js";
import m from "../compositionApi/UiDisabledAPI.js";
import h from "../compositionApi/UiStyleHideAPI.js";
import { compareByUnit as g } from "./utils/dateUtils.js";
import _ from "./compositionAPI/LocaleAPI.js";
import v from "../../AIcon/Icons/ChevronDown.js";
import y from "./ADateInputDialog/ADateInputDialog.js";
import b from "./ADateInputTimeList/ADateInputTimeList.js";
import x from "./compositionAPI/DialogAPI.js";
import S from "./compositionAPI/FieldsAPI.js";
import C from "./compositionAPI/TimeListAPI.js";
import w from "../../AIcon/Icons/Calendar.js";
import { Teleport as T, computed as E, h as D, onMounted as ee, ref as O } from "vue";
import { isFunction as te, isNil as k, uniqueId as A } from "lodash-es";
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
		isCloseByButtonInvisibleInViewport: {
			type: Boolean,
			required: !1,
			default: () => i({
				componentName: "ADateInput",
				propName: "isCloseByButtonInvisibleInViewport",
				defaultValue: !0
			})
		},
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
		let { disabledAttribut: s } = m(e), { placeholderAttributes: c } = r(e), { attributesToExcludeFromRender: l } = o(e), { componentStyleHide: u } = h(e), { changeModel: d, errorsId: f, helpTextId: v, htmlIdLocal: y, isErrors: b, isLabelFloatLocal: w, isLabelInset: T, labelDescriptionId: D } = p(e, i), { dateFormatHint: A, dateOrder: j, firstDayOfWeekLocale: ne, formatDate: M, formatDateLong: re, formatMonthTitle: ie, unit: N } = _(e), { addPopperContainerInBody: ae, popperContainerIdSelector: oe } = a(e);
		ee(() => {
			ae({ className: "a_popup_container" });
		});
		let se = E(() => e.mode === "week" ? 1 : k(e.firstDayOfWeek) ? ne.value : e.firstDayOfWeek), { applyModel: ce, clearField: le, commit: P, errorsAll: ue, fields: F, getAriaInvalid: de, getDateOfIndex: I, getTimeOptions: fe, hasDate: L, hasTime: R, isErrorsAll: z, maxDate: B, minDate: V, onInput: pe, onKeydown: me, texts: H } = S(e, {
			changeModel: d,
			dateOrder: j,
			formatDate: M,
			htmlIdLocal: y,
			isErrors: b,
			unit: N
		}), { buttonRefs: he, closeDialog: U, fieldRefs: ge, openDialog: _e, openIndex: W, selectDate: G, toggleDialog: ve } = x(i, {
			commit: P,
			formatDate: M,
			htmlIdLocal: y,
			texts: H
		}), { closeTimeList: K, openTimeKey: q, selectTime: ye, timeButtonRefs: be, toggleTimeList: xe } = C({
			commit: P,
			htmlIdLocal: y,
			texts: H
		}), Se = {}, J = O(0), Y = O(""), X = (e) => N.value === "year" ? `${e.year}` : N.value === "week" ? M(e) : N.value === "month" ? ie(e) : re(e), Ce = (n) => {
			if (!e.range) {
				G(0, n);
				return;
			}
			let r = I(0), i = I(1);
			J.value === 1 && r && g(n, r, N.value) >= 0 ? (H.value.date1 = M(n), J.value = 0, Y.value = t({
				placeholder: "_A_DATE_INPUT_RANGE_ANNOUNCE_",
				extra: {
					start: X(r),
					end: X(n)
				}
			})) : (H.value.date0 = M(n), i && g(i, n, N.value) < 0 && (H.value.date1 = ""), J.value = 1, Y.value = t({
				placeholder: "_A_DATE_INPUT_RANGE_START_ANNOUNCE_",
				extra: { date: X(n) }
			})), P();
		}, we = (e) => {
			ce(te(e.value) ? e.value() : e.value), U();
		}, Te = (e) => {
			le(e), document.getElementById(e.id)?.focus();
		}, Z = E(() => `${y.value}_format`), Ee = E(() => {
			let n = [];
			return L.value && n.push(A.value), R.value && n.push(t({ placeholder: e.withSeconds ? "_A_DATE_INPUT_TIME_SECONDS_LETTERS_" : "_A_DATE_INPUT_TIME_LETTERS_" })), t({
				placeholder: "_A_DATE_INPUT_FORMAT_",
				extra: { format: n.join(", ") }
			});
		}), Q = E(() => F.value.length > 1), $ = E(() => w.value && !Q.value), De = E(() => !$.value || F.value.some((e) => H.value[e.key]) || W.value !== null || !!q.value), Oe = E(() => T.value && !Q.value), ke = E(() => [
			Z.value,
			e.labelDescription && !$.value && !(e.hideLabelDescriptionWithoutTranslation && n([e.labelDescription])) ? D.value : void 0,
			e.helpText && !(e.hideHelpTextWithoutTranslation && n([e.helpText])) ? v.value : void 0,
			z.value ? f.value : void 0
		].filter(Boolean).join(" ")), Ae = E(() => L.value && !e.disabled && !e.readonly && !e.inline), je = (e = 0) => {
			Ae.value && _e(e);
		}, Me = () => U({ focusButton: !1 }), Ne = E(() => (e.range ? [0, 1] : [0]).map((e) => F.value.filter((t) => t.index === e).map((e) => H.value[e.key]).filter(Boolean).join(", ")).filter(Boolean).join(" – "));
		return i.expose({
			close: Me,
			focus: () => {
				document.getElementById(y.value)?.focus();
			},
			open: je
		}), {
			announcement: Y,
			labelSpaceStyle: E(() => {
				let t = F.value[0];
				if (t) return {
					"--a_date_input_label_buttons": (e.clearable && !e.disabled && H.value[t.key] ? 1 : 0) + +(t.kind === "date" && !e.inline) + (e.showTimeList && t.kind === "time" ? 1 : 0),
					"--a_date_input_label_width": `var(--a_date_input_${t.kind}_width)`
				};
			}),
			placeholderAttributes: c,
			closeTimeList: K,
			controlRefs: Se,
			firstDayOfWeekLocal: se,
			getTimeOptions: fe,
			inlineIndex: J,
			openTimeKey: q,
			popperContainerIdSelector: oe,
			selectInline: Ce,
			selectTime: ye,
			timeButtonRefs: be,
			toggleTimeList: xe,
			ariaDescribedbyInput: ke,
			isGroup: Q,
			isLabelFloatEffective: $,
			isLabelUp: De,
			isLabelInsetEffective: Oe,
			clearFieldAndFocus: Te,
			formatSelected: X,
			selectShortcut: we,
			unit: N,
			attributesToExcludeFromRender: l,
			buttonRefs: he,
			closeDialog: U,
			commit: P,
			componentStyleHide: u,
			disabledAttribut: s,
			errorsAll: ue,
			errorsId: f,
			fieldRefs: ge,
			fields: F,
			formatHint: Ee,
			formatHintId: Z,
			getAriaInvalid: de,
			getDateOfIndex: I,
			helpTextId: v,
			htmlIdLocal: y,
			isErrorsAll: z,
			labelDescriptionId: D,
			maxDate: B,
			minDate: V,
			onInput: pe,
			onKeydown: me,
			openIndex: W,
			readonlyText: Ne,
			selectDate: G,
			texts: H,
			toggleDialog: ve
		};
	},
	render() {
		if (!this.isRender) return null;
		if (this.readonly) return D(f, {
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
		}, this.formatHint), a = (e) => {
			let n = this.getDateOfIndex(e.index);
			return {
				SELECTED: n,
				BUTTON_LABEL: (e.subLabel ? `${t({ placeholder: e.subLabel })}: ` : "") + t(n ? {
					placeholder: "_A_DATE_INPUT_CHANGE_DATE_",
					extra: { date: this.formatSelected(n) }
				} : { placeholder: "_A_DATE_INPUT_CHOOSE_DATE_" }),
				DIALOG_ID: `${e.id}_dialog`,
				IS_OPEN: this.openIndex === e.index
			};
		}, o = (t) => {
			let { BUTTON_LABEL: n, DIALOG_ID: r, IS_OPEN: i } = a(t);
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
		}), h = (e) => D(T, {
			to: this.popperContainerIdSelector,
			disabled: !this.inBody
		}, [e]), g = (e) => {
			let { SELECTED: t, BUTTON_LABEL: n, DIALOG_ID: r, IS_OPEN: i } = a(e);
			return i && h(D(y, {
				...m(e.index),
				id: r,
				label: n,
				inBody: this.inBody,
				isCloseByButtonInvisibleInViewport: this.isCloseByButtonInvisibleInViewport,
				getReference: () => this.controlRefs[e.key],
				selected: t,
				onSelect: (t) => this.selectDate(e.index, t),
				onClose: (e) => this.closeDialog(e)
			}, p));
		}, _ = () => {
			if (!this.inline || !this.fields.some((e) => e.kind === "date") || this.disabled) return null;
			let e = this.range ? this.inlineIndex : 0;
			return D("div", { class: "a_date_input__inline" }, [D(y, {
				...m(e),
				id: `${this.htmlIdLocal}_calendar`,
				label: t({ placeholder: "_A_DATE_INPUT_CHOOSE_DATE_" }),
				inline: !0,
				selected: this.getDateOfIndex(e),
				onSelect: this.selectInline
			}, p), D("span", {
				class: "a_sr_only",
				role: "status"
			}, this.announcement)]);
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
				icon: v,
				class: "a_date_input__toggle__icon"
			})]);
		}, S = (e) => this.openTimeKey === e.key ? h(D(b, {
			id: `${e.id}_times`,
			label: (e.subLabel ? `${t({ placeholder: e.subLabel })}: ` : "") + t({ placeholder: "_A_DATE_INPUT_TIME_LIST_" }),
			options: this.getTimeOptions(e.index),
			selected: this.texts[e.key],
			inBody: this.inBody,
			isCloseByButtonInvisibleInViewport: this.isCloseByButtonInvisibleInViewport,
			getReference: () => this.controlRefs[e.key],
			ownerId: this.htmlIdLocal,
			onSelect: (t) => this.selectTime(e, t),
			onClose: (e) => this.closeTimeList(e)
		})) : null, C = (n) => {
			if (!this.clearable || this.disabled || !this.texts[n.key]) return null;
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
				icon: s,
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
			(this.label || this.labelScreenReader) && D(d, {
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
			D(u, {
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
			}, this.fields.map((e) => D("div", {
				key: e.key,
				ref: e.kind === "date" ? (t) => {
					this.fieldRefs[e.index] = t;
				} : void 0,
				class: ["a_date_input__field", `a_date_input__field_${e.kind}`]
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
						value: this.texts[e.key],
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
					e.kind === "date" && !this.inline && o(e),
					x(e)
				]),
				e.kind === "date" && g(e),
				S(e)
			]))),
			_(),
			r && i,
			D(l, {
				hideWithoutTranslation: this.hideHelpTextWithoutTranslation,
				id: this.helpTextId,
				alwaysTranslate: this.alwaysTranslate,
				html: this.helpText,
				extra: this.extra
			}),
			this.isErrorsAll && D(c, {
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
