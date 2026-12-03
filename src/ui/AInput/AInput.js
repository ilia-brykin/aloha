import {
  h,
  toRef,
  watch,
} from "vue";

import AButton from "../../AButton/AButton";
import AErrorsText from "../AErrorsText/AErrorsText";
import AFormElementBtnClear from "../AFormElementBtnClear/AFormElementBtnClear";
import AFormHelpText from "../AFormHelpText/AFormHelpText";
import AFormLabelDescription from "../AFormLabelDescription/AFormLabelDescription";
import AFormReadonly from "../AFormReadonly/AFormReadonly";
import AIcon from "../../AIcon/AIcon";
import ALabel from "../ALabel/ALabel";

import ClassAPI from "./compositionAPI/ClassAPI";
import ColorAPI from "./compositionAPI/ColorAPI";
import FocusAPI from "./compositionAPI/FocusAPI";
import ModelAPI from "./compositionAPI/ModelAPI";
import PasswordAPI from "./compositionAPI/PasswordAPI";
import PlaceholderAPI from "../../ATranslation/compositionAPI/PlaceholderAPI";
import ReadonlyAPI from "./compositionAPI/ReadonlyAPI";
import TypeAPI from "./compositionAPI/TypeAPI";
import UIExcludeRenderAttributesAPI from "../compositionApi/UIExcludeRenderAttributesAPI";
import UiAPI from "../compositionApi/UiAPI";
import UiClearButtonAPI from "../compositionApi/UiClearButtonAPI";
import UiDisabledAPI from "../compositionApi/UiDisabledAPI";
import UiInputAutofillAPI from "../compositionApi/UiInputAutofillAPI";
import UiStyleHideAPI from "../compositionApi/UiStyleHideAPI";

import {
  isInteger,
  uniqueId,
} from "lodash-es";

export default {
  name: "AInput",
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
    iconAppend: {
      type: String,
      required: false,
      default: undefined,
    },
    iconPrepend: {
      type: String,
      required: false,
      default: undefined,
    },
    id: {
      type: [String, Number],
      required: false,
      default: () => uniqueId("a_input_"),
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
    maxlength: {
      type: [String, Number],
      required: false,
      default: undefined,
    },
    modelDependencies: {
      type: Object,
      required: false,
      default: () => ({}),
    },
    modelUndefined: {
      type: [String, Number, Object, Array, Boolean],
      required: false,
      default: "",
    },
    modelValue: {
      type: [String, Number],
      required: false,
      default: undefined,
    },
    placeholder: {
      type: [String, Number, Object],
      required: false,
      default: undefined,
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
    readonlyPasswordLength: {
      type: Number,
      required: false,
      default: 8,
      validator: value => value > 0 && isInteger(value),
    },
    readonlyPasswordSymbol: {
      type: String,
      required: false,
      default: "*",
    },
    required: {
      type: Boolean,
      required: false,
      default: false,
    },
    showPassword: {
      type: Boolean,
      required: false,
      default: true,
    },
    step: {
      type: [String, Number],
      required: false,
      default: undefined,
    },
    type: {
      type: String,
      required: false,
      default: "text",
    },
  },
  emits: [
    "update:modelValue",
    "focus",
    "blur",
  ],
  setup(props, context) {
    const type = toRef(props, "type");

    const {
      disabledAttribut,
    } = UiDisabledAPI(props);

    const {
      setTypeLocal,
      typeForInput,
    } = TypeAPI(props);

    const {
      attributesToExcludeFromRender,
    } = UIExcludeRenderAttributesAPI(props);

    const {
      componentStyleHide,
    } = UiStyleHideAPI(props);

    const {
      inputRef,
      setFocusToInput,
    } = FocusAPI();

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
    } = UiAPI(props, context, {
      setFocus: setFocusToInput,
    });

    const {
      isClearButtonLocal,
    } = UiClearButtonAPI(props, {
      isModel,
    });

    const {
      onInput,
    } = ModelAPI(props, {
      changeModel,
      inputRef,
    });

    const {
      iconBtnShowPassword,
      isBtnShowPasswordVisible,
      titleBtnShowPassword,
      toggleTypePassword,
    } = PasswordAPI(props, {
      setTypeLocal,
      typeForInput,
    });

    const {
      isAutofill,
    } = UiInputAutofillAPI({ inputRef });

    const {
      hasErrorIcon,
      inputClassBtns,
    } = ClassAPI(props, {
      isErrors,
      isBtnShowPasswordVisible,
      isClearButtonLocal,
    });

    const {
      placeholderAttributes,
    } = PlaceholderAPI(props);

    const {
      modelValueLocal,
    } = ColorAPI(props);

    const {
      modelValueReadonly,
    } = ReadonlyAPI(props);

    watch(type, () => {
      setTypeLocal();
    });

    setTypeLocal();

    return {
      isLabelFloatLocal,
      isLabelInset,
      ariaDescribedbyLocal,
      attributesToExcludeFromRender,
      clearModel,
      componentStyleHide,
      disabledAttribut,
      errorsId,
      hasErrorIcon,
      helpTextId,
      htmlIdLocal,
      iconBtnShowPassword,
      inputClassBtns,
      inputRef,
      isAutofill,
      isBtnShowPasswordVisible,
      isClearButtonLocal,
      isErrors,
      isModel,
      labelDescriptionId,
      modelValueLocal,
      modelValueReadonly,
      onBlur,
      onFocus,
      onInput,
      placeholderAttributes,
      titleBtnShowPassword,
      toggleTypePassword,
      typeForInput,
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
        modelValue: this.modelValueReadonly,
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
        class: ["a_form_element__parent", {
          a_form_element__parent_float: this.isLabelFloatLocal,
          a_form_element__parent_inset: this.isLabelInset,
          a_form_element__parent_float_has_error_icon: this.hasErrorIcon,
          a_form_element__parent_not_empty: this.isModel || this.isAutofill,
          a_form_element__parent_float_has_icon_prepend: this.iconPrepend,
          a_form_element__parent_float_has_two_icons_prepend: this.iconPrepend && this.hasErrorIcon,
        }],
      }, [
        (this.label || this.labelScreenReader) ?
          h(ALabel, {
            id: this.htmlIdLocal,
            alwaysTranslate: this.alwaysTranslate,
            extra: this.extra,
            isError: this.isErrors,
            isLabelFloat: this.isLabelFloatLocal,
            label: this.label,
            labelClass: this.labelClass,
            labelScreenReader: this.labelScreenReader,
            required: this.required,
            type: this.type,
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
          class: "a_form_element",
        }, [
          this.hasErrorIcon ?
            h(AIcon, {
              icon: this.errorIcon,
              class: "a_input__icon_error",
            }) :
            "",
          this.iconPrepend && h(AIcon, {
            icon: this.iconPrepend,
            class: "a_input__icon_prepend",
          }),
          h("input", {
            ref: "inputRef",
            id: this.htmlIdLocal,
            key: `${ this.htmlIdLocal }_${ this.typeForInput }`,
            autocomplete: this.autocomplete,
            value: this.modelValueLocal,
            type: this.typeForInput,
            class: [
              "a_form_control a_input",
              this.inputClass,
              this.inputClassBtns,
              {
                a_form_control_invalid: this.isErrors,
              },
            ],
            disabled: this.disabledAttribut,
            "aria-required": this.required,
            "aria-invalid": this.isErrors,
            "aria-describedby": this.ariaDescribedbyLocal,
            maxlength: this.maxlength,
            step: this.step,
            ...this.placeholderAttributes,
            ...this.inputAttributes,
            onInput: this.onInput,
            onFocus: this.onFocus,
            onBlur: this.onBlur,
          }),
          (this.iconAppend || this.isBtnShowPasswordVisible || this.isClearButtonLocal) ?
            h("div", {
              class: "a_form_control__actions",
            }, [
              this.iconAppend ?
                h(AIcon, {
                  icon: this.iconAppend,
                  class: "a_input__icon_append",
                }) :
                "",
              this.isBtnShowPasswordVisible ?
                h(AButton, {
                  alwaysTranslate: this.alwaysTranslate,
                  class: "a_btn a_btn_transparent_dark a_btn_small a_form_control__actions__btn",
                  iconLeft: this.iconBtnShowPassword,
                  type: "button",
                  title: this.titleBtnShowPassword,
                  textScreenReader: this.titleBtnShowPassword,
                  disabled: this.disabled,
                  onClick: this.toggleTypePassword,
                }) :
                "",
              this.isClearButtonLocal ?
                h(AFormElementBtnClear, {
                  alwaysTranslate: this.alwaysTranslate,
                  disabled: this.disabled,
                  class: this.clearButtonClass,
                  onClear: this.clearModel,
                }) :
                "",
            ]) :
            "",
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
    ]);
  },
};
