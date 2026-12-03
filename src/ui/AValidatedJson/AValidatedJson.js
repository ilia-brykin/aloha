import {
  h,
} from "vue";

import AElement from "../../AElement/AElement";
import AErrorsText from "../AErrorsText/AErrorsText";
import AFieldset from "../AFieldset/AFieldset";
import AOneCheckbox from "../AOneCheckbox/AOneCheckbox";
import ATranslation from "../../ATranslation/ATranslation";
import AValidatedJsonItem from "./AValidatedJsonItem/AValidatedJsonItem";
import AValidatedJsonModalCreateOrUpdate from "./AValidatedJsonModalCreateOrUpdate/AValidatedJsonModalCreateOrUpdate";

import AttributesAPI from "./compositionAPI/AttributesAPI";
import ChildrenAPI from "./compositionAPI/ChildrenAPI";
import EventsAPI from "./compositionAPI/EventsAPI";
import JsonModeAPI from "./compositionAPI/JsonModeAPI";
import ListModeAPI from "./compositionAPI/ListModeAPI";
import ModelAPI from "./compositionAPI/ModelAPI";
import SingleModeAPI from "./compositionAPI/SingleModeAPI";
import TranslateAPI from "./compositionAPI/TranslateAPI";
import UIExcludeRenderAttributesAPI from "../compositionApi/UIExcludeRenderAttributesAPI";
import UiAPI from "../compositionApi/UiAPI";
import UiStyleHideAPI from "../compositionApi/UiStyleHideAPI";

import UiDependenciesMixinProps from "../mixins/UiDependenciesMixinProps";
import {
  AKeyId,
} from "../../const/AKeys";
import {
  uniqueId,
} from "lodash-es";

const Plus = `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-plus" viewBox="0 0 16 16">
  <path d="M8 4a.5.5 0 0 1 .5.5v3h3a.5.5 0 0 1 0 1h-3v3a.5.5 0 0 1-1 0v-3h-3a.5.5 0 0 1 0-1h3v-3A.5.5 0 0 1 8 4"/>
</svg>`;

export default {
  name: "AValidatedJson",
  inheritAttrs: false,
  mixins: [
    UiDependenciesMixinProps,
  ],
  props: {
    alwaysTranslate: {
      type: Boolean,
      required: false,
      default: undefined,
    },
    change: {
      type: Function,
      required: false,
      default: () => {},
    },
    children: {
      type: Array,
      required: false,
      default: () => [],
    },
    disabled: {
      type: Boolean,
      required: false,
      default: undefined,
    },
    deactivateOrdering: {
      type: Boolean,
      required: false,
    },
    deactivatePreview: {
      type: Boolean,
      required: false,
    },
    hidePosition: {
      type: Boolean,
      required: false,
    },
    elementLabel: {
      type: String,
      required: false,
      default: "_A_VALIDATED_JSON_ELEMENTS_",
    },
    elementTemplate: {
      type: String,
      required: false,
      default: "{{ elementLabel }}",
    },
    errors: {
      type: [String, Array, Object],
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
    keyId: {
      type: String,
      required: false,
      default: undefined,
    },
    sortId: {
      type: String,
      required: false,
      default: undefined,
    },
    id: {
      type: [String, Number],
      required: false,
      default: () => uniqueId("a_validated_json_"),
    },
    idPrefix: {
      type: String,
      required: false,
      default: undefined,
    },
    isHide: {
      type: Boolean,
      required: false,
      default: undefined,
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
    mode: {
      type: String,
      required: false,
      default: undefined,
      validator: value => ["list", "json", "single"].includes(value),
    },
    modeOptions: {
      type: Object,
      required: false,
      default: () => ({}),
    },
    modelAll: {
      type: Object,
      required: false,
      default: undefined,
    },
    modelValue: {
      type: [String, Number, Boolean, Object, Array],
      required: false,
      default: undefined,
    },
    options: {
      type: Object,
      required: false,
      default: () => ({}),
    },
    readonly: {
      type: Boolean,
      required: false,
      default: undefined,
    },
    readonlyValueParentClass: {
      type: [String, Object, Array],
      required: false,
      default: undefined,
    },
    required: {
      type: Boolean,
      required: false,
      default: false,
    },
    showReadonlyChildren: {
      type: Boolean,
      required: false,
      default: false,
    },
    typedBaseId: {
      type: String,
      required: false,
      default: undefined,
    },
    typedChildren: {
      type: Object,
      required: false,
      default: () => ({}),
    },
    uniqueChildrenIds: {
      type: Array,
      required: false,
      default: () => [],
    },
    valueKey: {
      type: String,
      required: false,
      default: undefined,
    },
    useFlatErrors: {
      type: Boolean,
      required: false,
      default: false,
    },
    useFlatModel: {
      type: Boolean,
      required: false,
      default: false,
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
      ariaDescribedbyLocal,
      errorsId,
      helpTextId,
      htmlIdLocal,
      isErrors,
    } = UiAPI(props, context);

    const {
      onChange,
      checkUndefinedValue,
    } = ModelAPI(props, context);

    const {
      elementLabelTranslated,
    } = TranslateAPI(props);

    const {
      btnIdAdd,
    } = AttributesAPI(props, {
      htmlIdLocal,
    });

    const {
      blur,
      focus,
      open,
    } = EventsAPI(context);

    const {
      childrenFiltered,
    } = ChildrenAPI(props);

    const {
      initSingleModeModelCheckbox,
      singleModeChildren,
      singleModeDataFormCheckbox,
    } = SingleModeAPI(props, {
      childrenFiltered,
      htmlIdLocal,
      onChange,
    });

    const {
      closeModalCreateListMode,
      deleteListMode,
      isModalCreateListModeVisible,
      getListModeErrors,
      listModeItems,
      moveListMode,
      modelListMode,
      openModalCreateListMode,
      updateListMode,
    } = ListModeAPI(props, context, {
      htmlIdLocal,
    });

    const {
      closeModalCreateJsonMode,
      deleteJsonMode,
      isModelJsonModeEmpty,
      isModalCreateJsonModeVisible,
      modelJsonMode,
      modelJsonModeSorted,
      openModalCreateJsonMode,
      updateJsonMode,
    } = JsonModeAPI(props, context, {
      htmlIdLocal,
    });

    initSingleModeModelCheckbox();

    return {
      childrenFiltered,
      blur,
      focus,
      deleteListMode,
      updateListMode,
      open,
      closeModalCreateListMode,
      isModalCreateListModeVisible,
      getListModeErrors,
      listModeItems,
      modelListMode,
      modelJsonModeSorted,
      btnIdAdd,
      elementLabelTranslated,
      singleModeChildren,
      singleModeDataFormCheckbox,
      moveListMode,
      openModalCreateListMode,
      ariaDescribedbyLocal,
      attributesToExcludeFromRender,
      checkUndefinedValue,
      componentStyleHide,
      errorsId,
      helpTextId,
      htmlIdLocal,
      isErrors,
      closeModalCreateJsonMode,
      deleteJsonMode,
      isModelJsonModeEmpty,
      isModalCreateJsonModeVisible,
      modelJsonMode,
      openModalCreateJsonMode,
      updateJsonMode,
      onChange,
    };
  },
  render() {
    if (!this.isRender) {
      return null;
    }

    if (this.mode === "single") {
      return h(AFieldset, {
        ...this.$attrs,
        alwaysTranslate: this.alwaysTranslate,
        children: this.singleModeChildren,
        dependencies: this.dependencies,
        disabled: this.disabled,
        errors: this.errors,
        excludeRenderAttributes: this.excludeRenderAttributes,
        extra: this.extra,
        helpText: this.helpText,
        hideHelpTextWithoutTranslation: this.hideHelpTextWithoutTranslation,
        htmlId: this.htmlId,
        id: this.id,
        idPrefix: this.htmlIdLocal,
        isHide: this.isHide,
        isRender: this.isRender,
        label: this.label,
        labelClass: this.labelClass,
        labelDescription: this.labelDescription,
        hideLabelDescriptionWithoutTranslation: this.hideLabelDescriptionWithoutTranslation,
        labelScreenReader: this.labelScreenReader,
        modelAll: this.modelAll,
        modelDependencies: this.modelDependencies,
        modelValue: this.modelValue,
        readonly: this.readonly,
        readonlyValueParentClass: this.readonlyValueParentClass,
        required: this.required,
        skipOwnIdInModelPath: true,
        slotNamePrepend: `singlePrepend_${ this.id }`,
        useFlatErrors: this.useFlatErrors,
        useFlatModel: this.useFlatModel,
        change: this.onChange,
      }, {
        [`singlePrepend_${ this.id }`]: !this.required ?
          () => {
            return h(AOneCheckbox, this.singleModeDataFormCheckbox);
          } :
          undefined,
        ...this.$slots,
      });
    }

    if (this.mode === "list") {
      return h(AFieldset, {
        ...this.$attrs,
        id: this.htmlIdLocal,
        class: [
          "a_validated_json a_validated_json_list",
          this.$attrs.class,
        ],
        dependencies: this.dependencies,
        errors: this.errors ? "_A_VALIDATED_JSON_ERROR_FIELDSET_" : undefined,
        extra: this.extra,
        helpText: this.helpText,
        hideHelpTextWithoutTranslation: this.hideHelpTextWithoutTranslation,
        isHide: this.isHide,
        isRender: this.isRender,
        label: this.label,
        labelClass: this.labelClass,
        labelDescription: this.labelDescription,
        hideLabelDescriptionWithoutTranslation: this.hideLabelDescriptionWithoutTranslation,
        labelScreenReader: this.labelScreenReader,
        modelDependencies: this.modelDependencies,
        required: this.required,
        slotName: `slotAppend_${ this.id }`,
      }, {
        [`slotAppend_${ this.id }`]: () => {
          return h("div", {
            class: "a_column a_column_12",
          }, [
            h("ul", {
              class: ["a_list_group", this.readonly && this.readonlyValueParentClass],
            }, [
              this.modelListMode.length > 0 ?
                this.listModeItems.map((item, index) => {
                  return h(AValidatedJsonItem, {
                    key: index,
                    children: this.childrenFiltered,
                    deactivateOrdering: this.deactivateOrdering,
                    deactivatePreview: this.deactivatePreview,
                    elementLabel: this.elementLabelTranslated,
                    elementTemplate: this.elementTemplate,
                    errors: this.getListModeErrors(index),
                    hidePosition: this.hidePosition,
                    isLast: index === this.modelListMode.length - 1,
                    mode: this.mode,
                    modelAll: this.listModeItems,
                    modelIndex: index,
                    modelItem: item,
                    parentHtmlId: this.htmlIdLocal,
                    parentId: this.id,
                    readonly: this.readonly,
                    readonlyValueParentClass: this.readonlyValueParentClass,
                    typedBaseId: this.typedBaseId,
                    typedChildren: this.typedChildren,
                    uniqueChildrenIds: this.uniqueChildrenIds,
                    useFlatModel: this.useFlatModel,
                    onDelete: this.deleteListMode,
                    onMove: this.moveListMode,
                    onUpdate: this.updateListMode,
                  });
                }) :
                h(ATranslation, {
                  class: "a_list_group__item",
                  tag: "li",
                  text: "_A_VALIDATED_JSON_NO_ELEMENTS_",
                }),
              !this.readonly ?
                h("li", {
                  class: "a_list_group__item",
                }, [
                  h(AElement, {
                    id: this.btnIdAdd,
                    class: "a_btn a_btn_secondary test_add a_width_100",
                    disabled: this.disabled,
                    extra: {
                      elementLabel: this.elementLabelTranslated,
                    },
                    iconLeft: Plus,
                    text: "_A_VALIDATED_JSON_NO_ELEMENTS_ADD_ELEMENT_{{elementLabel}}_",
                    type: "button",
                    onClick: this.openModalCreateListMode,
                  }),
                ]) :
                "",
            ]),
            this.isErrors && h(AErrorsText, {
              id: this.errorsId,
              errors: this.errors,
              errorsClass: this.errorsClass,
            }),


            this.isModalCreateListModeVisible ?
              h(AValidatedJsonModalCreateOrUpdate, {
                children: this.childrenFiltered,
                close: this.closeModalCreateListMode,
                elementLabelTranslated: this.elementLabelTranslated,
                isCreate: true,
                mode: "list",
                modelAll: this.listModeItems,
                typedBaseId: this.typedBaseId,
                typedChildren: this.typedChildren,
                uniqueChildrenIds: this.uniqueChildrenIds,
              }) :
              "",
          ]);
        },
      });
    }

    if (this.mode === "json") {
      return h(AFieldset, {
        ...this.$attrs,
        id: this.htmlIdLocal,
        class: [
          "a_validated_json a_validated_json_json",
          this.$attrs.class,
        ],
        dependencies: this.dependencies,
        extra: this.extra,
        errors: this.errors ? "_A_VALIDATED_JSON_ERROR_FIELDSET_" : undefined,
        helpText: this.helpText,
        hideHelpTextWithoutTranslation: this.hideHelpTextWithoutTranslation,
        isHide: this.isHide,
        isRender: this.isRender,
        label: this.label,
        labelClass: this.labelClass,
        labelDescription: this.labelDescription,
        hideLabelDescriptionWithoutTranslation: this.hideLabelDescriptionWithoutTranslation,
        labelScreenReader: this.labelScreenReader,
        modelDependencies: this.modelDependencies,
        required: this.required,
        slotName: "slotAppend",
      }, {
        slotAppend: () => {
          return h("div", {
            class: "a_column a_column_12",
          }, [
            h("ul", {
              class: ["a_list_group", this.readonly && this.readonlyValueParentClass],
            }, [
              this.isModelJsonModeEmpty ?
                h(ATranslation, {
                  class: "a_list_group__item",
                  tag: "li",
                  text: "_A_VALIDATED_JSON_NO_ELEMENTS_",
                }) :
                this.modelJsonModeSorted.map((item, index) => {
                  return h(AValidatedJsonItem, {
                    key: index,
                    children: this.childrenFiltered,
                    deactivateOrdering: true,
                    deactivatePreview: this.deactivatePreview,
                    elementLabel: this.elementLabelTranslated,
                    elementTemplate: this.elementTemplate,
                    errors: this.errors?.[item[AKeyId]],
                    hidePosition: this.hidePosition,
                    keyId: this.keyId,
                    mode: this.mode,
                    modelAll: this.modelJsonModeSorted,
                    modelIndex: index,
                    modelItem: item,
                    parentHtmlId: this.htmlIdLocal,
                    parentId: this.id,
                    readonly: this.readonly,
                    readonlyValueParentClass: this.readonlyValueParentClass,
                    typedBaseId: this.typedBaseId,
                    typedChildren: this.typedChildren,
                    uniqueChildrenIds: this.uniqueChildrenIds,
                    useFlatModel: this.useFlatModel,
                    onDelete: this.deleteJsonMode,
                    onUpdate: this.updateJsonMode,
                  });
                }),
              !this.readonly ?
                h("li", {
                  class: "a_list_group__item",
                }, [
                  h(AElement, {
                    id: this.btnIdAdd,
                    class: "a_btn a_btn_secondary test_add a_width_100",
                    disabled: this.disabled,
                    extra: {
                      elementLabel: this.elementLabelTranslated,
                    },
                    iconLeft: Plus,
                    text: "_A_VALIDATED_JSON_NO_ELEMENTS_ADD_ELEMENT_{{elementLabel}}_",
                    type: "button",
                    onClick: this.openModalCreateJsonMode,
                  }),
                ]) :
                "",
            ]),

            this.isErrors && h(AErrorsText, {
              id: this.errorsId,
              errors: this.errors,
              errorsClass: this.errorsClass,
            }),

            this.isModalCreateJsonModeVisible ?
              h(AValidatedJsonModalCreateOrUpdate, {
                children: this.childrenFiltered,
                close: this.closeModalCreateJsonMode,
                elementLabelTranslated: this.elementLabelTranslated,
                isCreate: true,
                keyId: this.keyId,
                mode: "json",
                modelAll: this.modelJsonModeSorted,
                typedBaseId: this.typedBaseId,
                typedChildren: this.typedChildren,
                uniqueChildrenIds: this.uniqueChildrenIds,
              }) :
              "",
          ]);
        },
      });
    }
  },
};
