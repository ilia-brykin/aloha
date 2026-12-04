import{t as e}from"./chunk.AlohaPage.Dud2ljjP.js";import{t}from"./chunk.AlohaTableTranslate.CFc-AcgL.js";import{n,r,t as i}from"./chunk.PageFilterTest.D1qg4s2D.js";import{t as a}from"./chunk.AlohaExample.TCJSFty3.js";import{Jt as o,Xt as s,_n as c,pn as l,tn as u,xn as d}from"./chunk.vendor.DfDYYihs.js";import{it as f}from"./chunk.ASelect.040xWHFq.js";import{t as p}from"./chunk._plugin-vue_export-helper.BDNMzG2s.js";import{t as m}from"./chunk.PageFilterImportCompositionApi.Bz1TCu_p.js";import{t as h}from"./chunk.ATranslation.D4jANxcB.js";function g(){return{codeJs:o(()=>`filterFileSize(1024, { digits: 0 });
// ${f(1024,{digits:0})}

filterFileSize(10241, { digits: 2 });
// ${f(10241,{digits:2})}`)}}var _={name:`PageFilterFileSizeDigits`,components:{AlohaExample:a},setup(){let{codeJs:e}=g();return{codeJs:e}}};function v(e,t,n,r,i,a){let o=c(`aloha-example`);return l(),s(o,{"code-js":e.codeJs,header:`digits`,"is-code-visible-default":!0},null,8,[`code-js`])}var y=p(_,[[`render`,v]]);function b(){return{codeJs:o(()=>`filterFileSize(2000);
// ${f(2e3)}

filterFileSize(1024);
// ${f(1024)}`)}}var x={name:`PageFilterFileSizeExample`,components:{AlohaExample:a},setup(){let{codeJs:e}=b();return{codeJs:e}}};function S(e,t,n,r,i,a){let o=c(`aloha-example`);return l(),s(o,{"code-js":e.codeJs,header:`_A_BASIC_USAGE_`,"is-code-visible-default":!0},null,8,[`code-js`])}var C=p(x,[[`render`,S]]);function w(){return{codeJs:o(()=>`filterFileSize(1024, { sourceUnits: "b" });
// ${f(1024,{sourceUnits:`b`})}

filterFileSize(2, { sourceUnits: "kb" });
// ${f(2,{sourceUnits:`kb`})}

filterFileSize(1, { sourceUnits: "mb" });
// ${f(1,{sourceUnits:`mb`})}

filterFileSize(0.1, { sourceUnits: "gb" });
// ${f(.1,{sourceUnits:`gb`})}

filterFileSize(0.0001, { sourceUnits: "tb" });
// ${f(1e-4,{sourceUnits:`tb`})}`)}}var T={name:`PageFilterFileSizeSourceUnits`,components:{AlohaExample:a},setup(){let{codeJs:e}=w();return{codeJs:e}}};function E(e,t,n,r,i,a){let o=c(`aloha-example`);return l(),s(o,{"code-js":e.codeJs,header:`sourceUnits`,"is-code-visible-default":!0},null,8,[`code-js`])}var D=p(T,[[`render`,E]]);function O(){return{codeJs:o(()=>`filterFileSize(1024, { units: "b" });
// ${f(1024,{units:`b`})}

filterFileSize(1024, { units: "kb" });
// ${f(1024,{units:`kb`})}

filterFileSize(1048576, { units: "mb" });
// ${f(1048576,{units:`mb`})}

filterFileSize(1073741824, { units: "gb" });
// ${f(0x40000000,{units:`gb`})}

filterFileSize(1073741824 * 1024, { units: "tb" });
// ${f(0x10000000000,{units:`tb`})}`)}}var k={name:`PageFilterFileSizeUnits`,components:{AlohaExample:a},setup(){let{codeJs:e}=O();return{codeJs:e}}};function A(e,t,n,r,i,a){let o=c(`aloha-example`);return l(),s(o,{"code-js":e.codeJs,header:`units`,"is-code-visible-default":!0},null,8,[`code-js`])}var j=p(k,[[`render`,A]]);function M(){return{codeJs:o(()=>`filterFileSize(1024, { units: "" });
// ${f(1024,{units:``})}

filterFileSize(1048576, { units: "" });
// ${f(1048576,{units:``})}

filterFileSize(1073741824, { units: "" });
// ${f(0x40000000,{units:``})}

filterFileSize(1073741824 * 1024, { units: "" });
// ${f(0x10000000000,{units:``})}`)}}var N={name:`PageFilterFileSizeUnitsEmpty`,components:{AlohaExample:a},setup(){let{codeJs:e}=M();return{codeJs:e}}};function P(e,t,n,r,i,a){let o=c(`aloha-example`);return l(),s(o,{"code-js":e.codeJs,header:`units=""`,"is-code-visible-default":!0},null,8,[`code-js`])}var F=p(N,[[`render`,P]]);function I(){return{argumentsText:[{value:`value`,types:[`Number`],text:`_PAGE_FILTER_FILE_SIZE_ARGUMENTS_VALUE_`},{value:`[units="kb"]`,types:[`String`],text:`_PAGE_FILTER_FILE_SIZE_ARGUMENTS_UNITS_`},{value:`[sourceUnits="b"]`,types:[`String`],text:`_PAGE_FILTER_FILE_SIZE_ARGUMENTS_SOURCE_UNITS_`},{value:`[digits=2]`,types:[`Number`],text:`_PAGE_FILTER_FILE_SIZE_ARGUMENTS_DIGITS_`}]}}function L(){return{pageTitle:`filterFileSize`}}function R(){return{dataTranslate:[`_A_FILE_SIZE_B_`,`_A_FILE_SIZE_KB_`,`_A_FILE_SIZE_MB_`,`_A_FILE_SIZE_GB_`,`_A_FILE_SIZE_TB_`,`_A_FILE_SIZE_PB_`,`_A_FILE_SIZE_EB_`,`_A_FILE_SIZE_ZB_`,`_A_FILE_SIZE_YB_`]}}var z=`import {
  describe,
  expect,
  it,
} from "vitest";

import filterFileSize from "../filterFileSize.js";

describe("filterFileSize", () => {
  it("default", () => {
    expect(filterFileSize(1024)).toBe("1,00 _A_FILE_SIZE_KB_");
    expect(filterFileSize(0)).toBe("0,00 _A_FILE_SIZE_KB_");
    expect(filterFileSize(500)).toBe("0,49 _A_FILE_SIZE_KB_");
    expect(filterFileSize(504547643)).toBe("492.722,31 _A_FILE_SIZE_KB_");
  });

  it("units", () => {
    expect(filterFileSize(1048576, { units: "mb" })).toBe("1,00 _A_FILE_SIZE_MB_");
    expect(filterFileSize(0, { units: "mb" })).toBe("0,00 _A_FILE_SIZE_MB_");
    expect(filterFileSize(9226889999, { units: "gb" })).toBe("8,59 _A_FILE_SIZE_GB_");
    expect(filterFileSize(1024, { units: "" })).toBe("1,00 _A_FILE_SIZE_KB_");
    expect(filterFileSize(0, { units: "" })).toBe("0,00 _A_FILE_SIZE_B_");
  });

  it("sourceUnits", () => {
    expect(filterFileSize(1, { units: "mb", sourceUnits: "mb" })).toBe("1,00 _A_FILE_SIZE_MB_");
    expect(filterFileSize(1, { units: "kb", sourceUnits: "gb" })).toBe("1.048.576,00 _A_FILE_SIZE_KB_");
    expect(filterFileSize(0, { sourceUnits: "mb" })).toBe("0,00 _A_FILE_SIZE_KB_");
    expect(filterFileSize(1024, { sourceUnits: "b" })).toBe("1,00 _A_FILE_SIZE_KB_");
    expect(filterFileSize(12, { units: "tb", sourceUnits: "pb" })).toBe("12.288,00 _A_FILE_SIZE_TB_");
  });

  it("digits", () => {
    expect(filterFileSize(1024, { digits: 0 })).toBe("1 _A_FILE_SIZE_KB_");
    expect(filterFileSize(500, { digits: 1 })).toBe("0,5 _A_FILE_SIZE_KB_");
  });

  it("combined", () => {
    expect(filterFileSize(133889, { units: "tb", sourceUnits: "mb", digits: 3 })).toBe("0,128 _A_FILE_SIZE_TB_");
  });

  it("value (String)", () => {
    expect(filterFileSize("1024.1")).toBe("1,00 _A_FILE_SIZE_KB_");
  });
});
`,B={name:`PageFilterFileSize`,components:{AlohaPage:e,AlohaTableTranslate:t,ATranslation:h,PageFilterArguments:r,PageFilterFileSizeDigits:y,PageFilterFileSizeExample:C,PageFilterFileSizeSourceUnits:D,PageFilterFileSizeUnits:j,PageFilterFileSizeUnitsEmpty:F,PageFilterImportCompositionApi:m,PageFilterImportFunction:n,PageFilterTest:i},setup(){let{pageTitle:e}=L(),{dataTranslate:t}=R(),{argumentsText:n}=I();return{argumentsText:n,dataTranslate:t,pageTitle:e,test:z}}};function V(e,t,n,r,i,a){let o=c(`a-translation`),f=c(`page-filter-import-function`),p=c(`page-filter-import-composition-api`),m=c(`page-filter-arguments`),h=c(`page-filter-file-size-example`),g=c(`page-filter-file-size-units`),_=c(`page-filter-file-size-units-empty`),v=c(`page-filter-file-size-source-units`),y=c(`page-filter-file-size-digits`),b=c(`aloha-table-translate`),x=c(`page-filter-test`),S=c(`aloha-page`);return l(),s(S,{"page-title":e.pageTitle},{body:d(()=>[u(o,{tag:`p`,html:`_PAGE_FILTER_FILE_SIZE_DESCRIPTION_`}),u(f,{"function-name":`filterFileSize`,"type-import":`filters`}),u(p,{"function-name":`filterFileSize`}),u(m,{"arguments-text":e.argumentsText,"function-description":`filterFileSize(value, { [units="kb"], [sourceUnits="b"], [digits=2] })`},null,8,[`arguments-text`]),u(h),u(g),u(_),u(v),u(y),u(b,{data:e.dataTranslate},null,8,[`data`]),u(x,{test:e.test},null,8,[`test`])]),_:1},8,[`page-title`])}var H=p(B,[[`render`,V]]);export{H as default};