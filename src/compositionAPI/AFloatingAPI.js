import {
  onBeforeUnmount,
  ref,
  toRef,
} from "vue";

import {
  arrow,
  autoPlacement,
  autoUpdate,
  computePosition,
  flip,
  limitShift,
  offset,
  shift,
} from "@floating-ui/vue";

import APlacements from "../const/placements";
import {
  getPropDefault,
} from "../plugins/AComponentsPlugin";
import {
  isReferenceHidden,
} from "../utils/isReferenceHidden";

import {
  isFunction,
  isNil,
  isPlainObject,
  omit,
} from "lodash-es";

// the side of the floating element where the arrow is
const ARROW_STATIC_SIDES = {
  top: "bottom",
  right: "left",
  bottom: "top",
  left: "right",
};

// the props of getFloatingProps, e.g. to pass them to a child component with the floating element
export const FLOATING_PROP_NAMES = [
  "floatingFlip",
  "floatingOffset",
  "floatingShift",
  "isCloseByButtonInvisibleInViewport",
  "placement",
];

/**
 * The props of the position of a floating element (dropdown, popover, tooltip, calendar…).
 * Every component has the same props, only the defaults differ.
 * The defaults can be changed for all components with AComponentsPlugin.
 */
export function getFloatingProps({
  componentName,
  floatingFlip = { use: true },
  floatingOffset = 0,
  floatingShift = { use: true, limiter: true },
  isCloseByButtonInvisibleInViewport = true,
  placement = "bottom-start",
}) {
  const getProp = (type, propName, defaultValue) => ({
    type,
    required: false,
    default: () => {
      const VALUE = getPropDefault({ componentName, propName, defaultValue });
      return isPlainObject(VALUE) ? { ...VALUE } : VALUE;
    },
  });

  return {
    // options of flip() of floating-ui and use: false to switch it off
    floatingFlip: getProp(Object, "floatingFlip", floatingFlip),
    // offset() of floating-ui: the distance in px or { mainAxis, crossAxis, alignmentAxis }
    floatingOffset: getProp([Number, Object], "floatingOffset", floatingOffset),
    // options of shift() of floating-ui, limiter: true for limitShift(), use: false to switch it off
    floatingShift: getProp(Object, "floatingShift", floatingShift),
    // the floating element closes when its button is scrolled out of the view
    isCloseByButtonInvisibleInViewport: getProp(Boolean, "isCloseByButtonInvisibleInViewport", isCloseByButtonInvisibleInViewport),
    placement: {
      ...getProp(String, "placement", placement),
      validator: value => APlacements.indexOf(value) !== -1,
    },
  };
}

const isAutoPlacement = placement => !!placement?.startsWith("auto");

const getShiftOptions = floatingShift => {
  const OPTIONS = omit(floatingShift, ["use", "limiter"]);
  if (floatingShift.limiter) {
    OPTIONS.limiter = isFunction(floatingShift.limiter) ? floatingShift.limiter : limitShift();
  }
  return OPTIONS;
};

/**
 * "auto", "auto-start", "auto-end" are not placements of floating-ui:
 * autoPlacement() chooses the side instead of flip().
 */
export function getFloatingMiddleware({
  arrowElement,
  arrowPadding,
  floatingFlip = {},
  floatingOffset,
  floatingShift = {},
  middlewareAppend = [],
  placement,
}) {
  const MIDDLEWARE = [];
  if (!isNil(floatingOffset) && floatingOffset !== 0) {
    MIDDLEWARE.push(offset(floatingOffset));
  }
  if (isAutoPlacement(placement)) {
    const ALIGNMENT = placement.split("-")[1];
    MIDDLEWARE.push(autoPlacement(ALIGNMENT ? { alignment: ALIGNMENT } : {}));
  } else if (floatingFlip.use) {
    MIDDLEWARE.push(flip(omit(floatingFlip, ["use"])));
  }
  if (floatingShift.use) {
    MIDDLEWARE.push(shift(getShiftOptions(floatingShift)));
  }
  MIDDLEWARE.push(...middlewareAppend);
  if (arrowElement) {
    // arrowPadding: a number or a function ({ popper, reference, placement }) => number
    MIDDLEWARE.push(arrow(isFunction(arrowPadding) ?
      state => ({
        element: arrowElement,
        padding: arrowPadding({
          popper: state.rects.floating,
          reference: state.rects.reference,
          placement: state.placement,
        }),
      }) :
      {
        element: arrowElement,
        padding: arrowPadding || 0,
      }));
  }
  return MIDDLEWARE;
}

const setArrowStyles = ({ arrowElement, placement, middlewareData }) => {
  if (!arrowElement || !middlewareData.arrow) {
    return;
  }
  const { x, y } = middlewareData.arrow;
  Object.assign(arrowElement.style, {
    left: isNil(x) ? "" : `${ x }px`,
    top: isNil(y) ? "" : `${ y }px`,
    right: "",
    bottom: "",
    [ARROW_STATIC_SIDES[placement.split("-")[0]]]: `${ -arrowElement.offsetWidth / 2 }px`,
  });
};

/**
 * Places the floating element at the reference and keeps it there (scroll, resize).
 * The getters are called on every update: the elements can be gone (closed, unmounted).
 *
 * @returns {Function|undefined} stops the updates, undefined without the elements
 */
export function startFloatingPosition({
  getArrow = () => undefined,
  getFloating,
  getOptions = () => ({}),
  getReference,
  isCloseByReferenceHidden = () => false,
  onPositioned = () => {},
  onReferenceHidden = () => {},
}) {
  const REFERENCE = getReference();
  const FLOATING = getFloating();
  if (!REFERENCE || !FLOATING) {
    return undefined;
  }

  const update = () => {
    const REFERENCE_CURRENT = getReference();
    const FLOATING_CURRENT = getFloating();
    if (!REFERENCE_CURRENT || !FLOATING_CURRENT) {
      return;
    }
    const ARROW = getArrow();
    const {
      placement = "bottom-start",
      strategy = "absolute",
      ...options
    } = getOptions();
    computePosition(REFERENCE_CURRENT, FLOATING_CURRENT, {
      // autoPlacement chooses the side, "bottom" is only the start
      placement: isAutoPlacement(placement) ? "bottom" : placement,
      strategy,
      middleware: getFloatingMiddleware({
        ...options,
        arrowElement: ARROW,
        placement,
      }),
    }).then(({ x, y, placement: placementComputed, middlewareData }) => {
      // the floating element can be closed while the position is computed
      const FLOATING_NOW = getFloating();
      if (!FLOATING_NOW) {
        return;
      }
      if (isCloseByReferenceHidden() && isReferenceHidden(REFERENCE_CURRENT, FLOATING_NOW)) {
        onReferenceHidden({ isFocusInside: FLOATING_NOW.contains(document.activeElement) });
        return;
      }
      Object.assign(FLOATING_NOW.style, {
        left: `${ x }px`,
        top: `${ y }px`,
      });
      setArrowStyles({ arrowElement: ARROW, placement: placementComputed, middlewareData });
      onPositioned({ x, y, placement: placementComputed, middlewareData });
    });
  };

  // without ResizeObserver (old browsers, tests) the position is computed once
  if (typeof ResizeObserver === "undefined") {
    update();
    return () => {};
  }
  return autoUpdate(REFERENCE, FLOATING, update);
}

/**
 * The position of a floating element with the props of getFloatingProps.
 *
 * @param {Object} props - placement, floatingOffset, floatingFlip, floatingShift, isCloseByButtonInvisibleInViewport (arrowPadding if there is an arrow)
 * @param {Object} context - { emit } (not used now, the same signature as the other APIs)
 * @param {Object} options
 * @param {Function} options.getReference - the element the floating element is placed at
 * @param {Ref} options.floatingRef - the floating element
 * @param {Ref} [options.arrowRef] - the arrow in the floating element
 * @param {Function} [options.getMiddlewareAppend] - more middleware (e.g. size())
 * @param {Function} [options.getPlacement] - placement other than the prop (e.g. depends on the level)
 * @param {Function} [options.onPositioned] - ({ x, y, placement, middlewareData }) after every position
 * @param {Function} [options.onReferenceHidden] - ({ isFocusInside }) when the reference is scrolled out of the view
 */
export default function AFloatingAPI(props, context = {}, {
  arrowRef = ref(undefined),
  floatingRef = ref(undefined),
  getMiddlewareAppend = () => [],
  getPlacement,
  getReference = () => undefined,
  onPositioned = () => {},
  onReferenceHidden = () => {},
} = {}) {
  const arrowPadding = toRef(props, "arrowPadding");
  const floatingFlip = toRef(props, "floatingFlip");
  const floatingOffset = toRef(props, "floatingOffset");
  const floatingShift = toRef(props, "floatingShift");
  const isCloseByButtonInvisibleInViewport = toRef(props, "isCloseByButtonInvisibleInViewport");
  const placement = toRef(props, "placement");

  const placementCurrent = ref(undefined);
  let cleanup;

  const isFloatingStarted = () => !!cleanup;

  const stopFloating = () => {
    cleanup?.();
    cleanup = undefined;
  };

  const startFloating = () => {
    stopFloating();
    cleanup = startFloatingPosition({
      getArrow: () => arrowRef.value,
      getFloating: () => floatingRef.value,
      getOptions: () => ({
        arrowPadding: arrowPadding.value,
        floatingFlip: floatingFlip.value,
        floatingOffset: floatingOffset.value,
        floatingShift: floatingShift.value,
        middlewareAppend: getMiddlewareAppend(),
        placement: getPlacement ? getPlacement() : placement.value,
      }),
      getReference,
      isCloseByReferenceHidden: () => !!isCloseByButtonInvisibleInViewport.value,
      onPositioned: data => {
        placementCurrent.value = data.placement;
        onPositioned(data);
      },
      onReferenceHidden,
    });
  };

  onBeforeUnmount(stopFloating);

  return {
    isFloatingStarted,
    placementCurrent,
    startFloating,
    stopFloating,
  };
}
