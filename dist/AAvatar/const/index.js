//#region src/AAvatar/const/index.js
var e = [
	"primary",
	"secondary",
	"tertiary",
	"success",
	"info",
	"warning",
	"danger"
], t = e.filter((e) => e !== "danger"), n = [
	"auto",
	"gray",
	...e
], r = ["circle", "square"], i = [
	"small",
	"medium",
	"large",
	"xlarge"
], a = [
	"online",
	"away",
	"busy",
	"offline"
], o = Symbol("AAvatarGroup");
//#endregion
export { e as AVATAR_COLORS, n as AVATAR_COLORS_ALL, t as AVATAR_COLORS_AUTO, o as AVATAR_GROUP_KEY, r as AVATAR_SHAPES, i as AVATAR_SIZES, a as AVATAR_STATUSES };
