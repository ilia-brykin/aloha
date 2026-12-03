import{t as e}from"./chunk.AlohaPage.CL4kV5-O.js";import{n as t,r as n,t as r}from"./chunk.PageFilterTest.BtSolMmN.js";import{t as i}from"./chunk.PageFilterImportCompositionApi.CyduXyN7.js";import{t as a}from"./chunk.AlohaExample.BajwyNq-.js";import{t as o}from"./chunk.filterMask.Dm7eVabb.js";import{Jt as s,Ut as c,mn as l,on as u,un as d}from"./chunk.vendor.DbolJ89Z.js";import{t as f}from"./chunk._plugin-vue_export-helper.BDNMzG2s.js";import{t as p}from"./chunk.ATranslation.CNjMTgJ7.js";function m(){return{codeJs:`filterMask("1234567812345678");
// ${o(`1234567812345678`)}

filterMask("9876543210", { chars: 3 });
// ${o(`9876543210`,{chars:3})}

filterMask("secretData", { chars: 3, mask: "#" });
// ${o(`secretData`,{chars:3,mask:`#`})}

filterMask("abc", { chars: 4 });
// ${o(`abc`,{chars:4})}

filterMask(null);
// ${o(null)}

filterMask(undefined);
// ${o(void 0)}

filterMask("");
// ${o(``)}

filterMask("12345678", { chars: 0 });
// ${o(`12345678`,{chars:0})}

filterMask("12345678", { chars: 10 });
// ${o(`12345678`,{chars:10})}`}}var h={name:`PageFilterMaskExample`,components:{AlohaExample:a},setup(){let{codeJs:e}=m();return{codeJs:e}}};function g(e,t,n,r,i,a){let o=d(`aloha-example`);return u(),c(o,{"code-js":e.codeJs,header:`_A_BASIC_USAGE_`,"is-code-visible-default":!0},null,8,[`code-js`])}var _=f(h,[[`render`,g]]);function v(){return{argumentsText:[{value:`value`,types:[`Any`],text:`_PAGE_FILTER_MASK_ARGUMENTS_VALUE_`},{value:`[chars=4]`,types:[`Number`],text:`_PAGE_FILTER_MASK_ARGUMENTS_CHARS_`},{value:`[mask="*"]`,types:[`String`],text:`_PAGE_FILTER_MASK_ARGUMENTS_MASK_`}]}}function y(){return{pageTitle:`filterMask`}}var b=`import {
  describe,
  expect,
  it,
} from "vitest";

import filterMask from "../filterMask";


describe("filterMask", () => {
  it("masks a credit card number, showing last 4 characters", () => {
    const result = filterMask("1234567812345678", { chars: 4 });
    expect(result).toBe("************5678");
  });

  it("masks a phone number, showing last 3 characters", () => {
    const result = filterMask("9876543210", { chars: 3 });
    expect(result).toBe("*******210");
  });

  it("masks a number, showing last 4 characters", () => {
    const result = filterMask(12345678, { chars: 4 });
    expect(result).toBe("****5678");
  });

  it("masks a string with a different mask character", () => {
    const result = filterMask("secretData", { chars: 3, mask: "#" });
    expect(result).toBe("#######ata");
  });

  it("returns the original string if its length is less than or equal to chars", () => {
    const result = filterMask("abc", { chars: 4 });
    expect(result).toBe("abc");
  });

  it("returns an empty string if the input is null", () => {
    const result = filterMask(null);
    expect(result).toBe("");
  });

  it("returns an empty string if the input is undefined", () => {
    const result = filterMask(undefined);
    expect(result).toBe("");
  });

  it("converts non-string values to strings and masks them", () => {
    const result = filterMask({ key: "value" }, { chars: 4 });
    expect(result).toBe("***********ect]");
  });

  it("handles empty string correctly", () => {
    const result = filterMask("", { chars: 4 });
    expect(result).toBe("");
  });

  it("handles negative chars value by masking the entire string", () => {
    const result = filterMask("12345678", { chars: -1 });
    expect(result).toBe("********");
  });

  it("handles zero chars value by masking the entire string", () => {
    const result = filterMask("12345678", { chars: 0 });
    expect(result).toBe("********");
  });

  it("handles large chars value by returning the original string", () => {
    const result = filterMask("12345678", { chars: 10 });
    expect(result).toBe("12345678");
  });

  it("masks a boolean value correctly", () => {
    const result = filterMask(true, { chars: 3 });
    expect(result).toBe("*rue");
  });

  it("masks an array value correctly", () => {
    const result = filterMask([1, 2, 3, 4, 5], { chars: 3 });
    expect(result).toBe("******4,5");
  });
});
`,x={name:`PageFilterMask`,components:{AlohaPage:e,ATranslation:p,PageFilterArguments:n,PageFilterImportCompositionApi:i,PageFilterImportFunction:t,PageFilterMaskExample:_,PageFilterTest:r},setup(){let{pageTitle:e}=y(),{argumentsText:t}=v();return{argumentsText:t,pageTitle:e,test:b}}};function S(e,t,n,r,i,a){let o=d(`a-translation`),f=d(`page-filter-import-function`),p=d(`page-filter-import-composition-api`),m=d(`page-filter-arguments`),h=d(`page-filter-mask-example`),g=d(`page-filter-test`),_=d(`aloha-page`);return u(),c(_,{"page-title":e.pageTitle},{body:l(()=>[s(o,{tag:`p`,html:`_PAGE_FILTER_MASK_DESCRIPTION_`}),s(f,{"function-name":`filterMask`,"type-import":`filters`}),s(p,{"function-name":`filterMask`}),s(m,{"arguments-text":e.argumentsText,"function-description":`filterMask(value, { [chars=4], [mask="*"] })`},null,8,[`arguments-text`]),s(h),s(g,{test:e.test},null,8,[`test`])]),_:1},8,[`page-title`])}var C=f(x,[[`render`,S]]);export{C as default};