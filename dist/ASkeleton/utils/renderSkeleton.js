import e from "../ASkeleton.js";
import { h as t } from "vue";
import { isPlainObject as n } from "lodash-es";
// src/ASkeleton/utils/renderSkeleton.js
function r(e) {
	return !!e;
}
function i(e) {
	return n(e) ? e : {};
}
function a(e, t = {}) {
	return e ? {
		...t,
		...i(e)
	} : !1;
}
function o(n, r = {}) {
	return t(e, {
		...r,
		...i(n)
	});
}
export { i as getSkeletonProps, r as isSkeleton, a as mergeSkeleton, o as renderSkeleton };
