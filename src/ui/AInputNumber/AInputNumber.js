import {
  computed,
  h,
  ref,
  toRef,
  watch,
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
import MinAPI from "./compositionAPI/MinAPI";
import ModelAPI from "./compositionAPI/ModelAPI";
import NumberAttributesAPI from "./compositionAPI/NumberAttributesAPI";
import PlaceholderAPI from "../../ATranslation/compositionAPI/PlaceholderAPI";
import UIExcludeRenderAttributesAPI from "../compositionApi/UIExcludeRenderAttributesAPI";
import UiAPI from "../compositionApi/UiAPI";
import UiClearButtonAPI from "../compositionApi/UiClearButtonAPI";
import UiInputAutofillAPI from "../compositionApi/UiInputAutofillAPI";
import UiStyleHideAPI from "../compositionApi/UiStyleHideAPI";
import VerifyAPI from "./compositionAPI/VerifyAPI";
import WidthAPI from "./compositionAPI/WidthAPI";

import UiMixinProps from "../mixins/UiMixinProps";
import {
  getPropDefault,
} from "../../plugins/AComponentsPlugin";
import {
  isNumber,
} from "lodash-es";

const Dash = `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-dash" viewBox="0 0 16 16">
  <path d="M4 8a.5.5 0 0 1 .5-.5h7a.5.5 0 0 1 0 1h-7A.5.5 0 0 1 4 8"/>
</svg>`;
const Plus = `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-plus" viewBox="0 0 16 16">
  <path d="M8 4a.5.5 0 0 1 .5.5v3h3a.5.5 0 0 1 0 1h-3v3a.5.5 0 0 1-1 0v-3h-3a.5.5 0 0 1 0-1h3v-3A.5.5 0 0 1 8 4"/>
</svg>`;

export default {
  name: "AInputNumber",
  inheritAttrs: false,
  mixins: [
    UiMixinProps,
  ],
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
    clearButtonClass: {
      type: [String, Object],
      required: false,
      default: undefined,
    },
    controlsType: {
      type: String,
      required: false,
      default: () => getPropDefault({
        componentName: "AInputNumber",
        propName: "controlsType",
        defaultValue: "plus-minus",
      }),
      validator: value => ["plus-minus", "arrows", "none"].indexOf(value) !== -1,
      // TODO: "arrows",
    },
    eAllowed: {
      type: Boolean,
      required: false,
      default: () => getPropDefault({ componentName: "AInputNumber", propName: "eAllowed", defaultValue: false }),
    },
    excludeRenderAttributes: {
      type: Array,
      required: false,
      default: () => [],
    },
    errorIcon: {
      type: [String, Object],
      required: false,
      default: undefined,
    },
    iconPrepend: {
      type: String,
      required: false,
      default: () => getPropDefault({ componentName: "AInputNumber", propName: "iconPrepend" }),
    },
    inputWidth: {
      type: [String, Number],
      required: false,
      default: () => getPropDefault({ componentName: "AInputNumber", propName: "inputWidth", defaultValue: 200 }),
    },
    isClearButton: {
      type: Boolean,
      required: false,
      default: true,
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
    labelScreenReader: {
      type: String,
      required: false,
      default: undefined,
    },
    max: {
      type: Number,
      required: false,
      default: () => getPropDefault({ componentName: "AInputNumber", propName: "max" }),
    },
    min: {
      type: Number,
      required: false,
      default: () => getPropDefault({ componentName: "AInputNumber", propName: "min" }),
    },
    modelUndefined: {
      required: false,
      default: () => getPropDefault({ componentName: "AInputNumber", propName: "modelUndefined" }),
    },
    placeholder: {
      type: [String, Number, Object],
      required: false,
      default: () => getPropDefault({ componentName: "AInputNumber", propName: "placeholder" }),
    },
    precision: {
      type: Number,
      validator: value => value >= 0 && value === Number.parseInt(`${ value }`, 10),
      default: () => getPropDefault({ componentName: "AInputNumber", propName: "precision" }),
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
    step: {
      type: Number,
      required: false,
      default: () => getPropDefault({ componentName: "AInputNumber", propName: "step", defaultValue: 1 }),
    },
    stepStrictly: {
      type: Boolean,
      required: false,
      default: () => getPropDefault({ componentName: "AInputNumber", propName: "stepStrictly" }),
    },
    type: {
      type: String,
      required: false,
      default: () => getPropDefault({ componentName: "AInputNumber", propName: "type", defaultValue: "number" }),
      validator: value => ["number", "integerNonNegative", "integerPositive", "integer"].indexOf(value) !== -1,
      // TODO: "float", "floatPositiv", "floatNonNegative"
    },
  },
  setup(props, context) {
    const {
      attributesToExcludeFromRender,
    } = UIExcludeRenderAttributesAPI(props);

    const {
      componentStyleHide,
    } = UiStyleHideAPI(props);

    const {
      ariaDescribedbyLocal,
      changeModel,
      clearModel,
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

    const errorIcon = toRef(props, "errorIcon");

    const {
      isClearButtonLocal,
    } = UiClearButtonAPI(props, {
      isModel,
    });

    const {
      minLocal,
    } = MinAPI(props);

    const {
      inputType,
      isTypeNumber,
      numberAttributes,
    } = NumberAttributesAPI(props);

    const {
      placeholderAttributes,
    } = PlaceholderAPI(props);

    const {
      inputWidthStyleValue,
    } = WidthAPI(props);

    const inputRef = ref(undefined);
    const disabled = toRef(props, "disabled");
    const onInput = $event => {
      if (disabled.value) {
        return;
      }
      const value = $event.target.value;
      changeModel({
        model: +value,
      });
    };

    const {
      isAutofill,
    } = UiInputAutofillAPI({ inputRef });

    const {
      ensurePrecision,
      verifyValue,
    } = VerifyAPI(props, {
      changeModel,
      minLocal,
    });

    const {
      currentValue,
      displayValue,
      initCurrentValue,
      setCurrentValue,
      userInput,
    } = ModelAPI(props, {
      verifyValue,
      changeModel,
    });

    const {
      increase,
      decrease,
    } = IncreaseDecreaseAPI(props, {
      currentValue,
      displayValue,
      ensurePrecision,
      setCurrentValue,
      minLocal,
    });

    const {
      handleInput,
      handleInputChange,
      handleKeydown,
      onBlurNumber,
    } = InputEventsAPI(props, {
      currentValue,
      decrease,
      displayValue,
      increase,
      inputRef,
      onBlur,
      setCurrentValue,
      userInput,
      isTypeNumber,
    });

    initCurrentValue();

    watch(
      () => props.modelValue,
      value => {
        const userInputLocal = verifyValue(userInput.value);
        const newValue = verifyValue(value, true);
        if (!isNumber(userInputLocal) && (!userInputLocal || userInputLocal !== newValue)) {
          currentValue.value = newValue;
          userInput.value = null;
        }
      },
      { immediate: true },
    );

    const hasErrorIcon = computed(() => !!(isErrors.value && errorIcon.value));

    return {
      isLabelFloatLocal,
      isLabelInset,
      ariaDescribedbyLocal,
      attributesToExcludeFromRender,
      clearModel,
      componentStyleHide,
      currentValue,
      decrease,
      displayValue,
      errorsId,
      hasErrorIcon,
      handleInput,
      handleInputChange,
      handleKeydown,
      helpTextId,
      htmlIdLocal,
      increase,
      inputRef,
      inputType,
      inputWidthStyleValue,
      isAutofill,
      isClearButtonLocal,
      isErrors,
      isModel,
      labelDescriptionId,
      numberAttributes,
      onBlurNumber,
      onFocus,
      onInput,
      placeholderAttributes,
      userInput,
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
        modelValue: this.displayValue,
        readonlyDefault: this.readonlyDefault,
        required: this.required,
        style: this.componentStyleHide,
        type: this.type,
      });
    }

    return h("div", {
      ...this.$attrs,
      style: this.componentStyleHide,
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
            a_form_element__parent_not_empty: this.isModel || this.isAutofill,
            a_form_element__parent_float_has_icon_prepend: this.iconPrepend,
            a_form_element__parent_float_has_two_icons_prepend: this.iconPrepend && this.hasErrorIcon,
            a_form_element__parent_invalid: this.isErrors,
          }],
        }, [
          this.label && !this.isLabelFloatLocal && h(ALabel, {
            id: this.htmlIdLocal,
            alwaysTranslate: this.alwaysTranslate,
            extra: this.extra,
            label: this.label,
            labelClass: this.labelClass,
            labelScreenReader: this.labelScreenReader,
            required: this.required,
            type: this.type,
            isLabelFloat: this.isLabelFloatLocal,
            isError: this.isErrors,
          }),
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
                a_form_element_number_controls: this.controlsType !== "none",
              },
            ],
          }, [
            h("div", {
              class: "a_form_element",
              style: {
                ...this.inputWidthStyleValue,
              },
            }, [
              this.label && this.isLabelFloatLocal && h(ALabel, {
                id: this.htmlIdLocal,
                alwaysTranslate: this.alwaysTranslate,
                extra: this.extra,
                label: this.label,
                labelClass: this.labelClass,
                labelScreenReader: this.labelScreenReader,
                required: this.required,
                type: this.type,
                isLabelFloat: this.isLabelFloatLocal,
                isError: this.isErrors,
              }),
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
                type: this.inputType,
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
                ...this.numberAttributes,
                ...this.placeholderAttributes,
                ...this.inputAttributes,
                onInput: this.handleInput,
                onChange: this.handleInputChange,
                onKeydown: this.handleKeydown,
                onFocus: this.onFocus,
                onBlur: this.onBlurNumber,
              }),
              this.isClearButtonLocal ?
                h("div", {
                  class: "a_form_control__actions",
                }, [
                  h(AFormElementBtnClear, {
                    alwaysTranslate: this.alwaysTranslate,
                    disabled: this.disabled,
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
                alwaysTranslate: this.alwaysTranslate,
                class: "a_btn a_btn_outline_secondary",
                iconLeft: Dash,
                tabindex: -1,
                disabled: this.disabled,
                title: "_A_INPUT_NUMBER_BTN_DECREASE_",
                textScreenReader: "_A_INPUT_NUMBER_BTN_DECREASE_",
                type: "button",
                onClick: this.decrease,
              }),
              h(AElement, {
                alwaysTranslate: this.alwaysTranslate,
                class: "a_btn a_btn_outline_secondary",
                iconLeft: Plus,
                tabindex: -1,
                disabled: this.disabled,
                title: "_A_INPUT_NUMBER_BTN_INCREASE_",
                textScreenReader: "_A_INPUT_NUMBER_BTN_INCREASE_",
                type: "button",
                onClick: this.increase,
              }),
            ]),
          ]),
          h(AFormHelpText, {
            hideWithoutTranslation: this.hideHelpTextWithoutTranslation,
            id: this.helpTextId,
            alwaysTranslate: this.alwaysTranslate,
            html: this.helpText,
            extra: this.extra,
          }),
          this.isErrors && h(AErrorsText, {
            id: this.errorsId,
            alwaysTranslate: this.alwaysTranslate,
            errors: this.errors,
            errorsClass: this.errorsClass,
          }),
        ]),
      ]),
    ]);
  },
};
