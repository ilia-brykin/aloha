//#region src/ui/ARouterLinkConfig/i18n/ru.json
var e = "Динамические параметры используются в маршрутах для передачи данных внутри пути. Они обозначаются двоеточием <code>:</code> перед именем параметра, например: <code>/user/:id</code>. При переходе этот параметр заменяется конкретным значением, например: <code>/user/123</code>.", t = "Параметры <span lang=\"en\">URL</span> позволяют передавать дополнительную информацию в запросе. Они добавляются после знака <code>?</code> в адресной строке и записываются в формате «ключ=значение». Например: <code>?limit=10&sort=asc</code>.", n = "Адрес определяет, куда будет вести ссылка. Он может быть статическим (например, <code>/home</code>) или содержать динамические параметры (например, <code>/user/:id</code>). Выберите адрес, по которому будет происходить навигация.", r = "Определяет, где будет открываться ссылка. Доступные варианты: в том же окне (<code>_self</code>), в новом окне или вкладке (<code>_blank</code>), в родительском фрейме (<code>_parent</code>) или во внешнем фрейме (<code>_top</code>).", i = "Динамические параметры", a = "Параметры <span lang=\"en\">URL</span>", o = "Выберите адрес", s = "Атрибут <span lang=\"en\">target</span>", c = "Открыть в новой вкладке <strong lang=\"en\">_blank</strong>", l = "Открыть в родительском фрейме <strong lang=\"en\">_parent</strong>", u = "Открыть в этом же окне <strong lang=\"en\">_self</strong>", d = "Открыть во внешнем фрейме <strong lang=\"en\">_top</strong>", f = {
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
