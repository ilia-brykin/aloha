import{t as e}from"./chunk.AlohaPage.Bzu7VrW9.js";import{n as t,r as n,t as r}from"./chunk.PageFilterTest.BtSolMmN.js";import{t as i}from"./chunk.PageFilterImportCompositionApi.CyduXyN7.js";import{t as a}from"./chunk.AlohaExample.BajwyNq-.js";import{t as o}from"./chunk.filterUpperCase.j577TnCk.js";import{Jt as s,Ut as c,mn as l,on as u,un as d}from"./chunk.vendor.DbolJ89Z.js";import{t as f}from"./chunk._plugin-vue_export-helper.BDNMzG2s.js";import{t as p}from"./chunk.ATranslation.CNjMTgJ7.js";function m(){return{codeJs:`filterUpperCase("--foo-bar--");
// ${o(`--foo-bar--`)}

filterUpperCase("fooBar");
// ${o(`fooBar`)}

filterUpperCase("__foo_bar__");
// ${o(`__foo_bar__`)}`}}var h={name:`PageFilterUpperCaseExample`,components:{AlohaExample:a},setup(){let{codeJs:e}=m();return{codeJs:e}}};function g(e,t,n,r,i,a){let o=d(`aloha-example`);return u(),c(o,{"code-js":e.codeJs,header:`_A_BASIC_USAGE_`,"is-code-visible-default":!0},null,8,[`code-js`])}var _=f(h,[[`render`,g]]);function v(){return{argumentsText:[{value:`value`,types:[`String`],text:`_PAGE_FILTER_UPPER_CASE_ARGUMENTS_VALUE_`}]}}function y(){return{pageTitle:`filterUpperCase`}}var b=`import {
  describe,
  expect,
  it,
} from "vitest";

import filterUpperCase from "../filterUpperCase";

describe("filterUpperCase", () => {
  it("should convert a string to lowercase", () => {
    expect(filterUpperCase("--Foo-Bar--")).toBe("--FOO-BAR--");
    expect(filterUpperCase("fooBar")).toBe("FOOBAR");
    expect(filterUpperCase("__FOO_BAR__")).toBe("__FOO_BAR__");
  });

  it("should handle empty strings", () => {
    expect(filterUpperCase("")).toBe("");
  });

  it("should handle strings with no alphabetic characters", () => {
    expect(filterUpperCase("12345")).toBe("12345");
    expect(filterUpperCase("!@#$%")).toBe("!@#$%");
  });

  it("should handle mixed case strings", () => {
    expect(filterUpperCase("FoObAr")).toBe("FOOBAR");
    expect(filterUpperCase("HELLOworld")).toBe("HELLOWORLD");
  });

  it("should handle strings with spaces", () => {
    expect(filterUpperCase("Hello World")).toBe("HELLO WORLD");
    expect(filterUpperCase(" foo bar ")).toBe(" FOO BAR ");
  });

  it("should return the same string if already in uppercase", () => {
    expect(filterUpperCase("ALREADY UPPERCASE")).toBe("ALREADY UPPERCASE");
  });
});
`,x={name:`PageFilterUpperCase`,components:{AlohaPage:e,ATranslation:p,PageFilterArguments:n,PageFilterImportCompositionApi:i,PageFilterImportFunction:t,PageFilterTest:r,PageFilterUpperCaseExample:_},setup(){let{pageTitle:e}=y(),{argumentsText:t}=v();return{argumentsText:t,pageTitle:e,test:b}}};function S(e,t,n,r,i,a){let o=d(`a-translation`),f=d(`page-filter-import-function`),p=d(`page-filter-import-composition-api`),m=d(`page-filter-arguments`),h=d(`page-filter-upper-case-example`),g=d(`page-filter-test`),_=d(`aloha-page`);return u(),c(_,{"page-title":e.pageTitle},{body:l(()=>[s(o,{tag:`p`,html:`_PAGE_FILTER_UPPER_CASE_DESCRIPTION_`}),s(f,{"function-name":`filterUpperCase`,"type-import":`filters`}),s(p,{"function-name":`filterUpperCase`}),s(m,{"arguments-text":e.argumentsText,"function-description":`filterUpperCase(value)`},null,8,[`arguments-text`]),s(h),s(g,{test:e.test},null,8,[`test`])]),_:1},8,[`page-title`])}var C=f(x,[[`render`,S]]);export{C as default};