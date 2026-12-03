import{t as e}from"./chunk.AlohaPage.CqZuUmTb.js";import{n as t,r as n,t as r}from"./chunk.PageFilterTest.DbT4lG6c.js";import{t as i}from"./chunk.PageFilterImportCompositionApi.BseqOLH0.js";import{t as a}from"./chunk.AlohaExample.3hJpcItk.js";import{Kt as o,Vt as s,cn as c,fn as l,in as u,zt as d}from"./chunk.vendor.CLFnS-E0.js";import{t as f}from"./chunk.filterTitleCase.BBvzB3tj.js";import{t as p}from"./chunk._plugin-vue_export-helper.BDNMzG2s.js";import{t as m}from"./chunk.ATranslation.DM38VkDi.js";function h(){return{codeJs:d(()=>`filterTitleCase("max mustermann");
// ${f(`max mustermann`)}

filterTitleCase("jean-luc picard");
// ${f(`jean-luc picard`)}

filterTitleCase("the NASA report");
// ${f(`the NASA report`)}`)}}var g={name:`PageFilterTitleCaseExample`,components:{AlohaExample:a},setup(){let{codeJs:e}=h();return{codeJs:e}}};function _(e,t,n,r,i,a){let o=c(`aloha-example`);return u(),s(o,{"code-js":e.codeJs,header:`_A_BASIC_USAGE_`,"is-code-visible-default":!0},null,8,[`code-js`])}var v=p(g,[[`render`,_]]);function y(){return{argumentsText:[{value:`value`,types:[`String`],text:`_PAGE_FILTER_TITLE_CASE_ARGUMENTS_VALUE_`}]}}function b(){return{pageTitle:`filterTitleCase`}}var x=`import {
  describe,
  expect,
  it,
} from "vitest";

import filterTitleCase from "../filterTitleCase.js";

describe("filterTitleCase", () => {
  it("default", () => {
    expect(filterTitleCase("max mustermann")).toBe("Max Mustermann");
    expect(filterTitleCase("jean-luc picard")).toBe("Jean-Luc Picard");
    expect(filterTitleCase("über  äpfel")).toBe("Über  Äpfel");
    expect(filterTitleCase("иван петров")).toBe("Иван Петров");
  });

  it("keeps the other letters as they are", () => {
    expect(filterTitleCase("the NASA report")).toBe("The NASA Report");
    expect(filterTitleCase("mcDonald")).toBe("McDonald");
  });

  it("does not change numbers", () => {
    expect(filterTitleCase("3 kleine schweinchen")).toBe("3 Kleine Schweinchen");
  });

  it("empty values", () => {
    expect(filterTitleCase(undefined)).toBe("");
    expect(filterTitleCase(null)).toBe("");
    expect(filterTitleCase("")).toBe("");
  });
});
`,S={name:`PageFilterTitleCase`,components:{AlohaPage:e,ATranslation:m,PageFilterArguments:n,PageFilterImportCompositionApi:i,PageFilterImportFunction:t,PageFilterTest:r,PageFilterTitleCaseExample:v},setup(){let{pageTitle:e}=b(),{argumentsText:t}=y();return{argumentsText:t,pageTitle:e,test:x}}};function C(e,t,n,r,i,a){let d=c(`a-translation`),f=c(`page-filter-import-function`),p=c(`page-filter-import-composition-api`),m=c(`page-filter-arguments`),h=c(`page-filter-title-case-example`),g=c(`page-filter-test`),_=c(`aloha-page`);return u(),s(_,{"page-title":e.pageTitle},{body:l(()=>[o(d,{tag:`p`,html:`_PAGE_FILTER_TITLE_CASE_DESCRIPTION_`}),o(f,{"function-name":`filterTitleCase`,"type-import":`filters`}),o(p,{"function-name":`filterTitleCase`}),o(m,{"arguments-text":e.argumentsText,"function-description":`filterTitleCase(value)`},null,8,[`arguments-text`]),o(h),o(g,{test:e.test},null,8,[`test`])]),_:1},8,[`page-title`])}var w=p(S,[[`render`,C]]);export{w as default};