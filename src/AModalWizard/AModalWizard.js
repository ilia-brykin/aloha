import {
  computed,
  h,
  ref,
  watch,
} from "vue";

import AModal from "../AModal/AModal";
import AWizard from "../AWizard/AWizard";

import EmitsAPI from "./compositionAPI/EmitsAPI";
import IdsAPI from "./compositionAPI/IdsAPI";
import ScrollAPI from "./compositionAPI/ScrollAPI";
import VisibleAPI from "./compositionAPI/VisibleAPI";

import {
  ExclamationCircleFill,
  XCircleFill,
} from "../AWizard/utils/icons";
import {
  getPropDefault,
} from "../plugins/AComponentsPlugin";
import {
  isNil,
  uniqueId,
} from "lodash-es";

// @vue/component
export default {
  name: "AModalWizard",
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
    classExtra: {
      type: [String, Object],
      required: false,
      default: "a_modal_class_extra",
    },
    classWizardExtra: {
      type: [String, Object],
      required: false,
      default: "a_wizard_class_extra",
    },
    close: {
      type: Function,
      required: true,
    },
    closeButtonAttributes: {
      type: Object,
      required: false,
      default: () => ({}),
    },
    closeButtonClass: {
      type: [String, Array, Object],
      required: false,
      default: () => getPropDefault({
        componentName: "AModalWizard",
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
        componentName: "AModalWizard",
        propName: "closeButtonText",
        defaultValue: "_A_MODAL_BTN_CANCEL_",
      }),
    },
    closeButtonTextScreenReaderFooter: {
      type: String,
      required: false,
      default: () => getPropDefault({ componentName: "AModalWizard", propName: "closeButtonTextScreenReaderFooter" }),
    },
    closeButtonTextScreenReaderHeader: {
      type: String,
      required: false,
      default: () => getPropDefault({
        componentName: "AModalWizard",
        propName: "closeButtonTextScreenReaderHeader",
        defaultValue: "_A_MODAL_BTN_TEXT_SCREEN_READER_CLOSE_HEADER_",
      }),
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
      default: () => getPropDefault({ componentName: "AModalWizard", propName: "headerTag", defaultValue: "h2" }),
    },
    headerText: {
      type: String,
      required: false,
      default: undefined,
    },
    hideHeader: {
      type: Boolean,
      required: false,
    },
    isCloseButtonHide: {
      type: Boolean,
      required: false,
      default: () => getPropDefault({
        componentName: "AModalWizard",
        propName: "isCloseButtonHide",
        defaultValue: false,
      }),
    },
    isFooterSticky: {
      type: Boolean,
      required: false,
      default: () => getPropDefault({ componentName: "AModalWizard", propName: "isFooterSticky", defaultValue: false }),
    },
    // the save button only on the last step of the wizard
    isSaveButtonLastStepOnly: {
      type: Boolean,
      required: false,
      default: () => getPropDefault({
        componentName: "AModalWizard",
        propName: "isSaveButtonLastStepOnly",
        defaultValue: false,
      }),
    },
    isSaveButtonHide: {
      type: Boolean,
      required: false,
      default: () => getPropDefault({
        componentName: "AModalWizard",
        propName: "isSaveButtonHide",
        defaultValue: false,
      }),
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
      default: () => getPropDefault({ componentName: "AModalWizard", propName: "modalClass" }),
    },
    modalStyle: {
      type: [String, Object],
      required: false,
      default: () => getPropDefault({ componentName: "AModalWizard", propName: "modalStyle" }),
    },
    save: {
      type: Function,
      required: false,
      default: undefined,
    },
    saveButtonAttributes: {
      type: Object,
      required: false,
      default: () => ({}),
    },
    saveButtonClass: {
      type: [String, Array, Object],
      required: false,
      default: () => getPropDefault({
        componentName: "AModalWizard",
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
        componentName: "AModalWizard",
        propName: "saveButtonText",
        defaultValue: "_A_MODAL_BTN_SAVE_",
      }),
    },
    saveButtonTextScreenReader: {
      type: String,
      required: false,
      default: () => getPropDefault({ componentName: "AModalWizard", propName: "saveButtonTextScreenReader" }),
    },
    selectorClose: {
      type: [String, Array],
      required: false,
      default: () => getPropDefault({ componentName: "AModalWizard", propName: "selectorClose" }),
    },
    selectorCloseIds: {
      type: [String, Array],
      required: false,
      default: () => getPropDefault({ componentName: "AModalWizard", propName: "selectorCloseIds" }),
    },
    showCloseButtonHeader: {
      type: Boolean,
      required: false,
      default: true,
    },
    size: {
      type: String,
      validator: value => ["small", "large", "xl", "xxl", "fullscreen"].indexOf(value) !== -1,
      default: () => getPropDefault({ componentName: "AModalWizard", propName: "size" }),
    },
    skeleton: {
      type: [Boolean, Object],
      required: false,
      default: () => getPropDefault({ componentName: "AModalWizard", propName: "skeleton", defaultValue: false }),
    },
    stop: {
      type: Boolean,
      required: false,
    },
    useEscape: {
      type: Boolean,
      required: false,
      default: () => getPropDefault({ componentName: "AModalWizard", propName: "useEscape", defaultValue: true }),
    },
    useFocusOnStart: {
      type: Boolean,
      required: false,
      default: true,
    },
    zIndex: {
      type: Number,
      required: false,
      default: undefined,
    },

    /*
     * WIZARD
     * the modal is named by its heading, the wizard in it needs no own name
     */
    ariaLabel: {
      type: String,
      required: false,
      default: "",
    },
    ariaLabelSteps: {
      type: String,
      required: false,
      default: "_A_WIZARD_STEPS_ARIA_LABEL_",
    },
    backButtonAttributes: {
      type: Object,
      required: false,
      default: () => ({}),
    },
    backButtonClass: {
      type: [String, Array, Object],
      required: false,
      default: "a_btn a_btn_secondary",
    },
    backButtonIconLeft: {
      type: String,
      required: false,
      default: undefined,
    },
    backButtonIconRight: {
      type: String,
      required: false,
      default: undefined,
    },
    backButtonText: {
      type: String,
      required: false,
      default: "_A_WIZARD_PREVIOUS_",
    },
    beforeStepChange: {
      type: Function,
      required: false,
      default: undefined,
    },
    backButtonTitle: {
      type: String,
      required: false,
      default: "_A_WIZARD_PREVIOUS_TITLE_",
    },
    forwardButtonAttributes: {
      type: Object,
      required: false,
      default: () => ({}),
    },
    forwardButtonClass: {
      type: [String, Array, Object],
      required: false,
      default: "a_btn a_btn_secondary",
    },
    forwardButtonIconLeft: {
      type: String,
      required: false,
      default: undefined,
    },
    forwardButtonIconRight: {
      type: String,
      required: false,
      default: undefined,
    },
    forwardButtonText: {
      type: String,
      required: false,
      default: "_A_WIZARD_NEXT_",
    },
    finishButtonAttributes: {
      type: Object,
      required: false,
      default: () => ({}),
    },
    finishButtonClass: {
      type: [String, Array, Object],
      required: false,
      default: "a_btn a_btn_primary",
    },
    finishButtonText: {
      type: String,
      required: false,
      default: undefined,
    },
    forwardButtonTitle: {
      type: String,
      required: false,
      default: "_A_WIZARD_NEXT_TITLE_",
    },
    hasFocusJump: {
      type: Boolean,
      required: false,
      default: true,
    },
    id: {
      type: String,
      required: false,
      default: () => uniqueId("a_modal_wizard_"),
    },
    isBackButtonDisabled: {
      type: Boolean,
      required: false,
      default: false,
    },
    isBackButtonHide: {
      type: Boolean,
      required: false,
    },
    isBackFirstButtonHide: {
      type: Boolean,
      required: false,
    },
    isBackStepButtonDisabled: {
      type: Boolean,
      required: false,
      default: false,
    },
    isButtonsLoading: {
      type: Boolean,
      required: false,
    },
    isControlOutside: {
      type: Boolean,
      required: false,
      default: false,
    },
    isForwardButtonDisabled: {
      type: Boolean,
      required: false,
      default: false,
    },
    isForwardButtonHide: {
      type: Boolean,
      required: false,
    },
    isForwardLastButtonHide: {
      type: Boolean,
      required: false,
    },
    isForwardStepButtonDisabled: {
      type: Boolean,
      required: false,
      default: true,
    },
    isMobile: {
      type: Boolean,
      required: false,
      default: false,
    },
    isStepNumberVisible: {
      type: Boolean,
      required: false,
      default: true,
    },
    isStepsJustified: {
      type: Boolean,
      required: false,
      default: true,
    },
    keyId: {
      type: String,
      required: false,
      default: undefined,
    },
    scrollToTopOnStepChange: {
      type: Boolean,
      default: true,
    },
    showOnlyActiveStepMobile: {
      type: Boolean,
      required: false,
      default: true,
    },
    isStepHeadingVisible: {
      type: Boolean,
      required: false,
    },
    stepHeadingTag: {
      type: String,
      required: false,
      default: "h3",
    },
    stepActive: {
      type: Number,
      default: undefined,
    },
    stepIconError: {
      type: String,
      required: false,
      default: XCircleFill,
    },
    stepIconErrorText: {
      type: String,
      required: false,
      default: "_A_WIZARD_STEP_ERROR_",
    },
    stepIconWarning: {
      type: String,
      required: false,
      default: ExclamationCircleFill,
    },
    stepIconWarningText: {
      type: String,
      required: false,
      default: "_A_WIZARD_STEP_WARNING_",
    },
    steps: {
      type: Array,
      default: () => [],
    },
    stepsProgressbarText: {
      type: String,
      required: false,
      default: "_A_WIZARD_STEPS_PROGRESSBAR_TEXT_{{stepActive}}_{{stepsCount}}_",
    },
    subType: {
      type: String,
      required: false,
      default: undefined,
      validator: (value, props) => {
        const validSubTypes = {
          arrows: [],
          basic: [],
          line: ["square", "circle", "square-bordered", "circle-bordered"],
          round: [],
        };

        if (props) {
          if (props.type in validSubTypes) {
            return isNil(value) || validSubTypes[props.type].indexOf(value) !== -1;
          }
        } else {
          return ["square", "circle", "square-bordered", "circle-bordered"].indexOf(value) !== -1;
        }

        return false;
      },
    },
    stepsVisited: {
      type: Object,
      default: undefined,
    },
    type: {
      type: String,
      required: false,
      default: "basic",
      validator: value => ["arrows", "line", "round", "basic"].indexOf(value) !== -1,
    },
  },
  emits: [
    "changeStep",
    "finish",
    "goStepBack",
    "goStepForward",
  ],
  setup(props, context) {
    const {
      footerId,
      wizardId,
    } = IdsAPI(props);

    const {
      initWizard,
      isWizardVisible,
    } = VisibleAPI();

    const {
      modalBodyRef,
      scrollToTop,
    } = ScrollAPI(props);

    const {
      changeStepLocal,
      goStepBackLocal,
      goStepForwardLocal,
    } = EmitsAPI(context, {
      scrollToTop,
    });

    initWizard();

    // the active step for isSaveButtonLastStepOnly: from changeStep, or from stepActive with isControlOutside
    const stepActiveCurrent = ref(0);
    watch(() => props.stepActive, value => {
      if (!isNil(value)) {
        stepActiveCurrent.value = value;
      }
    }, { immediate: true });

    const changeStep = arg => {
      stepActiveCurrent.value = arg.stepIndex;
      changeStepLocal(arg);
    };

    const isSaveButtonHideLocal = computed(() => {
      if (props.isSaveButtonHide) {
        return true;
      }
      return props.isSaveButtonLastStepOnly && stepActiveCurrent.value < props.steps.length - 1;
    });

    return {
      changeStep,
      isSaveButtonHideLocal,
      footerId,
      changeStepLocal,
      goStepBackLocal,
      goStepForwardLocal,
      isWizardVisible,
      modalBodyRef,
      wizardId,
    };
  },
  render() {
    return h(AModal, {
      ref: "modalBodyRef",
      alwaysTranslate: this.alwaysTranslate,
      backdropZIndex: this.backdropZIndex,
      classExtra: this.classExtra,
      close: this.close,
      closeButtonAttributes: this.closeButtonAttributes,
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
      hideHeader: this.hideHeader,
      id: this.id,
      isCloseButtonHide: this.isCloseButtonHide,
      isFooterSticky: this.isFooterSticky,
      isSaveButtonHide: this.isSaveButtonHideLocal,
      isLoadingContent: this.isLoadingContent,
      loading: this.loading,
      skeleton: this.skeleton,
      modalClass: this.modalClass,
      modalStyle: this.modalStyle,
      save: this.save,
      saveButtonAttributes: this.saveButtonAttributes,
      saveButtonClass: this.saveButtonClass,
      saveButtonId: this.saveButtonId,
      saveButtonText: this.saveButtonText,
      saveButtonTextScreenReader: this.saveButtonTextScreenReader,
      selectorClose: this.selectorClose,
      selectorCloseIds: this.selectorCloseIds,
      showCloseButtonHeader: this.showCloseButtonHeader,
      size: this.size,
      stop: this.stop,
      useEscape: this.useEscape,
      useFocusOnStart: this.useFocusOnStart,
      zIndex: this.zIndex,
    }, {
      ...this.$slots || {},
      modalBody: () => [
        this.isWizardVisible && h(AWizard, {
          id: this.wizardId,
          "aria-label": this.ariaLabel,
          "aria-label-steps": this.ariaLabelSteps,
          beforeStepChange: this.beforeStepChange,
          finishButtonAttributes: this.finishButtonAttributes,
          finishButtonClass: this.finishButtonClass,
          finishButtonText: this.finishButtonText,
          isStepHeadingVisible: this.isStepHeadingVisible,
          stepHeadingTag: this.stepHeadingTag,
          backButtonAttributes: this.backButtonAttributes,
          backButtonClass: this.backButtonClass,
          backButtonIconLeft: this.backButtonIconLeft,
          backButtonIconRight: this.backButtonIconRight,
          backButtonText: this.backButtonText,
          backButtonTitle: this.backButtonTitle,
          classExtra: this.classWizardExtra,
          forwardButtonAttributes: this.forwardButtonAttributes,
          forwardButtonClass: this.forwardButtonClass,
          forwardButtonIconLeft: this.forwardButtonIconLeft,
          forwardButtonIconRight: this.forwardButtonIconRight,
          forwardButtonText: this.forwardButtonText,
          forwardButtonTitle: this.forwardButtonTitle,
          hasFocusJump: this.hasFocusJump,
          extra: this.extra,
          isBackButtonDisabled: this.isBackButtonDisabled,
          isBackButtonHide: this.isBackButtonHide,
          isBackFirstButtonHide: this.isBackFirstButtonHide,
          isBackStepButtonDisabled: this.isBackStepButtonDisabled,
          isButtonsLoading: this.isButtonsLoading,
          isControlOutside: this.isControlOutside,
          isForwardButtonDisabled: this.isForwardButtonDisabled,
          isForwardButtonHide: this.isForwardButtonHide,
          isForwardLastButtonHide: this.isForwardLastButtonHide,
          isForwardStepButtonDisabled: this.isForwardStepButtonDisabled,
          isMobile: this.isMobile,
          isStepNumberVisible: this.isStepNumberVisible,
          isStepsJustified: this.isStepsJustified,
          keyId: this.keyId,
          isToolbarBottom: true,
          isToolbarTop: false,
          showOnlyActiveStepMobile: this.showOnlyActiveStepMobile,
          stepActive: this.stepActive,
          stepIconError: this.stepIconError,
          stepIconErrorText: this.stepIconErrorText,
          stepIconWarning: this.stepIconWarning,
          stepIconWarningText: this.stepIconWarningText,
          steps: this.steps,
          stepsProgressbarText: this.stepsProgressbarText,
          stepsVisited: this.stepsVisited,
          subType: this.subType,
          toolbarBottomTeleportId: this.footerId,
          type: this.type,
          onChangeStep: this.changeStep,
          onFinish: arg => this.$emit("finish", arg),
          onGoStepBack: this.goStepBackLocal,
          onGoStepForward: this.goStepForwardLocal,
        }, this.$slots),
      ],
      modalFooterPrepend: () => [
        this.$slots.modalWizardFooterPrepend && this.$slots.modalWizardFooterPrepend(),
        h("div", {
          id: this.footerId,
        }),
        this.$slots.modalWizardFooterAppend && this.$slots.modalWizardFooterAppend(),
      ],
    });
  },
};
