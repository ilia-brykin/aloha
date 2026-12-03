import {
  h,
  onBeforeUnmount,
} from "vue";

import AErrorsText from "../AErrorsText/AErrorsText";
import AFormHelpText from "../AFormHelpText/AFormHelpText";
import AFormLabelDescription from "../AFormLabelDescription/AFormLabelDescription";
import AFormReadonly from "../AFormReadonly/AFormReadonly";
import AInputNumber from "../AInputNumber/AInputNumber";
import ALabel from "../ALabel/ALabel";

import FocusAPI from "./compositionAPI/FocusAPI";
import IdAPI from "./compositionAPI/IdAPI";
import InputAttributesAPI from "./compositionAPI/InputAttributesAPI";
import ModelAPI from "./compositionAPI/ModelAPI";
import ReadonlyAPI from "./compositionAPI/ReadonlyAPI";
import TypeAPI from "./compositionAPI/TypeAPI";
import UIExcludeRenderAttributesAPI from "../compositionApi/UIExcludeRenderAttributesAPI";
import UiAPI from "../compositionApi/UiAPI";
import UiLabelClickEventBusAPI from "../compositionApi/UiLabelClickEventBusAPI";
import UiStyleHideAPI from "../compositionApi/UiStyleHideAPI";

import Types from "./utils/Types";
import UiDependenciesMixinProps from "../mixins/UiDependenciesMixinProps";
import {
  uniqueId,
} from "lodash-es";

export default {
  name: "AInputNumberRange",
  inheritAttrs: false,
  mixins: [
    UiDependenciesMixinProps,
  ],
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
    controlsType: {
      type: String,
      required: false,
      default: "plus-minus",
      validator: value => ["plus-minus", "arrows"].indexOf(value) !== -1,
      // TODO: "arrows",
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
    errorsAll: {
      type: Object,
      required: false,
      default: () => ({}),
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
    },
    htmlId: {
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
      default: () => uniqueId("a_input_number_range_"),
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
    inputAttributesMax: {
      type: Object,
      required: false,
      default: () => ({}),
    },
    inputAttributesMin: {
      type: Object,
      required: false,
      default: () => ({}),
    },
    inputWidth: {
      type: [Number, String],
      required: false,
      default: 200,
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
    keyMax: {
      tpe: String,
      required: false,
      default: "max",
    },
    keyMin: {
      tpe: String,
      required: false,
      default: "min",
    },
    label: {
      type: [String, Number],
      required: false,
      default: undefined,
    },
    labelClass: {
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
    labelMax: {
      type: String,
      required: false,
      default: "_A_INPUT_NUMBER_RANGE_LABEL_MAX_",
    },
    labelMin: {
      type: String,
      required: false,
      default: "_A_INPUT_NUMBER_RANGE_LABEL_MIN_",
    },
    labelScreenReader: {
      type: String,
      required: false,
      default: undefined,
    },
    max: {
      type: Number,
      required: false,
      default: undefined,
    },
    min: {
      type: Number,
      required: false,
      default: undefined,
    },
    modelUndefined: {
      required: false,
      default: undefined,
    },
    modelValue: {
      type: Object,
      required: false,
      default: () => ({}),
    },
    options: {
      type: Object,
      required: false,
      default: () => ({}),
    },
    placeholderMax: {
      type: [String, Number],
      required: false,
      default: undefined,
    },
    placeholderMin: {
      type: [String, Number],
      required: false,
      default: undefined,
    },
    precision: {
      type: Number,
      validator: value => value >= 0 && value === Number.parseInt(`${ value }`, 10),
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
    readonlyDefaultMax: {
      type: String,
      required: false,
      default: undefined,
    },
    readonlyDefaultMin: {
      type: String,
      required: false,
      default: undefined,
    },
    required: {
      type: Boolean,
      required: false,
      default: false,
    },
    step: {
      type: Number,
      required: false,
      default: 1,
    },
    stepStrictly: {
      type: Boolean,
      required: false,
    },
    type: {
      type: String,
      required: false,
      default: "numberRange",
      validator: value => Types.indexOf(value) !== -1,
      // TODO: "float", "floatPositiv", "floatNonNegative"
    },
  },
  emits: [
    "update:modelValue",
  ],
  setup(props, context) {
    const {
      attributesToExcludeFromRender,
    } = UIExcludeRenderAttributesAPI(props);

    const {
      componentStyleHide,
    } = UiStyleHideAPI(props);

    const {
      changeModel,
      errorsId,
      helpTextId,
      htmlIdLocal,
      isErrors,
      labelDescriptionId,
    } = UiAPI(props, context);

    const {
      changeModelMax,
      changeModelMin,
      modelValueMax,
      modelValueMin,
    } = ModelAPI(props, {
      changeModel,
    });

    const {
      idMax,
      idMin,
    } = IdAPI({
      htmlIdLocal,
    });

    const {
      typeLocal,
    } = TypeAPI(props);

    const {
      inputAttributesMaxLocal,
      inputAttributesMinLocal,
    } = InputAttributesAPI(props, {
      htmlIdLocal,
      idMax,
      idMin,
    });

    const {
      setFocusToMinInput,
    } = FocusAPI({
      idMin,
    });

    const {
      destroyEventBusClickLabel,
      initEventBusClickLabel,
    } = UiLabelClickEventBusAPI({
      htmlIdLocal,
      clickLabel: setFocusToMinInput,
    });

    const {
      readonlyDefaultMaxLocal,
      readonlyDefaultMinLocal,
    } = ReadonlyAPI(props);

    initEventBusClickLabel();

    onBeforeUnmount(() => {
      destroyEventBusClickLabel();
    });

    return {
      attributesToExcludeFromRender,
      changeModelMax,
      changeModelMin,
      componentStyleHide,
      errorsId,
      helpTextId,
      htmlIdLocal,
      idMax,
      idMin,
      inputAttributesMaxLocal,
      inputAttributesMinLocal,
      isErrors,
      labelDescriptionId,
      modelValueMax,
      modelValueMin,
      readonlyDefaultMaxLocal,
      readonlyDefaultMinLocal,
      typeLocal,
    };
  },
  render() {
    if (!this.isRender) {
      return null;
    }

    if (this.readonly) {
      return h(AFormReadonly, {
        ...this.$attrs,
        id: this.htmlIdLocal,
        alwaysTranslate: this.alwaysTranslate,
        excludeRenderAttributes: this.excludeRenderAttributes,
        extra: this.extra,
        helpText: this.helpText,
        hideHelpTextWithoutTranslation: this.hideHelpTextWithoutTranslation,
        isRange: true,
        label: this.label,
        labelClass: this.labelClass,
        labelScreenReader: this.labelScreenReader,
        readonlyDefault: this.readonlyDefault,
        required: this.required,
        style: this.componentStyleHide,
        type: "numberRange",
        valueParentClass: ["a_form_element_readonly_value_range", this.readonlyValueParentClass],
      }, () => [
        h(AInputNumber, {
          id: this.idMin,
          alwaysTranslate: this.alwaysTranslate,
          inputWidth: this.inputWidth,
          label: this.labelMin,
          max: this.max,
          min: this.min,
          precision: this.precision,
          readonly: true,
          readonlyDefault: this.readonlyDefaultMinLocal,
          type: this.typeLocal,
          required: this.required,
          modelValue: this.modelValueMin,
        }),
        h(AInputNumber, {
          id: this.idMax,
          alwaysTranslate: this.alwaysTranslate,
          inputWidth: this.inputWidth,
          label: this.labelMax,
          max: this.max,
          min: this.min,
          precision: this.precision,
          readonly: true,
          readonlyDefault: this.readonlyDefaultMaxLocal,
          type: this.typeLocal,
          required: this.required,
          modelValue: this.modelValueMax,
        }),
      ]);
    }

    return h("div", {
      ...this.$attrs,
      // the own class of the component and the class of the parent (it was replaced before)
      class: ["a_input_number_range", this.$attrs.class],
      style: this.componentStyleHide,
      ...this.attributesToExcludeFromRender,
    }, [
      h("div", {
        class: ["a_form_element__parent", {
          a_form_element__parent_invalid: this.isErrors,
        }],
      }, [
        this.label ?
          h(ALabel, {
            id: this.htmlIdLocal,
            alwaysTranslate: this.alwaysTranslate,
            extra: this.extra,
            label: this.label,
            labelClass: this.labelClass,
            labelScreenReader: this.labelScreenReader,
            required: this.required,
            type: this.type,
            isLabelFloat: false,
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
          class: "a_input_number_range__content",
        }, [
          h("div", {
            class: "a_input_number_range__group a_input_number_range__group_min",
          }, [
            h(ALabel, {
              id: this.idMin,
              alwaysTranslate: this.alwaysTranslate,
              extra: this.extra,
              labelClass: "a_input_number_range__label a_input_number_range__label_min",
              isLabelFloat: false,
              label: this.labelMin,
              isError: this.isErrors,
            }),
            h(AInputNumber, {
              id: this.idMin,
              alwaysTranslate: this.alwaysTranslate,
              controlsType: this.controlsType,
              iconPrepend: this.iconPrepend,
              inputWidth: this.inputWidth,
              labelPosition: "float",
              max: this.max,
              min: this.min,
              modelUndefined: this.modelUndefined,
              precision: this.precision,
              step: this.step,
              stepStrictly: this.stepStrictly,
              type: this.typeLocal,
              disabled: this.disabled,
              inputAttributes: this.inputAttributesMinLocal,
              required: this.required,
              modelValue: this.modelValueMin,
              placeholder: this.placeholderMin,
              change: this.changeModelMin,
            }),
          ]),
          h("div", {
            class: "a_input_number_range__group a_input_number_range__group_max",
          }, [
            h(ALabel, {
              id: this.idMax,
              alwaysTranslate: this.alwaysTranslate,
              extra: this.extra,
              labelClass: "a_input_number_range__label a_input_number_range__label_max",
              isLabelFloat: false,
              label: this.labelMax,
              isError: this.isErrors,
            }),
            h(AInputNumber, {
              id: this.idMax,
              alwaysTranslate: this.alwaysTranslate,
              controlsType: this.controlsType,
              iconPrepend: this.iconPrepend,
              inputWidth: this.inputWidth,
              labelPosition: "float",
              max: this.max,
              min: this.min,
              modelUndefined: this.modelUndefined,
              precision: this.precision,
              step: this.step,
              stepStrictly: this.stepStrictly,
              type: this.typeLocal,
              disabled: this.disabled,
              inputAttributes: this.inputAttributesMaxLocal,
              required: this.required,
              modelValue: this.modelValueMax,
              placeholder: this.placeholderMax,
              change: this.changeModelMax,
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
        this.isErrors ?
          h(AErrorsText, {
            id: this.errorsId,
            alwaysTranslate: this.alwaysTranslate,
            errors: this.errors,
            errorsClass: this.errorsClass,
          }) :
          "",
      ]),
    ]);
  },
};
