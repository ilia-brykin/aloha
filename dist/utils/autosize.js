import { isBrowser as e } from "./isBrowser.js";
//#region src/utils/autosize.js
var t = typeof Map == "function" ? /* @__PURE__ */ new Map() : function() {
	let e = [], t = [];
	return {
		has: function(t) {
			return e.indexOf(t) > -1;
		},
		get: function(n) {
			return t[e.indexOf(n)];
		},
		set: function(n, r) {
			e.indexOf(n) === -1 && (e.push(n), t.push(r));
		},
		delete: function(n) {
			let r = e.indexOf(n);
			r > -1 && (e.splice(r, 1), t.splice(r, 1));
		}
	};
}(), n = function(t) {
	if (e()) return new Event(t, { bubbles: !0 });
};
function r(r) {
	if (!e() || !r || !r.nodeName || r.nodeName !== "TEXTAREA" || t.has(r)) return;
	let i = null, a = null, o = null;
	function s() {
		let e = window.getComputedStyle(r, null);
		e.resize === "vertical" ? r.style.resize = "none" : e.resize === "both" && (r.style.resize = "horizontal"), i = e.boxSizing === "content-box" ? -(parseFloat(e.paddingTop) + parseFloat(e.paddingBottom)) : parseFloat(e.borderTopWidth) + parseFloat(e.borderBottomWidth), isNaN(i) && (i = 0), d();
	}
	function c(e) {
		{
			let e = r.style.width;
			r.style.width = "0px", r.offsetWidth, r.style.width = e;
		}
		r.style.overflowY = e;
	}
	function l(e) {
		let t = [];
		for (; e && e.parentNode && e.parentNode instanceof Element;) e.parentNode.scrollTop && t.push({
			node: e.parentNode,
			scrollTop: e.parentNode.scrollTop
		}), e = e.parentNode;
		return t;
	}
	function u() {
		if (r.scrollHeight === 0) return;
		let e = l(r), t = document.documentElement && document.documentElement.scrollTop;
		r.style.height = "", r.style.height = r.scrollHeight + i + "px", a = r.clientWidth, e.forEach(function(e) {
			e.node.scrollTop = e.scrollTop;
		}), t && (document.documentElement.scrollTop = t);
	}
	function d() {
		u();
		let e = Math.round(parseFloat(r.style.height)), t = window.getComputedStyle(r, null), i = t.boxSizing === "content-box" ? Math.round(parseFloat(t.height)) : r.offsetHeight;
		if (i < e ? t.overflowY === "hidden" && (c("scroll"), u(), i = t.boxSizing === "content-box" ? Math.round(parseFloat(window.getComputedStyle(r, null).height)) : r.offsetHeight) : t.overflowY !== "hidden" && (c("hidden"), u(), i = t.boxSizing === "content-box" ? Math.round(parseFloat(window.getComputedStyle(r, null).height)) : r.offsetHeight), o !== i) {
			o = i;
			let e = n("autosize:resized");
			try {
				r.dispatchEvent(e);
			} catch {}
		}
	}
	let f = function() {
		r.clientWidth !== a && d();
	}, p = function(e) {
		window.removeEventListener("resize", f, !1), r.removeEventListener("input", d, !1), r.removeEventListener("keyup", d, !1), r.removeEventListener("autosize:destroy", p, !1), r.removeEventListener("autosize:update", d, !1), Object.keys(e).forEach(function(t) {
			r.style[t] = e[t];
		}), t.delete(r);
	}.bind(r, {
		height: r.style.height,
		resize: r.style.resize,
		overflowY: r.style.overflowY,
		overflowX: r.style.overflowX,
		wordWrap: r.style.wordWrap
	});
	r.addEventListener("autosize:destroy", p, !1), "onpropertychange" in r && "oninput" in r && r.addEventListener("keyup", d, !1), window.addEventListener("resize", f, !1), r.addEventListener("input", d, !1), r.addEventListener("autosize:update", d, !1), r.style.overflowX = "hidden", r.style.wordWrap = "break-word", t.set(r, {
		destroy: p,
		update: d
	}), s();
}
function i(e) {
	let n = t.get(e);
	n && n.destroy();
}
function a(e) {
	let n = t.get(e);
	n && n.update();
}
var o;
e() ? (o = function(e, t) {
	return e && Array.prototype.forEach.call(e.length ? e : [e], function(e) {
		return r(e, t);
	}), e;
}, o.destroy = function(e) {
	return e && Array.prototype.forEach.call(e.length ? e : [e], i), e;
}, o.update = function(e) {
	return e && Array.prototype.forEach.call(e.length ? e : [e], a), e;
}) : (o = function(e) {
	return e;
}, o.destroy = function(e) {
	return e;
}, o.update = function(e) {
	return e;
});
var s = o;
//#endregion
export { s as default };
