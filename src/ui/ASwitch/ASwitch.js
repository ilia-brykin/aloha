import {
  computed,
  h,
  toRef,
} from "vue";

import AElement from "../../AElement/AElement";
import AErrorsText from "../AErrorsText/AErrorsText";
import AFormHelpText from "../AFormHelpText/AFormHelpText";
import AFormLabelDescription from "../AFormLabelDescription/AFormLabelDescription";
import AFormReadonly from "../AFormReadonly/AFormReadonly";
import AIcon from "../../AIcon/AIcon";
import ALabel from "../ALabel/ALabel";
import ATranslation from "../../ATranslation/ATranslation";

import CheckedAPI from "./compositionAPI/CheckedAPI";
import LabelAPI from "./compositionAPI/LabelAPI";
import ModelAPI from "./compositionAPI/ModelAPI";
import OnInputAPI from "./compositionAPI/OnInputAPI";
import UIExcludeRenderAttributesAPI from "../compositionApi/UIExcludeRenderAttributesAPI";
import UiAPI from "../compositionApi/UiAPI";
import UiDisabledAPI from "../compositionApi/UiDisabledAPI";
import UiStyleHideAPI from "../compositionApi/UiStyleHideAPI";

import APlacements from "../../const/placements";
import {
  uniqueId,
} from "lodash-es";

export default {
  name: "ASwitch",
  inheritAttrs: false,
  props: {
    alwaysTranslate: {
      type: Boolean,
      required: false,
    },
    change: {
      type: Function,
      required: false,
      default: () => {},
    },
    default: {
      type: [Boolean, String, Number],
      required: false,
      default: undefined,
    },
    defaultLabel: {
      type: String,
      required: false,
      default: "_A_SWITCH_DEFAULT_LABEL_",
    },
    defaultValue: {
      type: [Boolean, String, Number],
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
    errorsClass: {
      type: [String, Object],
      required: false,
      default: undefined,
    },
    errorIcon: {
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
    falseLabel: {
      type: String,
      required: false,
      default: "_A_SWITCH_FALSE_LABEL_",
    },
    falseValue: {
      type: [Boolean, String, Number],
      required: false,
      default: false,
    },
    fullWidth: {
      type: Boolean,
      required: false,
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
    id: {
      type: [String, Number],
      required: false,
      default: () => uniqueId("a_switch_"),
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
    isHide: {
      type: Boolean,
      required: false,
    },
    isRender: {
      type: Boolean,
      required: false,
      default: true,
    },
    isThreeState: {
      type: Boolean,
      required: false,
      default: false,
    },
    isTitleHtml: {
      type: Boolean,
      required: false,
      default: undefined,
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
    modelDependencies: {
      type: Object,
      required: false,
      default: () => ({}),
    },
    modelUndefined: {
      type: [String, Number, Object, Array, Boolean],
      required: false,
      default: undefined,
    },
    modelValue: {
      type: [Boolean, String, Number],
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
    required: {
      type: Boolean,
      required: false,
      default: false,
    },
    title: {
      type: [String, Number, Object, Array],
      required: false,
      default: undefined,
    },
    titlePlacement: {
      type: String,
      required: false,
      default: "top",
      validator: placement => APlacements.indexOf(placement) !== -1,
    },
    trueLabel: {
      type: String,
      required: false,
      default: "_A_SWITCH_TRUE_LABEL_",
    },
    trueValue: {
      type: [Boolean, String, Number],
      required: false,
      default: true,
    },
  },
  emits: [
    "blur",
    "focus",
    "update:modelValue",
  ],
  setup(props, context) {
    const errorIcon = toRef(props, "errorIcon");
    const label = toRef(props, "label");
    const labelScreenReader = toRef(props, "labelScreenReader");

    const {
      disabledAttribut,
    } = UiDisabledAPI(props);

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
      initDefaultModel,
      isErrors,
      isModel,
      labelDescriptionId,
      onBlur,
      onFocus,
    } = UiAPI(props, context);

    const {
      isModelDefault,
      isModelFalse,
      isModelTrue,
    } = ModelAPI(props);

    const {
      labelValueLocal,
    } = LabelAPI(props, {
      isModelFalse,
      isModelTrue,
    });

    const {
      isChecked,
    } = CheckedAPI({
      isModelFalse,
      isModelTrue,
    });

    const {
      onInput,
      onKeydown,
    } = OnInputAPI(props, {
      changeModel,
      isModelFalse,
      isModelTrue,
    });

    initDefaultModel();
    const hasErrorIcon = computed(() => !!(isErrors.value && errorIcon.value));
    // the id of ALabel (idSuffix "_label")
    const ariaLabelledbyLocal = computed(() => {
      return (label.value || labelScreenReader.value) ?
        `${ htmlIdLocal.value }_label` :
        undefined;
    });

    return {
      ariaDescribedbyLocal,
      ariaLabelledbyLocal,
      attributesToExcludeFromRender,
      clearModel,
      componentStyleHide,
      disabledAttribut,
      errorsId,
      hasErrorIcon,
      helpTextId,
      htmlIdLocal,
      isChecked,
      isErrors,
      isModel,
      isModelDefault,
      labelDescriptionId,
      labelValueLocal,
      onBlur,
      onFocus,
      onInput,
      onKeydown,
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
        modelValue: this.labelValueLocal,
        required: this.required,
        style: this.componentStyleHide,
        type: "switch",
      });
    }

    return h("div", {
      ...this.$attrs,
      style: this.componentStyleHide,
      type: undefined,
      ...this.attributesToExcludeFromRender,
    }, [
      h("div", {
        class: ["a_form_element__parent", {
          a_form_element__parent_not_empty: this.isModel,
        }],
      }, [
        (this.label || this.labelScreenReader) ?
          h(ALabel, {
            id: this.htmlIdLocal,
            alwaysTranslate: this.alwaysTranslate,
            extra: this.extra,
            label: this.label,
            labelClass: this.labelClass,
            labelScreenReader: this.labelScreenReader,
            required: this.required,
            isError: this.isErrors,
          }) :
          "",
        h(AFormLabelDescription, {
          hideWithoutTranslation: this.hideLabelDescriptionWithoutTranslation,
          id: this.labelDescriptionId,
          alwaysTranslate: this.alwaysTranslate,
          html: this.labelDescription,
          extra: this.extra,
        }),
        h("div", {
          class: ["a_switch__wrapper", {
            a_switch__wrapper_has_error_icon: this.hasErrorIcon,
          }],
        }, [
          this.hasErrorIcon && h(AIcon, {
            icon: this.errorIcon,
            class: "a_input__icon_error a_switch__error_icon",
          }),
          h(AElement, {
            class: [
              "a_switch",
              {
                a_switch_undefined: this.isModelDefault,
                a_switch_invalid: this.isErrors,
                a_switch_auto: !this.fullWidth,
              },
            ],
            classDefault: "",
            isTitleHtml: this.isTitleHtml,
            tag: "div",
            title: this.title,
            titlePlacement: this.titlePlacement,
            type: "text",
          }, {
            default: () => [
              h("input", {
                id: this.htmlIdLocal,
                // the name is the label, not the changing state text ("Yes" / "No"); the state is "on" / "off"
                "aria-labelledby": this.ariaLabelledbyLocal,
                "aria-describedby": this.ariaDescribedbyLocal,
                "aria-invalid": this.isErrors,
                "aria-required": this.required,
                checked: this.isChecked,
                // three states: a checkbox with "mixed", a switch has only on and off
                indeterminate: this.isThreeState && this.isModelDefault,
                role: this.isThreeState ? undefined : "switch",
                class: [
                  "a_switch__input",
                  this.inputClass,
                ],
                disabled: this.disabledAttribut,
                type: "checkbox",
                ...this.inputAttributes,
                onClick: this.onInput,
                onKeydown: this.onKeydown,
                onFocus: this.onFocus,
                onBlur: this.onBlur,
              }),
              h(ATranslation, {
                alwaysTranslate: this.alwaysTranslate,
                tag: "label",
                class: [
                  "a_switch__label",
                  {
                    a_switch__label_full: this.fullWidth,
                  },
                ],
                for: this.htmlIdLocal,
                extra: this.extra,
                html: this.labelValueLocal,
              }),
            ],
          }),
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
