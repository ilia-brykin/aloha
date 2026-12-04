import {
  h,
} from "vue";

import ASkeleton from "../ASkeleton";
import {
  isPlainObject,
} from "lodash-es";

/**
 * The prop `skeleton` of the components: `true` shows the default skeleton,
 * an object sets the props of ASkeleton (e.g. { rows: 5, avatar: true }).
 */
export function isSkeleton(skeleton) {
  return !!skeleton;
}

export function getSkeletonProps(skeleton) {
  return isPlainObject(skeleton) ? skeleton : {};
}

/**
 * Defaults of ASkeleton for a place where the component uses the skeleton.
 * The props of the user (object in `skeleton`) win. Without skeleton: false.
 */
export function mergeSkeleton(skeleton, defaults = {}) {
  if (!skeleton) {
    return false;
  }
  return {
    ...defaults,
    ...getSkeletonProps(skeleton),
  };
}

export function renderSkeleton(skeleton, props = {}) {
  return h(ASkeleton, {
    ...props,
    ...getSkeletonProps(skeleton),
  });
}
