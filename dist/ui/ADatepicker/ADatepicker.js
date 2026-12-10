import e from "./ADatepickerCalendarPanel/ADatepickerCalendarPanel.js";
import t from "./ADatepickerIcon/ADatepickerIcon.js";
import n from "../AErrorsText/AErrorsText.js";
import r from "../AFormHelpText/AFormHelpText.js";
import i from "../AFormLabelDescription/AFormLabelDescription.js";
import a from "../AFormReadonly/AFormReadonly.js";
import o from "../../AIcon/AIcon.js";
import s from "../ALabel/ALabel.js";
import c from "../../ATranslation/ATranslation.js";
import l from "./compositionAPI/AttributesAPI.js";
import u from "./compositionAPI/EventsAPI.js";
import d from "./compositionAPI/LanguagesAPI.js";
import f from "./compositionAPI/PlaceholderAPI.js";
import p from "./compositionAPI/PopoverAPI.js";
import m from "./compositionAPI/RefsAPI.js";
import h from "./compositionAPI/TypeAPI.js";
import g from "../compositionApi/UIExcludeRenderAttributesAPI.js";
import _ from "../compositionApi/UiAPI.js";
import v from "../compositionApi/UiInputAutofillAPI.js";
import ee from "../compositionApi/UiStyleHideAPI.js";
import { getTranslatedText as y } from "../../ATranslation/compositionAPI/UtilsAPI.js";
import b from "../../directives/AOnHooks.js";
import "../../AIcon/Icons/Close.js";
import x from "../mixins/UiMixinProps.js";
import { getFloatingProps as S } from "../../compositionAPI/AFloatingAPI.js";
import { getPropDefault as C } from "../../plugins/AComponentsPlugin.js";
import { isPlainObject as w, isValidDate as T } from "./utils/index.js";
import { transformDate as E } from "./utils/transform.js";
import { Teleport as D, computed as O, h as k, ref as A, toRef as j, watch as M, withDirectives as N } from "vue";
// src/ui/ADatepicker/ADatepicker.js
var P = {
	name: "ADatepicker",
	mixins: [x],
	inheritAttrs: !1,
	props: {
		alwaysTranslate: {
			type: Boolean,
			required: !1
		},
		appendToBody: {
			type: Boolean,
			default: () => C({
				componentName: "ADatepicker",
				propName: "appendToBody",
				defaultValue: !1
			})
		},
		class: {
			type: [String, Object],
			required: !1,
			default: () => C({
				componentName: "ADatepicker",
				propName: "class"
			})
		},
		clearable: {
			type: Boolean,
			default: () => C({
				componentName: "ADatepicker",
				propName: "clearable",
				defaultValue: !0
			})
		},
		confirm: {
			type: Boolean,
			default: () => C({
				componentName: "ADatepicker",
				propName: "confirm",
				defaultValue: !1
			})
		},
		confirmText: {
			type: String,
			default: () => C({
				componentName: "ADatepicker",
				propName: "confirmText",
				defaultValue: "OK"
			})
		},
		dateFormat: {
			type: String,
			default: () => C({
				componentName: "ADatepicker",
				propName: "dateFormat"
			})
		},
		disabled: {
			type: Boolean,
			default: !1
		},
		locale: {
			type: String,
			required: !1,
			default: void 0
		},
		editable: {
			type: Boolean,
			default: () => C({
				componentName: "ADatepicker",
				propName: "editable",
				defaultValue: !0
			})
		},
		errorIcon: {
			type: [String, Object],
			required: !1,
			default: void 0
		},
		excludeRenderAttributes: {
			type: Array,
			required: !1,
			default: () => []
		},
		firstDayOfWeek: {
			type: Number,
			required: !1,
			default: () => C({
				componentName: "ADatepicker",
				propName: "firstDayOfWeek",
				defaultValue: 1
			}),
			validator: (e) => e >= 1 && e <= 7
		},
		focusStartDate: {
			type: Boolean,
			default: () => C({
				componentName: "ADatepicker",
				propName: "focusStartDate",
				defaultValue: !1
			})
		},
		format: {
			type: [String, Object],
			required: !1,
			default: () => C({
				componentName: "ADatepicker",
				propName: "format"
			})
		},
		formatSave: {
			type: String,
			required: !1,
			default: () => C({
				componentName: "ADatepicker",
				propName: "formatSave"
			})
		},
		iconDay: {
			type: [Number, String],
			default: () => C({
				componentName: "ADatepicker",
				propName: "iconDay"
			})
		},
		inputAttr: {
			type: Object,
			required: !1,
			default: () => C({
				componentName: "ADatepicker",
				propName: "inputAttr",
				defaultValue: {}
			})
		},
		inputClass: {
			type: [
				String,
				Number,
				Boolean,
				Array,
				Object,
				Date,
				Function,
				Symbol
			],
			default: () => C({
				componentName: "ADatepicker",
				propName: "inputClass",
				defaultValue: "a_datepicker__input"
			})
		},
		inputName: {
			type: String,
			default: () => C({
				componentName: "ADatepicker",
				propName: "inputName",
				defaultValue: "date"
			})
		},
		isLabelFloat: {
			type: Boolean,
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
			type: String,
			required: !1,
			default: void 0
		},
		maxDate: {
			type: [String, Date],
			required: !1,
			default: () => C({
				componentName: "ADatepicker",
				propName: "maxDate"
			})
		},
		minDate: {
			type: [String, Date],
			required: !1,
			default: () => C({
				componentName: "ADatepicker",
				propName: "minDate"
			})
		},
		minuteStep: {
			type: Number,
			required: !1,
			default: () => C({
				componentName: "ADatepicker",
				propName: "minuteStep",
				defaultValue: 0
			}),
			validator: (e) => e >= 0 && e <= 60
		},
		timePrecision: {
			type: String,
			required: !1,
			default: () => C({
				componentName: "ADatepicker",
				propName: "timePrecision",
				defaultValue: "minute"
			}),
			validator: (e) => [
				"hour",
				"minute",
				"second"
			].indexOf(e) !== -1
		},
		modelValue: {
			type: [
				String,
				Number,
				Boolean,
				Array,
				Object,
				Date,
				Function,
				Symbol
			],
			default: void 0
		},
		placeholder: {
			type: String,
			default: () => C({
				componentName: "ADatepicker",
				propName: "placeholder"
			})
		},
		placeholdersDefault: {
			type: Object,
			required: !1,
			default: () => C({
				componentName: "ADatepicker",
				propName: "placeholdersDefault",
				defaultValue: {
					date: "_A_DATEPICKER_PLACEHOLDER_DATE_",
					dateRange: "_A_DATEPICKER_PLACEHOLDER_DATE_RANGE_",
					timeHour: "_A_DATEPICKER_PLACEHOLDER_TIME_HOUR_",
					timeMinute: "_A_DATEPICKER_PLACEHOLDER_TIME_MINUTE_",
					timeSecond: "_A_DATEPICKER_PLACEHOLDER_TIME_SECOND_",
					datetimeHour: "_A_DATEPICKER_PLACEHOLDER_DATETIME_HOUR_",
					datetimeMinute: "_A_DATEPICKER_PLACEHOLDER_DATETIME_MINUTE_",
					datetimeSecond: "_A_DATEPICKER_PLACEHOLDER_DATETIME_SECOND_"
				}
			})
		},
		...S({ componentName: "ADatepicker" }),
		popupStyle: {
			type: Object,
			required: !1,
			default: () => C({
				componentName: "ADatepicker",
				propName: "popupStyle",
				defaultValue: {}
			})
		},
		range: {
			type: Boolean,
			default: () => C({
				componentName: "ADatepicker",
				propName: "range",
				defaultValue: !1
			})
		},
		rangeSeparator: {
			type: String,
			default: () => C({
				componentName: "ADatepicker",
				propName: "rangeSeparator",
				defaultValue: "~"
			})
		},
		readonly: {
			type: Boolean,
			required: !1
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
		readonlyDefault: {
			type: String,
			required: !1,
			default: () => C({
				componentName: "ADatepicker",
				propName: "readonlyDefault",
				defaultValue: ""
			})
		},
		shortcuts: {
			type: [Boolean, Array],
			default: () => C({
				componentName: "ADatepicker",
				propName: "shortcuts",
				defaultValue: !0
			})
		},
		startDate: {
			type: [String, Date],
			required: !1,
			default: () => C({
				componentName: "ADatepicker",
				propName: "startDate"
			})
		},
		type: {
			type: String,
			default: () => C({
				componentName: "ADatepicker",
				propName: "type",
				defaultValue: "date"
			}),
			validator: (e) => [
				"date",
				"datetime",
				"month",
				"year",
				"time"
			].indexOf(e) !== -1
		},
		valueType: {
			default: () => C({
				componentName: "ADatepicker",
				propName: "valueType",
				defaultValue: "format"
			}),
			validator: function(e) {
				return [
					"timestamp",
					"format",
					"date"
				].indexOf(e) !== -1 || w(e);
			}
		},
		width: {
			type: [String, Number],
			default: () => C({
				componentName: "ADatepicker",
				propName: "width",
				defaultValue: null
			})
		}
	},
	emits: [
		"blur",
		"change",
		"clear",
		"confirm",
		"focus",
		"input",
		"inputError",
		"changeCalendarMonth",
		"changeCalendarYear"
	],
	setup(e, t) {
		let n = j(e, "modelValue"), r = A(!1), { formatLocal: i, formatSaveLocal: a } = h(e), { attributesToExcludeFromRender: o } = g(e), { calendarRef: s, calendarPanelRef: c, calendarPanel2Ref: b, focusByCloseRef: x, inputRef: S } = m(), { componentStyleHide: C } = ee(e), { ariaDescribedbyLocal: w, changeModel: T, clearModel: E, errorsId: D, helpTextId: k, htmlIdLocal: N, isErrors: P, isModel: F, labelDescriptionId: I, onBlur: L, onFocus: R, isLabelFloatLocal: z, isLabelInset: B } = _(e, t), { isAutofill: V } = v({ inputRef: S }), H = O(() => !!(P.value && e.errorIcon)), { currentLanguage: U } = d(), { closePopover: W, destroyPopover: G, initCalendar: K, openPopoverWithFloatingUi: q, popupVisible: J, setCloseFocus: Y } = p(e, {
			calendarRef: s,
			focusByCloseRef: x,
			inputRef: S
		}), { ariaExpandedForCalendar: X, ariaHiddenForCalendar: Z, idForCalendar: te, idForPanel: Q, idsForPanelRange: ne, innerType: re, widthLocal: ie } = l(e, {
			currentLanguage: U,
			popupVisible: J
		}), { clearDate: ae, confirmDate: oe, currentValue: se, emitDate: ce, handleChange: le, handleInput: ue, handleKeydown: de, initCurrentValue: fe, onModelValueChange: pe, parse: me, selectDate: he, rangeHover: ge, rangeTarget: _e, selectRangeDate: ve, selectRangeTime: ye, selectTime: be, stringify: xe, text: $, updateDate: Se, userInput: Ce } = u(e, t, {
			calendarPanelRef: c,
			changeModel: T,
			closePopover: W,
			formatLocal: i,
			formatSaveLocal: a,
			initCalendar: K,
			setCloseFocus: Y
		}), we = O(() => y({ placeholder: "_A_DATEPICKER_DIALOG_LABEL_" })), { innerPlaceholder: Te } = f(e, {
			isInputFocused: r,
			isLabelFloatLocal: z,
			text: $
		});
		return fe(), M(n, pe, { immediate: !0 }), {
			isLabelFloatLocal: z,
			isLabelInset: B,
			ariaDescribedbyLocal: w,
			ariaExpandedForCalendar: X,
			ariaHiddenForCalendar: Z,
			attributesToExcludeFromRender: o,
			blur: () => {
				S.value && S.value.blur();
			},
			calendarPanel2Ref: b,
			calendarPanelRef: c,
			calendarRef: s,
			changeModel: T,
			clearDate: ae,
			clearModel: E,
			parse: me,
			closePopover: W,
			componentStyleHide: C,
			confirmDate: oe,
			stringify: xe,
			currentLanguage: U,
			currentValue: se,
			destroyPopover: G,
			emitDate: ce,
			errorsId: D,
			hasErrorIcon: H,
			text: $,
			focusByCloseRef: x,
			formatLocal: i,
			handleChange: le,
			handleInput: ue,
			handleKeydown: de,
			helpTextId: k,
			htmlIdLocal: N,
			idForCalendar: te,
			idForPanel: Q,
			idsForPanelRange: ne,
			initCalendar: K,
			isInputFocused: r,
			innerPlaceholder: Te,
			innerType: re,
			inputRef: S,
			isAutofill: V,
			isErrors: P,
			isModel: F,
			labelDescriptionId: I,
			onBlur: L,
			onFocus: R,
			openPopoverWithFloatingUi: q,
			popupVisible: J,
			selectDate: he,
			rangeHover: ge,
			rangeTarget: _e,
			selectRangeDate: ve,
			selectRangeTime: ye,
			selectTime: be,
			dialogLabel: we,
			setCloseFocus: Y,
			updateDate: Se,
			userInput: Ce,
			widthLocal: ie
		};
	},
	computed: {
		rangePanelValue() {
			return this.currentValue?.[this.rangeTarget] || this.currentValue?.[0] || null;
		},
		transform() {
			let e = this.valueType;
			return w(e) ? {
				...E.date,
				...e
			} : e === "format" ? {
				value2date: this.parse.bind(this),
				date2value: this.stringify.bind(this)
			} : E[e] || E.date;
		},
		showClearIcon() {
			return !this.disabled && this.clearable && this.text;
		},
		innerShortcuts() {
			if (Array.isArray(this.shortcuts)) return this.shortcuts;
			if (this.shortcuts === !1) return [];
			let e = this.currentLanguage.pickers;
			return [
				{
					text: e[0],
					onClick(e) {
						e.currentValue = [/* @__PURE__ */ new Date(), new Date(Date.now() + 6048e5)], e.updateDate(!0);
					}
				},
				{
					text: e[1],
					onClick(e) {
						e.currentValue = [/* @__PURE__ */ new Date(), new Date(Date.now() + 2592e6)], e.updateDate(!0);
					}
				},
				{
					text: e[2],
					onClick(e) {
						e.currentValue = [/* @__PURE__ */ new Date(Date.now() - 6048e5), /* @__PURE__ */ new Date()], e.updateDate(!0);
					}
				},
				{
					text: e[3],
					onClick(e) {
						e.currentValue = [/* @__PURE__ */ new Date(Date.now() - 2592e6), /* @__PURE__ */ new Date()], e.updateDate(!0);
					}
				}
			];
		},
		innerDateFormat() {
			return this.dateFormat ? this.dateFormat : typeof this.formatLocal == "string" ? this.innerType === "date" ? this.formatLocal : this.formatLocal.replace(/[Hh]+.*[msSaAZ]|\[.*?\]/g, "").trim() || "YYYY-MM-DD" : "YYYY-MM-DD";
		}
	},
	watch: { popupVisible(e) {
		e ? (this.rangeTarget = 0, this.rangeHover = void 0, this.initCalendar()) : (this.userInput = null, this.blur());
	} },
	methods: {
		setRangeHover(e) {
			this.rangeHover = e;
		},
		isValidValue(e) {
			let { value2date: t } = this.transform;
			return T(t(e));
		},
		isValidRangeValue(e) {
			let { value2date: t } = this.transform;
			return Array.isArray(e) && e.length === 2 && this.isValidValue(e[0]) && this.isValidValue(e[1]) && t(e[1]).getTime() >= t(e[0]).getTime();
		},
		selectRange(e) {
			typeof e.onClick == "function" ? e.onClick(this) !== !1 && this.closePopover() : (this.currentValue = [new Date(e.start), new Date(e.end)], this.updateDate(!0), this.closePopover());
		},
		handleBlur(e) {
			this.isInputFocused = !1, this.$emit("blur", e);
		},
		handleFocus(e) {
			this.isInputFocused = !0, this.initCalendar(), this.$emit("focus", e);
		}
	},
	render() {
		return this.isRender ? this.readonly ? k(a, {
			...this.$attrs,
			valueParentClass: this.readonlyValueParentClass,
			id: this.htmlIdLocal,
			alwaysTranslate: this.alwaysTranslate,
			class: this.class,
			excludeRenderAttributes: this.excludeRenderAttributes,
			extra: this.extra,
			helpText: this.helpText,
			hideHelpTextWithoutTranslation: this.hideHelpTextWithoutTranslation,
			label: this.label,
			labelClass: this.labelClass,
			labelScreenReader: this.labelScreenReader,
			modelValue: this.text,
			readonlyDefault: this.readonlyDefault,
			required: this.required,
			style: this.componentStyleHide,
			type: this.type
		}) : k("div", {
			...this.$attrs,
			class: [this.class, "a_form_element__container"],
			style: this.componentStyleHide,
			...this.attributesToExcludeFromRender
		}, [k("div", { class: ["a_form_element__parent a_datepicker__parent", {
			a_form_element__parent_float: this.isLabelFloatLocal,
			a_form_element__parent_inset: this.isLabelInset,
			a_form_element__parent_float_has_error_icon: this.hasErrorIcon,
			a_form_element__parent_not_empty: this.isModel || this.isAutofill
		}] }, [
			this.label && k(s, {
				id: this.htmlIdLocal,
				alwaysTranslate: this.alwaysTranslate,
				extra: this.extra,
				label: this.label,
				labelClass: this.labelClass,
				labelScreenReader: this.labelScreenReader,
				required: this.required,
				type: this.type,
				isLabelFloat: this.isLabelFloatLocal,
				isError: this.isErrors
			}),
			k(i, {
				hideWithoutTranslation: this.hideLabelDescriptionWithoutTranslation,
				id: this.labelDescriptionId,
				alwaysTranslate: this.alwaysTranslate,
				html: this.labelDescription,
				extra: this.extra,
				isLabelFloat: this.isLabelFloatLocal
			}),
			k("div", { class: "a_form_element" }, [this.hasErrorIcon ? k(o, {
				icon: this.errorIcon,
				class: "a_input__icon_error a_datepicker__error_icon"
			}) : "", k("div", {
				class: ["a_datepicker", {
					a_datepicker_range_mode: this.range,
					a_datepicker_has_error_icon: this.hasErrorIcon,
					disabled: this.disabled
				}],
				style: { width: this.widthLocal },
				onMousedown: this.initCalendar,
				onTouchstart: this.initCalendar
			}, [
				k("div", { class: "a_datepicker__input_wrapper" }, [
					k("input", {
						ref: "inputRef",
						id: this.htmlIdLocal,
						class: [
							"a_form_control a_datepicker__input",
							this.inputClass,
							{ a_form_control_invalid: this.isErrors }
						],
						name: this.inputName,
						type: "text",
						autocomplete: "off",
						disabled: this.disabled,
						readonly: !this.editable,
						value: this.text,
						placeholder: this.innerPlaceholder,
						"aria-haspopup": "dialog",
						"aria-expanded": this.popupVisible ? "true" : "false",
						"aria-controls": this.popupVisible ? this.idForCalendar : void 0,
						"aria-describedby": this.ariaDescribedbyLocal,
						"aria-invalid": this.isErrors ? "true" : "false",
						"aria-required": this.required ? "true" : void 0,
						...this.inputAttr,
						onKeydown: this.handleKeydown,
						onFocus: this.handleFocus,
						onBlur: this.handleBlur,
						onInput: this.handleInput,
						onChange: this.handleChange
					}),
					this.showClearIcon && k("span", {
						class: "a_datepicker__input_wrapper__append a_datepicker__input_wrapper__clear_wrapper",
						"aria-hidden": !0,
						onMousedown: this.clearDate
					}, [k(o, {
						class: "a_datepicker__input__clear_icon",
						icon: "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"16\" height=\"16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.75\" stroke-linecap=\"round\" viewBox=\"0 0 16 16\" aria-hidden=\"true\">\n  <path d=\"M3.5 3.5l9 9M12.5 3.5l-9 9\"/>\n</svg>"
					})]),
					k("span", { class: "a_datepicker__input_wrapper__append" }, [k(t)])
				]),
				k(D, { to: "body" }, [this.popupVisible && N(k("div", {
					ref: "calendarRef",
					id: this.idForCalendar,
					class: "a_datepicker__popup",
					role: "dialog",
					"aria-label": this.dialogLabel,
					style: this.popupStyle
				}, [
					!!(this.range && this.innerShortcuts.length) && k("div", { class: "a_datepicker__shortcuts_wrapper" }, [this.innerShortcuts.map((e, t) => k("button", {
						key: t,
						class: "a_datepicker__shortcuts_wrapper__shortcuts",
						type: "button",
						onClick: () => this.selectRange(e)
					}, [k(c, {
						tag: "span",
						text: e.text
					})]))]),
					this.range ? k("div", { class: "a_datepicker__range_wrapper" }, [[0, 1].map((t) => k(e, {
						ref: t === 0 ? "calendarPanelRef" : "calendarPanel2Ref",
						id: this.idsForPanelRange[t],
						currentLanguage: this.currentLanguage,
						dateFormat: this.innerDateFormat,
						locale: this.locale,
						firstDayOfWeek: this.firstDayOfWeek,
						focusStartDate: this.focusStartDate,
						index: t,
						maxDate: this.maxDate,
						minDate: this.minDate,
						minuteStep: this.minuteStep,
						range: this.currentValue,
						rangeHover: this.rangeHover,
						startDate: this.startDate,
						timePrecision: this.timePrecision,
						style: t === 0 ? "box-shadow: 1px 0 rgba(0, 0, 0, .1);" : void 0,
						type: this.innerType,
						value: this.rangePanelValue,
						visible: this.popupVisible,
						onSelectDate: this.selectRangeDate,
						onSelectTime: this.selectRangeTime,
						onHoverDate: this.setRangeHover,
						onClosePopup: this.closePopover
					}))]) : k(e, {
						ref: "calendarPanelRef",
						id: this.idForPanel,
						currentLanguage: this.currentLanguage,
						dateFormat: this.innerDateFormat,
						locale: this.locale,
						firstDayOfWeek: this.firstDayOfWeek,
						focusStartDate: this.focusStartDate,
						index: -1,
						maxDate: this.maxDate,
						minDate: this.minDate,
						minuteStep: this.minuteStep,
						startDate: this.startDate,
						timePrecision: this.timePrecision,
						type: this.innerType,
						value: this.currentValue,
						visible: this.popupVisible,
						onSelectDate: this.selectDate,
						onSelectTime: this.selectTime,
						onClosePopup: this.closePopover
					}),
					this.confirm && k("div", { class: "a_datepicker__footer" }, [k("button", {
						class: "a_datepicker__footer__btn a_datepicker__footer__btn_confirm",
						type: "button",
						onClick: this.confirmDate
					}, this.confirmText)])
				]), [[b, { mounted: this.openPopoverWithFloatingUi }]])]),
				k("div", {
					ref: "focusByCloseRef",
					"aria-hidden": !0,
					tabindex: -1
				})
			])]),
			k(r, {
				hideWithoutTranslation: this.hideHelpTextWithoutTranslation,
				id: this.helpTextId,
				alwaysTranslate: this.alwaysTranslate,
				html: this.helpText,
				extra: this.extra
			}),
			this.isErrors && k(n, {
				id: this.errorsId,
				alwaysTranslate: this.alwaysTranslate,
				errors: this.errors,
				errorsClass: this.errorsClass
			})
		])]) : null;
	}
};
export { P as default };
