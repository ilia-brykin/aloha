import{t as e}from"./chunk.AlohaPage.Ccbg45sq.js";import{n as t,r as n,t as r}from"./chunk.PageFilterTest.BOpBGsGa.js";import{t as i}from"./chunk.PageFilterImportCompositionApi.BRuyEoYu.js";import{t as a}from"./chunk.AlohaExample.CvNnoriR.js";import{t as o}from"./chunk.filterPropertyByValue.Chd9853g.js";import{Sn as s,Zt as c,mn as l,nn as u,vn as d}from"./chunk.vendor.BtQAk4eC.js";import{t as f}from"./chunk._plugin-vue_export-helper.BDNMzG2s.js";import{t as p}from"./chunk.ATranslation.BS_RhtrQ.js";function m(){return{codeJs:`filterPropertyByValue("111", { mapping: { aloha: "1", holla: "2" }, defaultValue: "not found" });
// ${o(`111`,{mapping:{aloha:`1`,holla:`2`},defaultValue:`not found`})}
filterPropertyByValue("222", { mapping: { aloha: "1", holla: "2" }, defaultValue: "0" });
// ${o(`222`,{mapping:{aloha:`1`,holla:`2`},defaultValue:`0`})}`}}var h={name:`PageFilterPropertyByValueDefaultValue`,components:{AlohaExample:a},setup(){let{codeJs:e}=m();return{codeJs:e}}};function g(e,t,n,r,i,a){let o=d(`aloha-example`);return l(),c(o,{"code-js":e.codeJs,header:`defaultValue`,"is-code-visible-default":!0},null,8,[`code-js`])}var _=f(h,[[`render`,g]]);function v(){return{codeJs:`filterPropertyByValue("111", { mapping: { aloha: "1", holla: "2" } });
// ${o(`111`,{mapping:{aloha:`1`,holla:`2`}})}
filterPropertyByValue("aloha", { mapping: { aloha: "1", holla: "2" } });
// ${o(`aloha`,{mapping:{aloha:`1`,holla:`2`}})}`}}var y={name:`PageFilterPropertyByValueMapping`,components:{AlohaExample:a},setup(){let{codeJs:e}=v();return{codeJs:e}}};function b(e,t,n,r,i,a){let o=d(`aloha-example`);return l(),c(o,{"code-js":e.codeJs,header:`mapping`,"is-code-visible-default":!0},null,8,[`code-js`])}var x=f(y,[[`render`,b]]);function S(){return{argumentsText:[{value:`value`,types:[`Any`],text:`_PAGE_FILTER_PROPERTY_BY_VALUE_ARGUMENTS_VALUE_`},{value:`[mapping={}]`,types:[`Object`],text:`_PAGE_FILTER_PROPERTY_BY_VALUE_ARGUMENTS_MAPPING_`},{value:`[defaultValue=""]`,types:[`String`],text:`_PAGE_FILTER_PROPERTY_BY_VALUE_ARGUMENTS_DEFAULT_VALUE_`}]}}function C(){return{pageTitle:`filterPropertyByValue`}}var w=`import {
  describe,
  expect,
  it,
} from "vitest";

import filterPropertyByValue from "../filterPropertyByValue";

describe("Filter property by value", () => {
  it("Returns the mapped value if it exists", () => {
    const mapping = { 20: "twenty" };

    expect(filterPropertyByValue("20", { mapping })).toEqual("twenty");
  });

  it("Returns the defaultValue if the value does not exist in the mapping", () => {
    const mapping = { 30: "thirty" };

    expect(filterPropertyByValue("20", { mapping, defaultValue: "default" })).toEqual("default");
  });

  it("Returns an empty string if the value does not exist in the mapping and no defaultValue is set", () => {
    const mapping = { 30: "thirty" };

    expect(filterPropertyByValue("20", { mapping })).toEqual("");
  });
});
`,T={name:`PageFilterPropertyByValue`,components:{AlohaPage:e,ATranslation:p,PageFilterArguments:n,PageFilterImportCompositionApi:i,PageFilterImportFunction:t,PageFilterPropertyByValueDefaultValue:_,PageFilterPropertyByValueMapping:x,PageFilterTest:r},setup(){let{pageTitle:e}=C(),{argumentsText:t}=S();return{argumentsText:t,pageTitle:e,test:w}}};function E(e,t,n,r,i,a){let o=d(`a-translation`),f=d(`page-filter-import-function`),p=d(`page-filter-import-composition-api`),m=d(`page-filter-arguments`),h=d(`page-filter-property-by-value-mapping`),g=d(`page-filter-property-by-value-default-value`),_=d(`page-filter-test`),v=d(`aloha-page`);return l(),c(v,{"page-title":e.pageTitle},{body:s(()=>[u(o,{tag:`p`,html:`_PAGE_FILTER_PROPERTY_BY_VALUE_DESCRIPTION_`}),u(f,{"function-name":`filterPropertyByValue`,"type-import":`filters`}),u(p,{"function-name":`filterPropertyByValue`}),u(m,{"arguments-text":e.argumentsText,"function-description":`filterPropertyByValue(value, { [mapping={}], [defaultValue=""] })`},null,8,[`arguments-text`]),u(h),u(g),u(_,{test:e.test},null,8,[`test`])]),_:1},8,[`page-title`])}var D=f(T,[[`render`,E]]);export{D as default};