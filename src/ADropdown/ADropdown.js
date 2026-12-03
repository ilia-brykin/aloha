import {
  computed,
  h,
  onBeforeUnmount,
  onMounted,
  ref,
  Teleport,
  toRef,
  withDirectives,
} from "vue";

import AElement from "../AElement/AElement";
import AIcon from "../AIcon/AIcon";

import APopupAPI from "../compositionAPI/APopupAPI";
import ActionsAPI from "./compositionAPI/ActionsAPI";
import AttributesAPI from "./compositionAPI/AttributesAPI";
import ClassAPI from "./compositionAPI/ClassAPI";
import EventsAPI from "./compositionAPI/EventsAPI";
import FocusAPI from "./compositionAPI/FocusAPI";
import PopoverAPI from "./compositionAPI/PopoverAPI";
import PopperContainerAPI from "../ATooltip/compositionAPI/PopperContainerAPI";
import RefsAPI from "./compositionAPI/RefsAPI";
import ToggleAPI from "./compositionAPI/ToggleAPI";

import ADropdownGroup from "./ADropdownGroup";
import AOnHooks from "../directives/AOnHooks";
import APlacements from "../const/placements";
import {
  focusableSelector,
} from "../const/AFocusableElements";
import {
  difference,
  uniqueId,
} from "lodash-es";

const ChevronDown = `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-chevron-down" viewBox="0 0 16 16">
  <path fill-rule="evenodd" d="M1.646 4.646a.5.5 0 0 1 .708 0L8 10.293l5.646-5.647a.5.5 0 0 1 .708.708l-6 6a.5.5 0 0 1-.708 0l-6-6a.5.5 0 0 1 0-.708"/>
</svg>`;

export default {
  name: "ADropdown",
  inheritAttrs: false,
  props: {
    actions: {
      type: Array,
      required: false,
      default: () => [],
    },
    alwaysTranslate: {
      type: Boolean,
      required: false,
    },
    buttonAttributes: {
      type: Object,
      required: false,
      default: () => ({}),
    },
    buttonClass: {
      type: [String, Object],
      required: false,
      default: "a_btn a_btn_secondary",
    },
    buttonIconAttributes: {
      type: Object,
      required: false,
      default: () => ({}),
    },
    buttonIconClass: {
      type: String,
      required: false,
      default: undefined,
    },
    buttonIconLeft: {
      type: [String, Object],
      required: false,
      default: undefined,
    },
    buttonIconRight: {
      type: [String, Object],
      required: false,
      default: undefined,
    },
    buttonIconTag: {
      type: String,
      required: false,
      default: undefined,
    },
    buttonIsTitleHtml: {
      type: Boolean,
      required: false,
    },
    buttonLoading: {
      type: Boolean,
      required: false,
      default: false,
    },
    buttonLoadingAlign: {
      type: String,
      required: false,
      default: "right",
      validator: value => ["right", "left"].indexOf(value) !== -1,
    },
    buttonLoadingClass: {
      type: [String, Object],
      required: false,
      default: "a_spinner_small",
    },
    buttonPrevent: {
      type: Boolean,
      required: false,
    },
    buttonStop: {
      type: Boolean,
      required: false,
    },
    buttonTag: {
      type: String,
      required: false,
      default: "button",
    },
    buttonText: {
      type: [String, Number, Object, Array],
      required: false,
      default: undefined,
    },
    buttonTextAriaHidden: {
      type: Boolean,
      required: false,
      default: false,
    },
    buttonTextClass: {
      type: String,
      required: false,
      default: undefined,
    },
    buttonTextScreenReader: {
      type: [String, Number, Object, Array],
      required: false,
      default: undefined,
    },
    buttonTitle: {
      type: [String, Number, Object, Array],
      required: false,
      default: undefined,
    },
    buttonTitlePlacement: {
      type: String,
      required: false,
      default: "top",
      validator: value => ["top", "left", "bottom", "right"].indexOf(value) !== -1,
    },
    caretIcon: {
      type: String,
      required: false,
      default: ChevronDown,
    },
    class: {
      type: [String, Object],
      required: false,
      default: undefined,
    },
    disabled: {
      type: Boolean,
      required: false,
    },
    dropdownAttributes: {
      type: Object,
      required: false,
      default: () => ({}),
    },
    dropdownClass: {
      type: String,
      required: false,
      default: undefined,
    },
    dropdownRenderDefault: {
      type: Boolean,
      required: false,
    },
    dropdownTag: {
      type: String,
      required: false,
      default: "ul",
    },
    elementsForArrows: {
      type: String,
      required: false,
      default: focusableSelector,
    },
    extra: {
      type: Object,
      required: false,
      default: undefined,
    },
    keyGroup: {
      type: [String, Number, Array],
      required: false,
      default: undefined,
    },
    keyGroupLabelCallback: {
      type: Function,
      required: false,
      default: undefined,
    },
    floatingFlip: {
      type: Object,
      required: false,

      /*
       * mainAxis?: boolean;
       * crossAxis?: boolean;
       * fallbackAxisSideDirection?: 'none' | 'start' | 'end';
       * flipAlignment?: boolean;
       * fallbackPlacements?: Array<Placement>;
       * fallbackStrategy?: 'bestFit' | 'initialPlacement';
       */
      default: () => ({}),
    },
    floatingShift: {
      type: Object,
      required: false,
      default: () => ({
        use: true,
        crossAxis: true,
        padding: 20,
      }),
    },
    hasCaret: {
      type: Boolean,
      required: false,
      default: true,
    },
    id: {
      type: String,
      required: false,
      default: () => uniqueId("a_dropdown_"),
    },
    inBody: {
      type: Boolean,
      required: false,
      default: false,
    },
    isCloseByClickInside: {
      type: Boolean,
      required: false,
      default: true,
    },
    isCloseByClickOutside: {
      type: Boolean,
      required: false,
      default: true,
    },
    isCloseByButtonInvisibleInViewport: {
      type: Boolean,
      required: false,
      default: true,
    },
    isHideWithoutActionAndSlot: {
      type: Boolean,
      required: false,
      default: true,
    },
    isListWidthSameWithButton: {
      type: Boolean,
      required: false,
    },
    lockArrowsNavigation: {
      type: Boolean,
      required: false,
      default: true,
    },
    lockTabNavigation: {
      type: Boolean,
      required: false,
      default: true,
    },
    menuWidth: {
      type: Number,
      required: false,
      default: undefined,
    },
    persist: {
      type: Boolean,
      required: false,
      default: true,
    },
    placement: {
      type: String,
      required: false,
      default: "bottom-start",
      validator: placement => APlacements.indexOf(placement) !== -1,
    },
    popperContainerId: {
      type: String,
      required: false,
      default: "a_tooltip_container",
    },
    readonly: {
      type: Boolean,
      required: false,
      default: false,
    },
    sortOrderGroup: {
      type: String,
      required: false,
      default: undefined,
      validator: value => ["asc", "desc"].indexOf(value) !== -1,
    },
    triggers: {
      type: Array,
      required: false,
      default: () => ["click"],
      validator: value => difference(value, ["click", "hover", "focus"]).length === 0,
    },
    useEscape: {
      type: Boolean,
      required: false,
      default: true,
    },
    useRem: {
      type: Boolean,
      required: false,
      default: true,
    },
  },
  emits: [
    "open",
    "close",
  ],
  setup(props, context) {
    const elementsForArrows = toRef(props, "elementsForArrows");
    const id = toRef(props, "id");

    const isMounted = ref(false);

    const {
      closePopup,
      openPopup,
    } = APopupAPI();

    const {
      dropdownButtonRef,
      dropdownRef,
    } = RefsAPI();

    const {
      actionsFiltered,
      hasActions,
      hasTemplateActions,
    } = ActionsAPI(props);

    // WAI-ARIA menu only when the dropdown is built from actions; own content (slot dropdown, type template) is a disclosure
    const isMenu = computed(() => {
      return hasActions.value &&
        !context.slots.dropdown &&
        !hasTemplateActions.value;
    });

    // the menu items for the arrows, without disabled ones
    const arrowsSelector = computed(() => {
      return isMenu.value ?
        "[role=\"menuitem\"]:not([disabled]):not([aria-disabled=\"true\"])" :
        elementsForArrows.value;
    });

    const {
      getElementsForArrows,
      setFocusToFirstElement,
      setFocusToLastElement,
    } = FocusAPI(props, {
      arrowsSelector,
      dropdownRef,
    });

    const {
      destroyPopover,
      startPopper,
    } = PopoverAPI(props, {
      dropdownButtonRef,
      dropdownRef,
      onReferenceHidden,
    });

    const {
      buttonWidth,
      destroyEventCloseClick,
      destroyEventPressArrows,
      initWasOpened,
      onClose,
      onKeydown,
      onOpen,
      onToggle,
      statusExpanded,
      timerCloseHover,
      triggerOpen,
      wasOpened,
    } = ToggleAPI(props, context, {
      closePopup,
      destroyPopover,
      dropdownButtonRef,
      dropdownRef,
      getElementsForArrows,
      openPopup,
      setFocusToFirstElement,
      setFocusToLastElement,
      startPopper,
    });

    const {
      eventsLocal,
      eventsMenu,
    } = EventsAPI(props, {
      onToggle,
      onKeydown,
      onOpen,
      onClose,
      timerCloseHover,
      triggerOpen,
    });

    const {
      idLocal,
      buttonAttributesDisabled,
      buttonAttributesLocal,
      buttonTagLocal,
      dropdownAttributesLocal,
      isMenuRendered,
      menuId,
    } = AttributesAPI(props, {
      eventsMenu,
      isMenu,
      statusExpanded,
      wasOpened,
    });

    const {
      addPopperContainerInBody,
      popperContainerIdSelector,
    } = PopperContainerAPI(props);

    const {
      buttonClassLocal,
    } = ClassAPI(props);

    function onReferenceHidden() {
      onClose({
        isFocusButton: false,
        trigger: "referenceHidden",
      });
    }

    initWasOpened();

    onMounted(() => {
      isMounted.value = true;
      addPopperContainerInBody();
    });

    onBeforeUnmount(() => {
      destroyEventCloseClick();
      destroyEventPressArrows();
      destroyPopover();
      closePopup({
        id: id.value,
      });
    });

    return {
      actionsFiltered,
      buttonAttributesDisabled,
      buttonAttributesLocal,
      buttonClassLocal,
      buttonTagLocal,
      buttonWidth,
      dropdownAttributesLocal,
      dropdownButtonRef,
      dropdownRef,
      eventsLocal,
      hasActions,
      idLocal,
      isMenu,
      isMenuRendered,
      isMounted,
      menuId,
      onClose,
      onOpen,
      popperContainerIdSelector,
      startPopper,
      statusExpanded,
    };
  },
  render() {
    if (!this.isMounted) {
      return null;
    }

    if (this.isHideWithoutActionAndSlot &&
      !this.hasActions &&
      !this.$slots.dropdown) {
      return null;
    }
    return [
      h(AElement, {
        ref: "dropdownButtonRef",
        ...this.$attrs,
        id: this.idLocal,
        alwaysTranslate: this.alwaysTranslate,
        tag: this.buttonTagLocal,
        class: this.buttonClassLocal,
        text: this.buttonText,
        textScreenReader: this.buttonTextScreenReader ??
          (this.buttonText || this.buttonTitle || this.$attrs.ariaLabel || this.$attrs["aria-label"] ?
            undefined :
            "_A_DROPDOWN_BUTTON_SCREEN_READER_"),
        textAriaHidden: this.buttonTextAriaHidden,
        textClass: this.buttonTextClass,
        title: this.buttonTitle,
        isTitleHtml: this.buttonIsTitleHtml,
        titlePlacement: this.buttonTitlePlacement,
        loading: this.buttonLoading,
        loadingClass: this.buttonLoadingClass,
        loadingAlign: this.buttonLoadingAlign,
        iconLeft: this.buttonIconLeft,
        iconRight: this.buttonIconRight,
        iconClass: this.buttonIconClass,
        iconAttributes: this.buttonIconAttributes,
        iconTag: this.buttonIconTag,
        prevent: this.buttonPrevent,
        stop: this.buttonStop,
        extra: this.extra,
        type: "button",
        attributes: this.buttonAttributesLocal,
        ...this.buttonAttributesDisabled,
        ...this.eventsLocal,
      }, {
        default: () => {
          return this.$slots.button && this.$slots.button();
        },
        buttonAppend: () => {
          return this.hasCaret && !this.readonly && h(AIcon, {
            class: "a_dropdown__caret",
            icon: this.caretIcon,
          });
        },
      }),
      h(Teleport, {
        to: this.popperContainerIdSelector,
        disabled: !this.inBody,
      }, [
        this.isMenuRendered && withDirectives(h(
          "div",
          {
            ref: "dropdownRef",
            "aria-hidden": this.statusExpanded ? undefined : "true",
            ...this.dropdownAttributesLocal,
          },
          [
            h(this.dropdownTag, {
              id: this.menuId,
              role: this.isMenu ? "menu" : undefined,
              "aria-labelledby": this.isMenu ? this.idLocal : undefined,
            }, [
              this.$slots.dropdown && this.$slots.dropdown(),
              this.hasActions && h(ADropdownGroup, {
                actions: this.actionsFiltered,
                alwaysTranslate: this.alwaysTranslate,
                dropdownId: this.idLocal,
                isMenu: this.isMenu,
              }, this.$slots),
            ]),
          ],
        ), [
          [AOnHooks, {
            mounted: this.startPopper,
          }],
        ]),
      ]),
    ];
  },
};
