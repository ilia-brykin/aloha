import{t as e}from"./chunk.AlohaPage.DFmcjjqP.js";import{n as t,r as n,t as r}from"./chunk.PageFilterTest.BtSolMmN.js";import{t as i}from"./chunk.PageFilterImportCompositionApi.CyduXyN7.js";import{t as a}from"./chunk.AlohaExample.BajwyNq-.js";import{t as o}from"./chunk.filterJson.CJAXKbyj.js";import{Jt as s,Ut as c,mn as l,on as u,un as d}from"./chunk.vendor.DbolJ89Z.js";import{t as f}from"./chunk._plugin-vue_export-helper.BDNMzG2s.js";import{t as p}from"./chunk.ATranslation.CNjMTgJ7.js";function m(){return{codeJs:`filterJson({ x: 5, y: 6 }, { isHtml: true, class: "aloha" });
// ${o({x:5,y:6},{isHtml:!0,class:`aloha`})}`}}var h={name:`PageFilterJsonClass`,components:{AlohaExample:a},setup(){let{codeJs:e}=m();return{codeJs:e}}};function g(e,t,n,r,i,a){let o=d(`aloha-example`);return u(),c(o,{"code-js":e.codeJs,header:`jsonClass`,"is-code-visible-default":!0},null,8,[`code-js`])}var _=f(h,[[`render`,g]]);function v(){return{codeJs:`filterJson({ x: 5, y: 6 });
// ${o({x:5,y:6})}

filterJson({ x: "aloha", y: 6 });
// ${o({x:`aloha`,y:6})}

filterJson(true);
// ${o(!0)}

filterJson("aloha");
// ${o(`aloha`)}

filterJson([1, "false", false]);
// ${o([1,`false`,!1])}

filterJson([NaN, null, Infinity, undefined]);
// ${o([NaN,null,1/0,void 0])}`}}var y={name:`PageFilterJsonExample`,components:{AlohaExample:a},setup(){let{codeJs:e}=v();return{codeJs:e}}};function b(e,t,n,r,i,a){let o=d(`aloha-example`);return u(),c(o,{"code-js":e.codeJs,header:`_A_BASIC_USAGE_`,"is-code-visible-default":!0},null,8,[`code-js`])}var x=f(y,[[`render`,b]]);function S(){return{codeJs:`filterJson({ x: 5, y: 6 }, { isHtml: true });
// ${o({x:5,y:6},{isHtml:!0})}

filterJson({ x: 5, y: 6 }, { isHtml: false });
// ${o({x:5,y:6},{isHtml:!1})}`}}var C={name:`PageFilterJsonIsHtml`,components:{AlohaExample:a},setup(){let{codeJs:e}=S();return{codeJs:e}}};function w(e,t,n,r,i,a){let o=d(`aloha-example`);return u(),c(o,{"code-js":e.codeJs,header:`isHtml`,"is-code-visible-default":!0},null,8,[`code-js`])}var T=f(C,[[`render`,w]]);function E(){function e(e,t){if(typeof t!=`string`)return t}let t={foundation:`Mozilla`,model:`box`,week:45,transport:`car`,month:7};return{codeJs:`function replacer(key, value) {
  // Filtering out properties
  if (typeof value === "string") {
    return undefined;
  }
  return value;
}

const aloha = {
  foundation: "Mozilla",
  model: "box",
  week: 45,
  transport: "car",
  month: 7,
};

filterJson(aloha, { replacer });
// ${o(t,{replacer:e})}

filterJson(aloha, { replacer: ["week", "month", "model"] });
// ${o(t,{replacer:[`week`,`month`,`model`]})}`}}var D={name:`PageFilterJsonReplacer`,components:{AlohaExample:a},setup(){let{codeJs:e}=E();return{codeJs:e}}};function O(e,t,n,r,i,a){let o=d(`aloha-example`);return u(),c(o,{"code-js":e.codeJs,header:`replacer`,"is-code-visible-default":!0},null,8,[`code-js`])}var k=f(D,[[`render`,O]]);function A(){return{codeJs:`filterJson({ x: 5, y: 6 }, { space: 0 });
// ${o({x:5,y:6},{space:0})}

filterJson({ x: 5, y: 6 }, { space: 1 });
// ${o({x:5,y:6},{space:1})}

filterJson({ x: 5, y: 6 }, { space: "\\t" });
// ${o({x:5,y:6},{space:`	`})}`}}var j={name:`PageFilterJsonSpace`,components:{AlohaExample:a},setup(){let{codeJs:e}=A();return{codeJs:e}}};function M(e,t,n,r,i,a){let o=d(`aloha-example`);return u(),c(o,{"code-js":e.codeJs,header:`space`,"is-code-visible-default":!0},null,8,[`code-js`])}var N=f(j,[[`render`,M]]);function P(){return{codeJs:`filterJson({ x: 5, y: 6 }, { isHtml: true, tag: "pre" });
// ${o({x:5,y:6},{isHtml:!0,tag:`pre`})}

filterJson({ x: 5, y: 6 }, { isHtml: true, tag: "div" });
// ${o({x:5,y:6},{isHtml:!0,tag:`div`})}`}}var F={name:`PageFilterJsonTag`,components:{AlohaExample:a},setup(){let{codeJs:e}=P();return{codeJs:e}}};function I(e,t,n,r,i,a){let o=d(`aloha-example`);return u(),c(o,{"code-js":e.codeJs,header:`tag`,"is-code-visible-default":!0},null,8,[`code-js`])}var L=f(F,[[`render`,I]]);function R(){return{argumentsText:[{value:`value`,types:[`Any`],text:`_PAGE_FILTER_JSON_ARGUMENTS_VALUE_`},{value:`[replacer]`,types:[`Function`,`Array`],text:`_PAGE_FILTER_JSON_ARGUMENTS_REPLACER_`},{value:`[space=2]`,types:[`Number`,`String`],text:`_PAGE_FILTER_JSON_ARGUMENTS_SPACE_`},{value:`[isHtml=false]`,types:[`Boolean`],text:`_PAGE_FILTER_JSON_ARGUMENTS_IS_HTML_`},{value:`[jsonClass=a_code_content]`,types:[`String`],text:`_PAGE_FILTER_JSON_ARGUMENTS_JSON_CLASS_`},{value:`[tag=pre]`,types:[`String`],text:`_PAGE_FILTER_JSON_ARGUMENTS_TAG_`}]}}function z(){return{pageTitle:`filterJson`}}var B=`import {
  describe,
  expect,
  it,
} from "vitest";

import filterJson from "../filterJson";

describe("filterJson", () => {
  it("returns empty string when input value is null", () => {
    expect(filterJson(null)).toBe("");
  });

  it("returns empty string when input value is undefined", () => {
    expect(filterJson(undefined)).toBe("");
  });

  it("returns a stringified JSON when input value is a valid JSON", () => {
    const value = { key: "value" };
    const expectedOutput = JSON.stringify(value, null, 2);

    expect(filterJson(value)).toBe(expectedOutput);
  });

  it("returns empty string when an error occurs during stringifying", () => {
    const circularReference = {};
    circularReference.self = circularReference;

    expect(filterJson(circularReference)).toBe("");
  });

  it("returns formatted HTML output when isHtml is true", () => {
    const value = { key: "value" };
    const expectedOutput = \`<pre class="a_code_content">\${ JSON.stringify(value, null, 2) }</pre>\`;

    expect(filterJson(value, { isHtml: true })).toBe(expectedOutput);
  });

  it("returns formatted HTML output with custom class", () => {
    const value = { key: "value" };
    const expectedOutput = \`<pre class="custom_class">\${ JSON.stringify(value, null, 2) }</pre>\`;

    expect(filterJson(value, { isHtml: true, jsonClass: "custom_class" })).toBe(expectedOutput);
  });

  it("returns formatted HTML output with custom tag", () => {
    const value = { key: "value" };
    const expectedOutput = \`<div class="a_code_content">\${ JSON.stringify(value, null, 2) }</div>\`;

    expect(filterJson(value, { isHtml: true, tag: "div" })).toBe(expectedOutput);
  });

  it("returns formatted HTML output with custom tag and class", () => {
    const value = { key: "value" };
    const expectedOutput = \`<span class="custom_class">\${ JSON.stringify(value, null, 2) }</span>\`;

    expect(filterJson(value, { isHtml: true, tag: "span", jsonClass: "custom_class" })).toBe(expectedOutput);
  });

  it("returns correctly formatted JSON when using a replacer function", () => {
    const value = { key1: "value1", key2: "value2" };
    const replacer = (key, val) => (key === "key1" ? undefined : val);
    const expectedOutput = JSON.stringify(value, replacer, 2);

    expect(filterJson(value, { replacer })).toBe(expectedOutput);
  });

  it("returns correctly formatted JSON with a custom space indentation", () => {
    const value = { key: "value" };
    const expectedOutput = JSON.stringify(value, null, 4);

    expect(filterJson(value, { space: 4 })).toBe(expectedOutput);
  });
});
`,V={name:`PageFilterJson`,components:{AlohaPage:e,ATranslation:p,PageFilterArguments:n,PageFilterImportCompositionApi:i,PageFilterImportFunction:t,PageFilterJsonClass:_,PageFilterJsonExample:x,PageFilterJsonIsHtml:T,PageFilterJsonReplacer:k,PageFilterJsonSpace:N,PageFilterJsonTag:L,PageFilterTest:r},setup(){let{pageTitle:e}=z(),{argumentsText:t}=R();return{argumentsText:t,pageTitle:e,test:B}}};function H(e,t,n,r,i,a){let o=d(`a-translation`),f=d(`page-filter-import-function`),p=d(`page-filter-import-composition-api`),m=d(`page-filter-arguments`),h=d(`page-filter-json-example`),g=d(`page-filter-json-space`),_=d(`page-filter-json-replacer`),v=d(`page-filter-json-is-html`),y=d(`page-filter-json-class`),b=d(`page-filter-json-tag`),x=d(`page-filter-test`),S=d(`aloha-page`);return u(),c(S,{"page-title":e.pageTitle},{body:l(()=>[s(o,{tag:`p`,html:`_PAGE_FILTER_JSON_DESCRIPTION_`}),s(f,{"function-name":`filterJson`,"type-import":`filters`}),s(p,{"function-name":`filterJson`}),s(m,{"arguments-text":e.argumentsText,"function-description":`filterJson(value, { [replacer], [space=2], [isHtml=false], [jsonClass="a_code_content"], [tag="pre"] })`},null,8,[`arguments-text`]),s(h),s(g),s(_),s(v),s(y),s(b),s(x,{test:e.test},null,8,[`test`])]),_:1},8,[`page-title`])}var U=f(V,[[`render`,H]]);export{U as default};