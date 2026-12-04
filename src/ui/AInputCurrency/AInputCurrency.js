import {
  computed,
  h,
  toRef,
  watch,
  withDirectives,
} from "vue";

import AElement from "../../AElement/AElement";
import AErrorsText from "../AErrorsText/AErrorsText";
import AFormElementBtnClear from "../AFormElementBtnClear/AFormElementBtnClear";
import AFormHelpText from "../AFormHelpText/AFormHelpText";
import AFormLabelDescription from "../AFormLabelDescription/AFormLabelDescription";
import AFormReadonly from "../AFormReadonly/AFormReadonly";
import AIcon from "../../AIcon/AIcon";
import ALabel from "../ALabel/ALabel";

import IncreaseDecreaseAPI from "./compositionAPI/IncreaseDecreaseAPI";
import InputEventsAPI from "./compositionAPI/InputEventsAPI";
import ModelAPI from "./compositionAPI/ModelAPI";
import PlaceholderAPI from "../../ATranslation/compositionAPI/PlaceholderAPI";
import UIExcludeRenderAttributesAPI from "../compositionApi/UIExcludeRenderAttributesAPI";
import UiAPI from "../compositionApi/UiAPI";
import UiClearButtonAPI from "../compositionApi/UiClearButtonAPI";
import UiStyleHideAPI from "../compositionApi/UiStyleHideAPI";
import UtilsAPI from "./compositionAPI/UtilsAPI";
import VerifyAPI from "./compositionAPI/VerifyAPI";
import WidthAPI from "./compositionAPI/WidthAPI";

import ASafeHtml from "../../directives/ASafeHtml";
import {
  getPropDefault,
} from "../../plugins/AComponentsPlugin";
import {
  uniqueId,
} from "lodash-es";

const Dash = `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-dash" viewBox="0 0 16 16">
  <path d="M4 8a.5.5 0 0 1 .5-.5h7a.5.5 0 0 1 0 1h-7A.5.5 0 0 1 4 8"/>
</svg>`;
const Plus = `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-plus" viewBox="0 0 16 16">
  <path d="M8 4a.5.5 0 0 1 .5.5v3h3a.5.5 0 0 1 0 1h-3v3a.5.5 0 0 1-1 0v-3h-3a.5.5 0 0 1 0-1h3v-3A.5.5 0 0 1 8 4"/>
</svg>`;

export default {
  name: "AInputCurrency",
  inheritAttrs: false,
  props: {
    alwaysTranslate: {
      type: Boolean,
      required: false,
    },
    autocomplete: {
      type: String,
      required: false,
      default: undefined,
    },
    change: {
      type: Function,
      required: false,
      default: () => {},
    },
    clearButtonClass: {
      type: [String, Object],
      required: false,
      default: undefined,
    },
    controlsType: {
      type: String,
      required: false,
      default: () => getPropDefault({
        componentName: "AInputCurrency",
        propName: "controlsType",
        defaultValue: "none",
      }),
      validator: value => ["plus-minus", "arrows", "none"].indexOf(value) !== -1,
      // TODO: "arrows",
    },
    currencySymbol: {
      type: String,
      required: false,
      default: () => getPropDefault({ componentName: "AInputCurrency", propName: "currencySymbol", defaultValue: "€" }),
    },
    currencySymbolPosition: {
      type: String,
      required: false,
      default: () => getPropDefault({
        componentName: "AInputCurrency",
        propName: "currencySymbolPosition",
        defaultValue: "right",
      }),
      validator: value => ["right", "left"].indexOf(value) !== -1,
    },
    decimalDivider: {
      type: String,
      required: false,
      default: () => getPropDefault({ componentName: "AInputCurrency", propName: "decimalDivider", defaultValue: "," }),
      validator: (value, props) => {
        const thousandDivider = props?.thousandDivider;

        if (thousandDivider) {
          return [".", ","].indexOf(value) !== -1 && value !== thousandDivider;
        }

        return [".", ","].indexOf(value) !== -1;
      },
    },
    decimalPartLength: {
      type: Number,
      required: false,
      default: () => getPropDefault({
        componentName: "AInputCurrency",
        propName: "decimalPartLength",
        defaultValue: 2,
      }),
      validator: value => value >= 0,
    },
    dependencies: {
      type: [Array, Object],
      required: false,
      default: undefined,
    },
    disabled: {
      type: Boolean,
      required: false,
    },
    errors: {
      type: [String, Array],
      required: false,
      default: undefined,
    },
    errorIcon: {
      type: [String, Object],
      required: false,
      default: undefined,
    },
    errorsClass: {
      type: [String, Object],
      required: false,
      default: undefined,
    },
    excludeRenderAttributes: {
      type: Array,
      required: false,
      default: () => [],
    },
    extra: {
      type: Object,
      required: false,
      default: undefined,
    },
    hideHelpTextWithoutTranslation: {
      type: Boolean,
      required: false,
      default: false,
    },
    helpText: {
      type: String,
      required: false,
      default: undefined,
    },
    htmlId: {
      type: String,
      required: false,
      default: undefined,
    },
    iconPrepend: {
      type: String,
      required: false,
      default: () => getPropDefault({ componentName: "AInputCurrency", propName: "iconPrepend" }),
    },
    id: {
      type: [String, Number],
      required: false,
      default: () => uniqueId("a_input_currency_"),
    },
    idPrefix: {
      type: String,
      required: false,
      default: undefined,
    },
    inputAttributes: {
      type: Object,
      required: false,
      default: () => ({}),
    },
    inputClass: {
      type: [String, Object],
      required: false,
      default: undefined,
    },
    inputWidth: {
      type: [String, Number],
      required: false,
      default: () => getPropDefault({ componentName: "AInputCurrency", propName: "inputWidth", defaultValue: 200 }),
    },
    integerPartMaxLength: {
      type: Number,
      required: false,
      default: () => getPropDefault({
        componentName: "AInputCurrency",
        propName: "integerPartMaxLength",
        defaultValue: 15,
      }),
      validator: value => value > 0 && value <= 15,
    },
    isClearButton: {
      type: Boolean,
      required: false,
      default: true,
    },
    isHide: {
      type: Boolean,
      required: false,
    },
    isLabelFloat: {
      type: Boolean,
      required: false,
      default: undefined,
    },
    labelPosition: {
      type: String,
      required: false,
      default: undefined,
      validator: value => ["float", "inset", "top"].indexOf(value) !== -1,
    },
    isRender: {
      type: Boolean,
      required: false,
      default: true,
    },
    label: {
      type: [String, Number],
      required: false,
      default: undefined,
    },
    labelClass: {
      type: [String, Object],
      required: false,
      default: undefined,
    },
    hideLabelDescriptionWithoutTranslation: {
      type: Boolean,
      required: false,
      default: false,
    },
    labelDescription: {
      type: String,
      required: false,
      default: undefined,
    },
    labelScreenReader: {
      type: [String, Number],
      required: false,
      default: undefined,
    },
    max: {
      type: Number,
      required: false,
      default: () => getPropDefault({
        componentName: "AInputCurrency",
        propName: "max",
        defaultValue: 999999999999999,
      }),
      validator: value => value <= 999999999999999,
    },
    min: {
      type: Number,
      required: false,
      default: () => getPropDefault({ componentName: "AInputCurrency", propName: "min" }),
    },
    modelDependencies: {
      type: Object,
      required: false,
      default: () => ({}),
    },
    modelType: {
      type: String,
      required: false,
      default: "number",
      validator: value => ["number", "string"].indexOf(value) !== -1,
    },
    modelUndefined: {
      required: false,
      default: () => getPropDefault({ componentName: "AInputCurrency", propName: "modelUndefined" }),
    },
    skipRequiredModelInit: {
      type: Boolean,
      required: false,
    },
    modelValue: {
      type: [String, Number],
      required: false,
    },
    placeholder: {
      type: [String, Number, Object],
      required: false,
      default: () => getPropDefault({ componentName: "AInputCurrency", propName: "placeholder" }),
    },
    readonly: {
      type: Boolean,
      required: false,
    },
    readonlyValueParentClass: {
      type: [String, Object, Array],
      required: false,
      default: undefined,
    },
    readonlyDefault: {
      type: String,
      required: false,
      default: "",
    },
    required: {
      type: Boolean,
      required: false,
      default: false,
    },
    step: {
      type: Number,
      required: false,
      default: () => getPropDefault({ componentName: "AInputCurrency", propName: "step", defaultValue: 1 }),
      validator: value => value > 0,
    },
    thousandDivider: {
      type: String,
      required: false,
      default: () => getPropDefault({
        componentName: "AInputCurrency",
        propName: "thousandDivider",
        defaultValue: ".",
      }),
      validator: (value, props) => {
        if (value === "") {
          return true;
        }
        const decimalDivider = props?.decimalDivider;

        if (decimalDivider) {
          return [".", ",", " "].indexOf(value) !== -1 && value !== decimalDivider;
        }

        return [".", ",", " "].indexOf(value) !== -1;
      },
    },
    validationOnChange: {
      type: Boolean,
      required: false,
      default: false,
    },
  },
  emits: [
    "update:modelValue",
    "focus",
    "blur",
  ],
  setup(props, context) {
    const modelValue = toRef(props, "modelValue");
    const errorIcon = toRef(props, "errorIcon");

    const {
      attributesToExcludeFromRender,
    } = UIExcludeRenderAttributesAPI(props);

    const {
      componentStyleHide,
    } = UiStyleHideAPI(props);

    const {
      adjustFloatPartAndDivider,
      getCleanIntValue,
      normalizeValueFromModel,
    } = UtilsAPI(props);

    const {
      ariaDescribedbyLocal,
      changeModel,
      errorsId,
      helpTextId,
      htmlIdLocal,
      isErrors,
      isModel,
      labelDescriptionId,
      onBlur,
      onFocus,
      isLabelFloatLocal,
      isLabelInset,
    } = UiAPI(props, context);

    const {
      isClearButtonLocal,
    } = UiClearButtonAPI(props, {
      isModel,
    });

    const {
      placeholderAttributes,
    } = PlaceholderAPI(props);

    const {
      inputWidthStyleValue,
    } = WidthAPI(props);

    const {
      ensurePrecision,
    } = VerifyAPI(props);

    const {
      clearModel,
      displayValue,
      displayValueReadonly,
      initLocalVars,
      isInternalChange,
      localModel,
      modelNumber,
      modelUndefinedLocal,
      setCurrentValue,
    } = ModelAPI(props, {
      adjustFloatPartAndDivider,
      changeModel,
    });

    const {
      increase,
      decrease,
    } = IncreaseDecreaseAPI(props, {
      adjustFloatPartAndDivider,
      ensurePrecision,
      setCurrentValue,
      modelNumber,
    });

    const {
      handleInput,
      handleKeydown,
      handlePaste,
      initFirstCheck,
      inputRef,
      onBlurNumber,
      onFocusNumber,
    } = InputEventsAPI(props, {
      adjustFloatPartAndDivider,
      decrease,
      displayValue,
      getCleanIntValue,
      increase,
      modelNumber,
      modelUndefinedLocal,
      normalizeValueFromModel,
      onBlur,
      onFocus,
      setCurrentValue,
    });

    initLocalVars();
    initFirstCheck();
    watch(modelValue, newVal => {
      const isSameAsLocalModel = newVal === localModel.value;
      if (!isInternalChange.value || !isSameAsLocalModel) {
        localModel.value = newVal;
        handleInput(null, { value: newVal, updateOutside: true, triggerDetails: "modelChange" });
      }
      isInternalChange.value = false;
    });
    const hasErrorIcon = computed(() => !!(isErrors.value && errorIcon.value));

    return {
      isLabelFloatLocal,
      isLabelInset,
      ariaDescribedbyLocal,
      attributesToExcludeFromRender,
      clearModel,
      componentStyleHide,
      decrease,
      displayValue,
      displayValueReadonly,
      errorsId,
      hasErrorIcon,
      handleInput,
      handleKeydown,
      handlePaste,
      helpTextId,
      htmlIdLocal,
      increase,
      inputRef,
      inputWidthStyleValue,
      isClearButtonLocal,
      isErrors,
      isModel,
      labelDescriptionId,
      onBlurNumber,
      onFocusNumber,
      placeholderAttributes,
    };
  },
  render() {
    if (!this.isRender) {
      return null;
    }

    if (this.readonly) {
      return h(AFormReadonly, {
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
        modelValue: this.displayValueReadonly,
        readonlyDefault: this.readonlyDefault,
        required: this.required,
        style: this.componentStyleHide,
        type: "currency",
      });
    }

    return h("div", {
      ...this.$attrs,
      style: this.componentStyleHide,
      type: undefined,
      ...this.attributesToExcludeFromRender,
    }, [
      h("div", {
        class: "a_form_element__container",
      }, [
        h("div", {
          class: ["a_form_element__parent", {
            a_form_element__parent_float_has_error_icon: this.hasErrorIcon,
            a_form_element__parent_float: this.isLabelFloatLocal,
            a_form_element__parent_inset: this.isLabelInset,
            a_form_element__parent_not_empty: this.isModel,
            a_form_element__parent_float_has_icon_prepend: this.iconPrepend,
            a_form_element__parent_float_has_two_icons_prepend: this.iconPrepend && this.hasErrorIcon,
            a_form_element__parent_invalid: this.isErrors,
          }],
        }, [
          ((this.label || this.labelScreenReader) && !this.isLabelFloatLocal) ?
            h(ALabel, {
              id: this.htmlIdLocal,
              extra: this.extra,
              isLabelFloat: this.isLabelFloatLocal,
              isError: this.isErrors,
              label: this.label,
              labelClass: this.labelClass,
              labelScreenReader: this.labelScreenReader,
              required: this.required,
              type: "text",
            }) :
            "",
          h(AFormLabelDescription, {
            hideWithoutTranslation: this.hideLabelDescriptionWithoutTranslation,
            id: this.labelDescriptionId,
            alwaysTranslate: this.alwaysTranslate,
            html: this.labelDescription,
            extra: this.extra,
            isLabelFloat: this.isLabelFloatLocal,
          }),
          h("div", {
            class: [
              "a_form_element_number",
              {
                a_form_element_number_controls: this.controlsType && this.controlsType !== "none",
              },
            ],
          }, [
            this.currencySymbol && this.currencySymbolPosition === "left" && h("span", {
              class: "a_form_element_number__currency_symbol",
            }, this.currencySymbol),
            h("div", {
              class: "a_form_element",
              style: {
                ...this.inputWidthStyleValue,
              },
            }, [
              ((this.label || this.labelScreenReader) && this.isLabelFloatLocal) ?
                h(ALabel, {
                  id: this.htmlIdLocal,
                  extra: this.extra,
                  isLabelFloat: this.isLabelFloatLocal,
                  isError: this.isErrors,
                  label: this.label,
                  labelClass: this.labelClass,
                  labelScreenReader: this.labelScreenReader,
                  required: this.required,
                  type: "text",
                }) :
                "",
              this.iconPrepend && h(AIcon, {
                icon: this.iconPrepend,
                class: "a_input__icon_prepend",
              }),
              this.hasErrorIcon && h(AIcon, {
                icon: this.errorIcon,
                class: "a_input__icon_error",
              }),
              h("input", {
                ref: "inputRef",
                id: this.htmlIdLocal,
                autocomplete: this.autocomplete,
                value: this.displayValue,
                type: "text",
                class: [
                  "a_form_control a_input a_input_number",
                  this.inputClass,
                  {
                    a_form_element_with_one_btn: this.isClearButtonLocal,
                    a_form_control_invalid: this.isErrors,
                  },
                ],
                disabled: this.disabled,
                "aria-required": this.required,
                "aria-invalid": this.isErrors,
                "aria-describedby": this.ariaDescribedbyLocal,
                ...this.placeholderAttributes,
                ...this.inputAttributes,
                onInput: this.handleInput,
                onKeydown: this.handleKeydown,
                onFocus: this.onFocusNumber,
                onBlur: this.onBlurNumber,
                onPaste: this.handlePaste,
              }),
              this.isClearButtonLocal ?
                h("div", {
                  class: "a_form_control__actions",
                }, [
                  h(AFormElementBtnClear, {
                    alwaysTranslate: this.alwaysTranslate,
                    disabled: false,
                    class: this.clearButtonClass,
                    onClear: this.clearModel,
                  }),
                ]) :
                "",
            ]),
            this.controlsType === "plus-minus" && h("div", {
              class: "a_btn_group",
            }, [
              h(AElement, {
                class: "a_btn a_btn_outline_secondary",
                iconLeft: Dash,
                tabindex: -1,
                disabled: this.disabled,
                title: "_A_INPUT_CURRENCY_BTN_DECREASE_",
                textScreenReader: "_A_INPUT_CURRENCY_BTN_DECREASE_",
                type: "button",
                onClick: this.decrease,
              }),
              h(AElement, {
                class: "a_btn a_btn_outline_secondary",
                iconLeft: Plus,
                tabindex: -1,
                disabled: this.disabled,
                title: "_A_INPUT_CURRENCY_BTN_INCREASE_",
                textScreenReader: "_A_INPUT_CURRENCY_BTN_INCREASE_",
                type: "button",
                onClick: this.increase,
              }),
            ]),
            this.currencySymbol && this.currencySymbolPosition === "right" && withDirectives(h("div", {
              class: "a_form_element_number__currency_symbol",
            }), [
              [ASafeHtml, this.currencySymbol],
            ]),
          ]),
          h(AFormHelpText, {
            hideWithoutTranslation: this.hideHelpTextWithoutTranslation,
            id: this.helpTextId,
            html: this.helpText,
            extra: this.extra,
          }),
          this.isErrors && h(AErrorsText, {
            id: this.errorsId,
            errors: this.errors,
            errorsClass: this.errorsClass,
          }),
        ]),
      ]),
    ]);
  },
};
