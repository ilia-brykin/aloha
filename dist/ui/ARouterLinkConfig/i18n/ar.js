//#region src/ui/ARouterLinkConfig/i18n/ar.json
var e = "تُستخدم المعاملات الديناميكية في المسارات لتمرير البيانات داخل المسار. يُشار إليها بنقطتين <code>:</code> قبل اسم المعامل، مثل: <code>/user/:id</code>. عند التنقل يُستبدل هذا المعامل بقيمة محددة، مثل: <code>/user/123</code>.", t = "تتيح معاملات <span lang=\"en\">URL</span> تمرير معلومات إضافية في الطلب. تُضاف بعد الرمز <code>?</code> في شريط العنوان وتُكتب بالصيغة «مفتاح=قيمة». مثال: <code>?limit=10&sort=asc</code>.", n = "يحدد العنوان إلى أين سينتقل الرابط. يمكن أن يكون ثابتًا (مثل <code>/home</code>) أو يحتوي على معاملات ديناميكية (مثل <code>/user/:id</code>). اختر عنوان التنقل.", r = "يحدد أين سيُفتح الرابط. الخيارات المتاحة: في النافذة نفسها (<code>_self</code>)، في نافذة أو علامة تبويب جديدة (<code>_blank</code>)، في الإطار الأب (<code>_parent</code>)، أو في الإطار الخارجي (<code>_top</code>).", i = "المعاملات الديناميكية", a = "معاملات <span lang=\"en\">URL</span>", o = "اختر العنوان", s = "السمة <span lang=\"en\">target</span>", c = "فتح في علامة تبويب جديدة <strong lang=\"en\">_blank</strong>", l = "فتح في الإطار الأب <strong lang=\"en\">_parent</strong>", u = "فتح في النافذة نفسها <strong lang=\"en\">_self</strong>", d = "فتح في الإطار الخارجي <strong lang=\"en\">_top</strong>", f = {
	_A_ROUTER_LINK_CONFIG_HELP_TEXT_PARAM_: e,
	_A_ROUTER_LINK_CONFIG_HELP_TEXT_QUERY_: t,
	_A_ROUTER_LINK_CONFIG_HELP_TEXT_ROUTE_: n,
	_A_ROUTER_LINK_CONFIG_HELP_TEXT_TARGET_: r,
	_A_ROUTER_LINK_CONFIG_LABEL_PARAM_: i,
	_A_ROUTER_LINK_CONFIG_LABEL_QUERY_: a,
	_A_ROUTER_LINK_CONFIG_LABEL_ROUTE_: o,
	_A_ROUTER_LINK_CONFIG_LABEL_TARGET_: s,
	_A_TARGET_BLANK_: c,
	_A_TARGET_PARENT_: l,
	_A_TARGET_SELF_: u,
	_A_TARGET_TOP_: d
};
//#endregion
export { e as _A_ROUTER_LINK_CONFIG_HELP_TEXT_PARAM_, t as _A_ROUTER_LINK_CONFIG_HELP_TEXT_QUERY_, n as _A_ROUTER_LINK_CONFIG_HELP_TEXT_ROUTE_, r as _A_ROUTER_LINK_CONFIG_HELP_TEXT_TARGET_, i as _A_ROUTER_LINK_CONFIG_LABEL_PARAM_, a as _A_ROUTER_LINK_CONFIG_LABEL_QUERY_, o as _A_ROUTER_LINK_CONFIG_LABEL_ROUTE_, s as _A_ROUTER_LINK_CONFIG_LABEL_TARGET_, c as _A_TARGET_BLANK_, l as _A_TARGET_PARENT_, u as _A_TARGET_SELF_, d as _A_TARGET_TOP_, f as default };
