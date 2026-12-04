import {
  h,
} from "vue";

import AForm from "../ui/AForm/AForm";
import AModal from "../AModal/AModal";
import ATranslation from "../ATranslation/ATranslation";

import BodyHtmlAPI from "../AModal/compositionAPI/BodyHtmlAPI";
import DataFormAPI from "./compositionAPI/DataFormAPI";
import UpdateModalAPI from "./compositionAPI/UpdateModalAPI";

import {
  getPropDefault,
} from "../plugins/AComponentsPlugin";
import {
  uniqueId,
} from "lodash-es";

// @vue/component
export default {
  name: "AModalForm",
  inheritAttrs: false,
  props: {
    alwaysTranslate: {
      type: Boolean,
      required: false,
    },
    backdropZIndex: {
      type: Number,
      required: false,
      default: undefined,
    },
    bodyHtml: {
      type: String,
      required: false,
      default: "",
    },
    bodyHtmlClass: {
      type: [String, Array, Object],
      required: false,
      default: undefined,
    },
    classColumns: {
      type: [String, Object],
      required: false,
      default: undefined,
    },
    classColumnDefault: {
      type: [String, Object],
      required: false,
      default: undefined,
    },
    classExtra: {
      type: [String, Object],
      required: false,
      default: "a_modal_class_extra",
    },
    close: {
      type: Function,
      required: true,
    },
    closeButtonClass: {
      type: [String, Array, Object],
      required: false,
      default: () => getPropDefault({
        componentName: "AModalForm",
        propName: "closeButtonClass",
        defaultValue: "a_btn a_btn_secondary",
      }),
    },
    closeButtonId: {
      type: String,
      required: false,
      default: undefined,
    },
    closeButtonText: {
      type: String,
      required: false,
      default: () => getPropDefault({
        componentName: "AModalForm",
        propName: "closeButtonText",
        defaultValue: "_A_MODAL_BTN_CANCEL_",
      }),
    },
    closeButtonTextScreenReaderFooter: {
      type: String,
      required: false,
      default: () => getPropDefault({ componentName: "AModalForm", propName: "closeButtonTextScreenReaderFooter" }),
    },
    closeButtonTextScreenReaderHeader: {
      type: String,
      required: false,
      default: () => getPropDefault({
        componentName: "AModalForm",
        propName: "closeButtonTextScreenReaderHeader",
        defaultValue: "_A_MODAL_BTN_TEXT_SCREEN_READER_CLOSE_HEADER_",
      }),
    },
    dataForm: {
      type: Array,
      required: false,
      default: () => [],
    },
    disabled: {
      type: Boolean,
      required: false,
      default: false,
    },
    disabledSave: {
      type: Boolean,
      required: false,
      default: false,
    },
    errors: {
      type: Object,
      required: false,
      default: () => ({}),
    },
    extra: {
      type: Object,
      required: false,
      default: undefined,
    },
    focusStartId: {
      type: String,
      required: false,
      default: undefined,
    },
    headerTag: {
      type: String,
      required: false,
      default: () => getPropDefault({ componentName: "AModalForm", propName: "headerTag", defaultValue: "h2" }),
    },
    headerText: {
      type: String,
      required: false,
      default: undefined,
    },
    hideFooter: {
      type: Boolean,
      required: false,
    },
    hideHeader: {
      type: Boolean,
      required: false,
    },
    id: {
      type: String,
      required: false,
      default: () => uniqueId("a_modal_form_"),
    },
    idPrefix: {
      type: String,
      required: false,
      default: () => getPropDefault({ componentName: "AModalForm", propName: "idPrefix" }),
    },
    isCloseButtonHide: {
      type: Boolean,
      required: false,
      default: () => getPropDefault({
        componentName: "AModalForm",
        propName: "isCloseButtonHide",
        defaultValue: false,
      }),
    },
    isConfirm: {
      type: Boolean,
      required: false,
    },
    isDataFormHide: {
      type: Boolean,
      required: false,
      default: () => getPropDefault({ componentName: "AModalForm", propName: "isDataFormHide", defaultValue: false }),
    },
    isDataFormRender: {
      type: Boolean,
      required: false,
      default: () => getPropDefault({ componentName: "AModalForm", propName: "isDataFormRender", defaultValue: true }),
    },
    isFooterSticky: {
      type: Boolean,
      required: false,
      default: () => getPropDefault({ componentName: "AModalForm", propName: "isFooterSticky", defaultValue: false }),
    },
    isModalHidden: {
      type: Boolean,
      required: false,
      default: false,
    },
    isRequired: {
      type: Boolean,
      required: false,
      default: () => getPropDefault({ componentName: "AModalForm", propName: "isRequired", defaultValue: false }),
    },
    isSaveButtonHide: {
      type: Boolean,
      required: false,
      default: () => getPropDefault({ componentName: "AModalForm", propName: "isSaveButtonHide", defaultValue: false }),
    },
    isLoadingContent: {
      type: Boolean,
      required: false,
    },
    loading: {
      type: Boolean,
      required: false,
    },
    modalClass: {
      type: [String, Object],
      required: false,
      default: () => getPropDefault({ componentName: "AModalForm", propName: "modalClass" }),
    },
    modalStyle: {
      type: [String, Object],
      required: false,
      default: () => getPropDefault({ componentName: "AModalForm", propName: "modalStyle" }),
    },
    modelValue: {
      type: Object,
      required: false,
      default: undefined,
    },
    save: {
      type: Function,
      required: false,
      default: undefined,
    },
    saveButtonClass: {
      type: [String, Array, Object],
      required: false,
      default: () => getPropDefault({
        componentName: "AModalForm",
        propName: "saveButtonClass",
        defaultValue: "a_btn a_btn_primary",
      }),
    },
    saveButtonId: {
      type: String,
      required: false,
      default: undefined,
    },
    saveButtonText: {
      type: String,
      required: false,
      default: () => getPropDefault({
        componentName: "AModalForm",
        propName: "saveButtonText",
        defaultValue: "_A_MODAL_BTN_SAVE_",
      }),
    },
    saveButtonTextScreenReader: {
      type: String,
      required: false,
      default: () => getPropDefault({ componentName: "AModalForm", propName: "saveButtonTextScreenReader" }),
    },
    selectorClose: {
      type: [String, Array],
      required: false,
      default: () => getPropDefault({ componentName: "AModalForm", propName: "selectorClose" }),
    },
    selectorCloseIds: {
      type: [String, Array],
      required: false,
      default: () => getPropDefault({ componentName: "AModalForm", propName: "selectorCloseIds" }),
    },
    size: {
      type: String,
      validator: value => ["small", "large", "xl", "xxl", "fullscreen"].indexOf(value) !== -1,
      default: () => getPropDefault({ componentName: "AModalForm", propName: "size" }),
    },
    skeleton: {
      type: [Boolean, Object],
      required: false,
      default: () => getPropDefault({ componentName: "AModalForm", propName: "skeleton", defaultValue: false }),
    },
    stop: {
      type: Boolean,
      required: false,
    },
    teleportSelector: {
      type: String,
      required: false,
      default: () => getPropDefault({
        componentName: "AModalForm",
        propName: "teleportSelector",
        defaultValue: "body",
      }),
    },
    textErrorHeader: {
      type: String,
      required: false,
      default: undefined,
    },
    textRequired: {
      type: String,
      required: false,
      default: () => getPropDefault({ componentName: "AModalForm", propName: "textRequired" }),
    },
    useEscape: {
      type: Boolean,
      required: false,
      default: () => getPropDefault({ componentName: "AModalForm", propName: "useEscape", defaultValue: true }),
    },
    useFlatErrors: {
      type: Boolean,
      required: false,
      default: true,
    },
    useFlatModel: {
      type: Boolean,
      required: false,
      default: true,
    },
    useFocusOnStart: {
      type: Boolean,
      required: false,
      default: true,
    },
    useHtmlIdAsKey: {
      type: Boolean,
      required: false,
      default: false,
    },
    zIndex: {
      type: Number,
      required: false,
      default: undefined,
    },
  },
  emits: [
    "change",
    "update:modelValue",
  ],
  setup(props, context) {
    const {
      bodyHtmlId,
    } = BodyHtmlAPI(props);

    const {
      hasDataForm,
    } = DataFormAPI(props);

    const {
      changeLocal,
      updateModelLocal,
    } = UpdateModalAPI(context);

    return {
      bodyHtmlId,
      changeLocal,
      hasDataForm,
      updateModelLocal,
    };
  },
  render() {
    return h(AModal, {
      alwaysTranslate: this.alwaysTranslate,
      backdropZIndex: this.backdropZIndex,
      classExtra: this.classExtra,
      close: this.close,
      closeButtonClass: this.closeButtonClass,
      closeButtonId: this.closeButtonId,
      closeButtonText: this.closeButtonText,
      closeButtonTextScreenReaderFooter: this.closeButtonTextScreenReaderFooter,
      closeButtonTextScreenReaderHeader: this.closeButtonTextScreenReaderHeader,
      disabled: this.disabled,
      disabledSave: this.disabledSave,
      extra: this.extra,
      focusStartId: this.focusStartId,
      headerTag: this.headerTag,
      headerText: this.headerText,
      hideFooter: this.hideFooter,
      hideHeader: this.hideHeader,
      id: this.id,
      isCloseButtonHide: this.isCloseButtonHide,
      isConfirm: this.isConfirm,
      isFooterSticky: this.isFooterSticky,
      isModalHidden: this.isModalHidden,
      isSaveButtonHide: this.isSaveButtonHide,
      isLoadingContent: this.isLoadingContent,
      loading: this.loading,
      skeleton: this.skeleton,
      modalClass: this.modalClass,
      modalStyle: this.modalStyle,
      save: this.save,
      saveButtonClass: this.saveButtonClass,
      saveButtonId: this.saveButtonId,
      saveButtonText: this.saveButtonText,
      saveButtonTextScreenReader: this.saveButtonTextScreenReader,
      selectorClose: this.selectorClose,
      selectorCloseIds: this.selectorCloseIds,
      size: this.size,
      stop: this.stop,
      teleportSelector: this.teleportSelector,
      useEscape: this.useEscape,
      useFocusOnStart: this.useFocusOnStart,
      zIndex: this.zIndex,
      "aria-describedby": this.bodyHtmlId,
    }, {
      ...this.$slots || {},
      modalBody: () => [
        this.$slots.modalBodyPrepend && this.$slots.modalBodyPrepend(),
        this.bodyHtml && h(ATranslation, {
          id: this.bodyHtmlId,
          alwaysTranslate: this.alwaysTranslate,
          class: this.bodyHtmlClass,
          html: this.bodyHtml,
          extra: this.extra,
        }),
        this.hasDataForm && h(AForm, {
          alwaysTranslate: this.alwaysTranslate,
          classColumns: this.classColumns,
          classColumnDefault: this.classColumnDefault,
          modelValue: this.modelValue,
          data: this.dataForm,
          errors: this.errors,
          idPrefix: this.idPrefix,
          isRequired: this.isRequired,
          textRequired: this.textRequired,
          textErrorHeader: this.textErrorHeader,
          isHide: this.isDataFormHide,
          isRender: this.isDataFormRender,
          useFlatErrors: this.useFlatErrors,
          useFlatModel: this.useFlatModel,
          useHtmlIdAsKey: this.useHtmlIdAsKey,
          "onUpdate:modelValue": this.updateModelLocal,
          onChange: this.changeLocal,
          // Enter in a field (submit of the form) saves, like the save button, if it can be used
          onSubmit: () => {
            if (this.save && !this.disabled && !this.disabledSave && !this.loading && !this.isSaveButtonHide) {
              this.save();
            }
          },
        }, this.$slots),
        this.$slots.modalBodyAppend && this.$slots.modalBodyAppend(),
      ],
    });
  },
};
