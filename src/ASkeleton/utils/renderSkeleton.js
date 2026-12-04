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

export function renderSkeleton(skeleton, props = {}) {
  return h(ASkeleton, {
    ...props,
    ...getSkeletonProps(skeleton),
  });
}
