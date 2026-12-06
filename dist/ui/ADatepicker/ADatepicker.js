import e from "../../AIcon/AIcon.js";
import { getTranslatedText as t } from "../../ATranslation/compositionAPI/UtilsAPI.js";
import { getPropDefault as n } from "../../plugins/AComponentsPlugin.js";
import r from "../../directives/AOnHooks.js";
import i from "../../const/placements.js";
import a from "../compositionApi/UIExcludeRenderAttributesAPI.js";
import o from "../../AIcon/Icons/Close.js";
import s from "../AErrorsText/AErrorsText.js";
import c from "../AFormHelpText/AFormHelpText.js";
import l from "../AFormLabelDescription/AFormLabelDescription.js";
import u from "../ALabel/ALabel.js";
import d from "../AFormReadonly/AFormReadonly.js";
import f from "../compositionApi/UiAPI.js";
import p from "../compositionApi/UiInputAutofillAPI.js";
import m from "../compositionApi/UiStyleHideAPI.js";
import { isPlainObject as h, isValidDate as g } from "./utils/index.js";
import _ from "./ADatepickerCalendarPanel/ADatepickerCalendarPanel.js";
import v from "./ADatepickerIcon/ADatepickerIcon.js";
import y from "./compositionAPI/AttributesAPI.js";
import ee from "./compositionAPI/EventsAPI.js";
import te from "./compositionAPI/LanguagesAPI.js";
import b from "./compositionAPI/PlaceholderAPI.js";
import x from "./compositionAPI/PopoverAPI.js";
import S from "./compositionAPI/RefsAPI.js";
import C from "./compositionAPI/TypeAPI.js";
import w from "../mixins/UiMixinProps.js";
import { transformDate as T } from "./utils/transform.js";
import { Teleport as E, computed as D, h as O, ref as k, toRef as A, watch as j, withDirectives as M } from "vue";
//#region src/ui/ADatepicker/ADatepicker.js
var N = {
	name: "ADatepicker",
	mixins: [w],
	inheritAttrs: !1,
	props: {
		alwaysTranslate: {
			type: Boolean,
			required: !1
		},
		appendToBody: {
			type: Boolean,
			default: () => n({
				componentName: "ADatepicker",
				propName: "appendToBody",
				defaultValue: !1
			})
		},
		class: {
			type: [String, Object],
			required: !1,
			default: () => n({
				componentName: "ADatepicker",
				propName: "class"
			})
		},
		clearable: {
			type: Boolean,
			default: () => n({
				componentName: "ADatepicker",
				propName: "clearable",
				defaultValue: !0
			})
		},
		confirm: {
			type: Boolean,
			default: () => n({
				componentName: "ADatepicker",
				propName: "confirm",
				defaultValue: !1
			})
		},
		confirmText: {
			type: String,
			default: () => n({
				componentName: "ADatepicker",
				propName: "confirmText",
				defaultValue: "OK"
			})
		},
		dateFormat: {
			type: String,
			default: () => n({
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
			default: () => n({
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
			default: () => n({
				componentName: "ADatepicker",
				propName: "firstDayOfWeek",
				defaultValue: 1
			}),
			validator: (e) => e >= 1 && e <= 7
		},
		focusStartDate: {
			type: Boolean,
			default: () => n({
				componentName: "ADatepicker",
				propName: "focusStartDate",
				defaultValue: !1
			})
		},
		format: {
			type: [String, Object],
			required: !1,
			default: () => n({
				componentName: "ADatepicker",
				propName: "format"
			})
		},
		formatSave: {
			type: String,
			required: !1,
			default: () => n({
				componentName: "ADatepicker",
				propName: "formatSave"
			})
		},
		iconDay: {
			type: [Number, String],
			default: () => n({
				componentName: "ADatepicker",
				propName: "iconDay"
			})
		},
		inputAttr: {
			type: Object,
			required: !1,
			default: () => n({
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
			default: () => n({
				componentName: "ADatepicker",
				propName: "inputClass",
				defaultValue: "a_datepicker__input"
			})
		},
		inputName: {
			type: String,
			default: () => n({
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
			default: () => n({
				componentName: "ADatepicker",
				propName: "maxDate"
			})
		},
		minDate: {
			type: [String, Date],
			required: !1,
			default: () => n({
				componentName: "ADatepicker",
				propName: "minDate"
			})
		},
		minuteStep: {
			type: Number,
			required: !1,
			default: () => n({
				componentName: "ADatepicker",
				propName: "minuteStep",
				defaultValue: 0
			}),
			validator: (e) => e >= 0 && e <= 60
		},
		timePrecision: {
			type: String,
			required: !1,
			default: () => n({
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
			default: () => n({
				componentName: "ADatepicker",
				propName: "placeholder"
			})
		},
		placeholdersDefault: {
			type: Object,
			required: !1,
			default: () => n({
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
		isCloseByButtonInvisibleInViewport: {
			type: Boolean,
			required: !1,
			default: () => n({
				componentName: "ADatepicker",
				propName: "isCloseByButtonInvisibleInViewport",
				defaultValue: !0
			})
		},
		placement: {
			type: String,
			required: !1,
			default: () => n({
				componentName: "ADatepicker",
				propName: "placement",
				defaultValue: "bottom-start"
			}),
			validator: (e) => i.indexOf(e) !== -1
		},
		popupStyle: {
			type: Object,
			required: !1,
			default: () => n({
				componentName: "ADatepicker",
				propName: "popupStyle",
				defaultValue: {}
			})
		},
		range: {
			type: Boolean,
			default: () => n({
				componentName: "ADatepicker",
				propName: "range",
				defaultValue: !1
			})
		},
		rangeSeparator: {
			type: String,
			default: () => n({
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
			default: () => n({
				componentName: "ADatepicker",
				propName: "readonlyDefault",
				defaultValue: ""
			})
		},
		shortcuts: {
			type: [Boolean, Array],
			default: () => n({
				componentName: "ADatepicker",
				propName: "shortcuts",
				defaultValue: !0
			})
		},
		startDate: {
			type: [String, Date],
			required: !1,
			default: () => n({
				componentName: "ADatepicker",
				propName: "startDate"
			})
		},
		type: {
			type: String,
			default: () => n({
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
			default: () => n({
				componentName: "ADatepicker",
				propName: "valueType",
				defaultValue: "format"
			}),
			validator: function(e) {
				return [
					"timestamp",
					"format",
					"date"
				].indexOf(e) !== -1 || h(e);
			}
		},
		width: {
			type: [String, Number],
			default: () => n({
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
	setup(e, n) {
		let r = A(e, "modelValue"), i = k(!1), { formatLocal: o, formatSaveLocal: s } = C(e), { attributesToExcludeFromRender: c } = a(e), { calendarRef: l, calendarPanelRef: u, calendarPanel2Ref: d, focusByCloseRef: h, inputRef: g } = S(), { componentStyleHide: _ } = m(e), { ariaDescribedbyLocal: v, changeModel: w, clearModel: T, errorsId: E, helpTextId: O, htmlIdLocal: M, isErrors: N, isModel: P, labelDescriptionId: F, onBlur: I, onFocus: L, isLabelFloatLocal: R, isLabelInset: z } = f(e, n), { isAutofill: B } = p({ inputRef: g }), V = D(() => !!(N.value && e.errorIcon)), { currentLanguage: H } = te(), { closePopover: U, destroyPopover: W, initCalendar: G, openPopoverWithFloatingUi: K, popupVisible: q, setCloseFocus: J } = x(e, {
			calendarRef: l,
			focusByCloseRef: h,
			inputRef: g
		}), { ariaExpandedForCalendar: Y, ariaHiddenForCalendar: X, idForCalendar: Z, idForPanel: Q, idsForPanelRange: ne, innerType: re, widthLocal: ie } = y(e, {
			currentLanguage: H,
			popupVisible: q
		}), { clearDate: ae, confirmDate: oe, currentValue: se, emitDate: ce, handleChange: le, handleInput: ue, handleKeydown: de, initCurrentValue: fe, onModelValueChange: pe, parse: me, selectDate: he, selectEndDate: ge, selectEndTime: _e, selectStartDate: ve, selectStartTime: ye, selectTime: be, stringify: xe, text: $, updateDate: Se, userInput: Ce } = ee(e, n, {
			calendarPanelRef: u,
			changeModel: w,
			closePopover: U,
			formatLocal: o,
			formatSaveLocal: s,
			initCalendar: G,
			setCloseFocus: J
		}), we = D(() => t({ placeholder: "_A_DATEPICKER_DIALOG_LABEL_" })), { innerPlaceholder: Te } = b(e, {
			isInputFocused: i,
			isLabelFloatLocal: R,
			text: $
		});
		return fe(), j(r, pe, { immediate: !0 }), {
			isLabelFloatLocal: R,
			isLabelInset: z,
			ariaDescribedbyLocal: v,
			ariaExpandedForCalendar: Y,
			ariaHiddenForCalendar: X,
			attributesToExcludeFromRender: c,
			blur: () => {
				g.value && g.value.blur();
			},
			calendarPanel2Ref: d,
			calendarPanelRef: u,
			calendarRef: l,
			changeModel: w,
			clearDate: ae,
			clearModel: T,
			parse: me,
			closePopover: U,
			componentStyleHide: _,
			confirmDate: oe,
			stringify: xe,
			currentLanguage: H,
			currentValue: se,
			destroyPopover: W,
			emitDate: ce,
			errorsId: E,
			hasErrorIcon: V,
			text: $,
			focusByCloseRef: h,
			formatLocal: o,
			handleChange: le,
			handleInput: ue,
			handleKeydown: de,
			helpTextId: O,
			htmlIdLocal: M,
			idForCalendar: Z,
			idForPanel: Q,
			idsForPanelRange: ne,
			initCalendar: G,
			isInputFocused: i,
			innerPlaceholder: Te,
			innerType: re,
			inputRef: g,
			isAutofill: B,
			isErrors: N,
			isModel: P,
			labelDescriptionId: F,
			onBlur: I,
			onFocus: L,
			openPopoverWithFloatingUi: K,
			popupVisible: q,
			selectDate: he,
			selectEndDate: ge,
			selectEndTime: _e,
			selectStartDate: ve,
			selectStartTime: ye,
			selectTime: be,
			dialogLabel: we,
			setCloseFocus: J,
			updateDate: Se,
			userInput: Ce,
			widthLocal: ie
		};
	},
	computed: {
		transform() {
			let e = this.valueType;
			return h(e) ? {
				...T.date,
				...e
			} : e === "format" ? {
				value2date: this.parse.bind(this),
				date2value: this.stringify.bind(this)
			} : T[e] || T.date;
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
		e ? this.initCalendar() : (this.userInput = null, this.blur());
	} },
	methods: {
		isValidValue(e) {
			let { value2date: t } = this.transform;
			return g(t(e));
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
		return this.isRender ? this.readonly ? O(d, {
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
		}) : O("div", {
			...this.$attrs,
			class: [this.class, "a_form_element__container"],
			style: this.componentStyleHide,
			...this.attributesToExcludeFromRender
		}, [O("div", { class: ["a_form_element__parent a_datepicker__parent", {
			a_form_element__parent_float: this.isLabelFloatLocal,
			a_form_element__parent_inset: this.isLabelInset,
			a_form_element__parent_float_has_error_icon: this.hasErrorIcon,
			a_form_element__parent_not_empty: this.isModel || this.isAutofill
		}] }, [
			this.label && O(u, {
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
			O(l, {
				hideWithoutTranslation: this.hideLabelDescriptionWithoutTranslation,
				id: this.labelDescriptionId,
				alwaysTranslate: this.alwaysTranslate,
				html: this.labelDescription,
				extra: this.extra,
				isLabelFloat: this.isLabelFloatLocal
			}),
			O("div", { class: "a_form_element" }, [this.hasErrorIcon ? O(e, {
				icon: this.errorIcon,
				class: "a_input__icon_error a_datepicker__error_icon"
			}) : "", O("div", {
				class: ["a_datepicker", {
					a_datepicker_range_mode: this.range,
					a_datepicker_has_error_icon: this.hasErrorIcon,
					disabled: this.disabled
				}],
				style: { width: this.widthLocal },
				onMousedown: this.initCalendar,
				onTouchstart: this.initCalendar
			}, [
				O("div", { class: "a_datepicker__input_wrapper" }, [
					O("input", {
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
					this.showClearIcon && O("span", {
						class: "a_datepicker__input_wrapper__append a_datepicker__input_wrapper__clear_wrapper",
						"aria-hidden": !0,
						onMousedown: this.clearDate
					}, [O(e, {
						class: "a_datepicker__input__clear_icon",
						icon: o
					})]),
					O("span", { class: "a_datepicker__input_wrapper__append" }, [O(v)])
				]),
				O(E, { to: "body" }, [this.popupVisible && M(O("div", {
					ref: "calendarRef",
					id: this.idForCalendar,
					class: "a_datepicker__popup",
					role: "dialog",
					"aria-label": this.dialogLabel,
					style: this.popupStyle
				}, [
					!!(this.range && this.innerShortcuts.length) && O("div", { class: "a_datepicker__shortcuts_wrapper" }, [this.innerShortcuts.map((e, t) => O("button", {
						key: t,
						class: "a_datepicker__shortcuts_wrapper__shortcuts",
						type: "button",
						onClick: () => this.selectRange(e)
					}, e.text))]),
					this.range ? O("div", { class: "a_datepicker__range_wrapper" }, [O(_, {
						ref: "calendarPanelRef",
						id: this.idsForPanelRange[0],
						currentLanguage: this.currentLanguage,
						dateFormat: this.innerDateFormat,
						locale: this.locale,
						endAt: this.currentValue[1],
						firstDayOfWeek: this.firstDayOfWeek,
						focusStartDate: this.focusStartDate,
						index: 0,
						maxDate: this.maxDate,
						minDate: this.minDate,
						minuteStep: this.minuteStep,
						startAt: null,
						startDate: this.startDate,
						timePrecision: this.timePrecision,
						style: "box-shadow: 1px 0 rgba(0, 0, 0, .1);",
						type: this.innerType,
						value: this.currentValue[0],
						visible: this.popupVisible,
						onSelectDate: this.selectStartDate,
						onSelectTime: this.selectStartTime,
						onClosePopup: this.closePopover
					}), O(_, {
						ref: "calendarPanel2Ref",
						id: this.idsForPanelRange[1],
						currentLanguage: this.currentLanguage,
						dateFormat: this.innerDateFormat,
						locale: this.locale,
						endAt: null,
						firstDayOfWeek: this.firstDayOfWeek,
						index: 1,
						minuteStep: this.minuteStep,
						startAt: this.currentValue[0],
						startDate: this.currentValue[0],
						timePrecision: this.timePrecision,
						type: this.innerType,
						value: this.currentValue[1],
						visible: this.popupVisible,
						onSelectDate: this.selectEndDate,
						onSelectTime: this.selectEndTime,
						onClosePopup: this.closePopover
					})]) : O(_, {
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
					this.confirm && O("div", { class: "a_datepicker__footer" }, [O("button", {
						class: "a_datepicker__footer__btn a_datepicker__footer__btn_confirm",
						type: "button",
						onClick: this.confirmDate
					}, this.confirmText)])
				]), [[r, { mounted: this.openPopoverWithFloatingUi }]])]),
				O("div", {
					ref: "focusByCloseRef",
					"aria-hidden": !0,
					tabindex: -1
				})
			])]),
			O(c, {
				hideWithoutTranslation: this.hideHelpTextWithoutTranslation,
				id: this.helpTextId,
				alwaysTranslate: this.alwaysTranslate,
				html: this.helpText,
				extra: this.extra
			}),
			this.isErrors && O(s, {
				id: this.errorsId,
				alwaysTranslate: this.alwaysTranslate,
				errors: this.errors,
				errorsClass: this.errorsClass
			})
		])]) : null;
	}
};
//#endregion
export { N as default };
