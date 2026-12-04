import{t as e}from"./chunk.AlohaPage.BTcNw94c.js";import{n as t,r as n,t as r}from"./chunk.PageFilterTest.BuKhIppV.js";import{t as i}from"./chunk.PageFilterImportCompositionApi.BbVeXu9L.js";import{t as a}from"./chunk.AlohaExample.CGh71gou.js";import{Ht as o,Wt as s,Yt as c,dn as l,hn as u,sn as d}from"./chunk.vendor.DFTxWoSm.js";import{t as f}from"./chunk.filterPercent.BfHNlbJH.js";import{t as p}from"./chunk._plugin-vue_export-helper.BDNMzG2s.js";import{t as m}from"./chunk.ATranslation.e1zgJbov.js";function h(){return{codeJs:o(()=>`filterPercent(15.36, { digits: 1 });
// ${f(15.36,{digits:1})}

filterPercent(12345, { digits: 0, digitGrouping: false });
// ${f(12345,{digits:0,digitGrouping:!1})}`)}}var g={name:`PageFilterPercentDigits`,components:{AlohaExample:a},setup(){let{codeJs:e}=h();return{codeJs:e}}};function _(e,t,n,r,i,a){let o=l(`aloha-example`);return d(),s(o,{"code-js":e.codeJs,header:`digits, digitGrouping`,"is-code-visible-default":!0},null,8,[`code-js`])}var v=p(g,[[`render`,_]]);function y(){return{codeJs:o(()=>`filterPercent(15.3);
// ${f(15.3)}

filterPercent("99,5");
// ${f(`99,5`)}

filterPercent(12345.678);
// ${f(12345.678)}`)}}var b={name:`PageFilterPercentExample`,components:{AlohaExample:a},setup(){let{codeJs:e}=y();return{codeJs:e}}};function x(e,t,n,r,i,a){let o=l(`aloha-example`);return d(),s(o,{"code-js":e.codeJs,header:`_A_BASIC_USAGE_`,"is-code-visible-default":!0},null,8,[`code-js`])}var S=p(b,[[`render`,x]]);function C(){return{codeJs:o(()=>`filterPercent(0.153, { isFraction: true });
// ${f(.153,{isFraction:!0})}

filterPercent(1, { isFraction: true, digits: 0 });
// ${f(1,{isFraction:!0,digits:0})}`)}}var w={name:`PageFilterPercentIsFraction`,components:{AlohaExample:a},setup(){let{codeJs:e}=C();return{codeJs:e}}};function T(e,t,n,r,i,a){let o=l(`aloha-example`);return d(),s(o,{"code-js":e.codeJs,header:`isFraction`,"is-code-visible-default":!0},null,8,[`code-js`])}var E=p(w,[[`render`,T]]);function D(){return{argumentsText:[{value:`value`,types:[`Number`,`String`],text:`_PAGE_FILTER_PERCENT_ARGUMENTS_VALUE_`},{value:`[digits=2]`,types:[`Number`],text:`_PAGE_FILTER_PERCENT_ARGUMENTS_DIGITS_`},{value:`[digitGrouping=true]`,types:[`Boolean`],text:`_PAGE_FILTER_PERCENT_ARGUMENTS_DIGIT_GROUPING_`},{value:`[isFraction=false]`,types:[`Boolean`],text:`_PAGE_FILTER_PERCENT_ARGUMENTS_IS_FRACTION_`}]}}function O(){return{pageTitle:`filterPercent`}}var k=`import {
  describe,
  expect,
  it,
} from "vitest";

import filterPercent from "../filterPercent.js";

describe("filterPercent", () => {
  it("default", () => {
    expect(filterPercent(15.3)).toBe("15,30 %");
    expect(filterPercent("15,3")).toBe("15,30 %");
    expect(filterPercent(0)).toBe("0,00 %");
    expect(filterPercent(-2.5)).toBe("-2,50 %");
    expect(filterPercent(12345.678)).toBe("12.345,68 %");
    expect(filterPercent("Aloha")).toBe("Aloha");
  });

  it("digits and digitGrouping", () => {
    expect(filterPercent(15.36, { digits: 1 })).toBe("15,4 %");
    expect(filterPercent(15.36, { digits: 0 })).toBe("15 %");
    expect(filterPercent(12345, { digits: 0, digitGrouping: false })).toBe("12345 %");
  });

  it("isFraction", () => {
    expect(filterPercent(0.153, { isFraction: true })).toBe("15,30 %");
    expect(filterPercent("0,153", { isFraction: true })).toBe("15,30 %");
    expect(filterPercent(1, { isFraction: true, digits: 0 })).toBe("100 %");
    expect(filterPercent(0.0005, { isFraction: true, digits: 1 })).toBe("0,1 %");
    expect(filterPercent("Aloha", { isFraction: true })).toBe("Aloha");
  });

  it("empty values", () => {
    expect(filterPercent(undefined)).toBe("");
    expect(filterPercent(null)).toBe("");
    expect(filterPercent("")).toBe("");
  });
});
`,A={name:`PageFilterPercent`,components:{AlohaPage:e,ATranslation:m,PageFilterArguments:n,PageFilterImportCompositionApi:i,PageFilterImportFunction:t,PageFilterPercentDigits:v,PageFilterPercentExample:S,PageFilterPercentIsFraction:E,PageFilterTest:r},setup(){let{pageTitle:e}=O(),{argumentsText:t}=D();return{argumentsText:t,pageTitle:e,test:k}}};function j(e,t,n,r,i,a){let o=l(`a-translation`),f=l(`page-filter-import-function`),p=l(`page-filter-import-composition-api`),m=l(`page-filter-arguments`),h=l(`page-filter-percent-example`),g=l(`page-filter-percent-digits`),_=l(`page-filter-percent-is-fraction`),v=l(`page-filter-test`),y=l(`aloha-page`);return d(),s(y,{"page-title":e.pageTitle},{body:u(()=>[c(o,{tag:`p`,html:`_PAGE_FILTER_PERCENT_DESCRIPTION_`}),c(f,{"function-name":`filterPercent`,"type-import":`filters`}),c(p,{"function-name":`filterPercent`}),c(m,{"arguments-text":e.argumentsText,"function-description":`filterPercent(value, { [digits=2], [digitGrouping=true], [isFraction=false] })`},null,8,[`arguments-text`]),c(h),c(g),c(_),c(v,{test:e.test},null,8,[`test`])]),_:1},8,[`page-title`])}var M=p(A,[[`render`,j]]);export{M as default};