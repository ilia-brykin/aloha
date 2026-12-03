import{t as e}from"./chunk.AlohaPage.CqZuUmTb.js";import{n as t,r as n,t as r}from"./chunk.PageFilterTest.DbT4lG6c.js";import{t as i}from"./chunk.AlohaExample.3hJpcItk.js";import{t as a}from"./chunk.filterEscapeHtml.DfGFbFE-.js";import{Kt as o,Vt as s,cn as c,fn as l,in as u}from"./chunk.vendor.CLFnS-E0.js";import{t as d}from"./chunk._plugin-vue_export-helper.BDNMzG2s.js";import{t as f}from"./chunk.PageFilterImportCompositionApi.BseqOLH0.js";import{t as p}from"./chunk.ATranslation.DM38VkDi.js";function m(){return{codeJs:`filterEscapeHtml("<script>alert('XSS Attack')<\/script>");
// ${a(`<script>alert("XSS Attack")<\/script>`)}

filterEscapeHtml("Hello, World!");
// ${a(`Hello, World!`)}`}}var h={name:`PageFilterEscapeHTMLExample`,components:{AlohaExample:i},setup(){let{codeJs:e}=m();return{codeJs:e}}};function g(e,t,n,r,i,a){let o=c(`aloha-example`);return u(),s(o,{"code-js":e.codeJs,header:`_A_BASIC_USAGE_`,"is-code-visible-default":!0},null,8,[`code-js`])}var _=d(h,[[`render`,g]]);function v(){return{argumentsText:[{value:`value`,types:[`String`],text:`_PAGE_FILTER_ESCAPE_HTML_ARGUMENTS_VALUE_`}]}}function y(){return{pageTitle:`filterEscapeHtml`}}var b=`import {
  describe,
  expect,
  it,
} from "vitest";

import filterEscapeHtml from "../filterEscapeHtml";

describe("filterEscapeHtml", () => {
  it("should escape HTML special characters", () => {
    const input = "<script>alert(\\"XSS Attack\\")<\/script>";
    const expectedOutput = "&lt;script&gt;alert(\\"XSS Attack\\")&lt;/script&gt;";
    expect(filterEscapeHtml(input)).toBe(expectedOutput);
  });

  it("should return the same string if no special characters", () => {
    const input = "Hello, World!";
    const expectedOutput = "Hello, World!";
    expect(filterEscapeHtml(input)).toBe(expectedOutput);
  });

  it("should return an empty string if input is empty", () => {
    const input = "";
    const expectedOutput = "";
    expect(filterEscapeHtml(input)).toBe(expectedOutput);
  });

  it("should escape only special HTML characters and leave the rest", () => {
    const input = "Hello <strong>world</strong>";
    const expectedOutput = "Hello &lt;strong&gt;world&lt;/strong&gt;";
    expect(filterEscapeHtml(input)).toBe(expectedOutput);
  });

  it("should handle special characters like &, \\", '", () => {
    const input = "Fish & Chips \\"Delicious\\"";
    const expectedOutput = "Fish &amp; Chips \\"Delicious\\"";
    expect(filterEscapeHtml(input)).toBe(expectedOutput);
  });

  it("should escape HTML list tags", () => {
    const input = "<ul><li>test</li></ul>";
    const expectedOutput = "&lt;ul&gt;&lt;li&gt;test&lt;/li&gt;&lt;/ul&gt;";
    expect(filterEscapeHtml(input)).toBe(expectedOutput);
  });
});
`,x={name:`PageFilterEscapeHTML`,components:{AlohaPage:e,ATranslation:p,PageFilterArguments:n,PageFilterEscapeHTMLExample:_,PageFilterImportCompositionApi:f,PageFilterImportFunction:t,PageFilterTest:r},setup(){let{pageTitle:e}=y(),{argumentsText:t}=v();return{argumentsText:t,pageTitle:e,test:b}}};function S(e,t,n,r,i,a){let d=c(`a-translation`),f=c(`page-filter-import-function`),p=c(`page-filter-import-composition-api`),m=c(`page-filter-arguments`),h=c(`page-filter-escape-h-t-m-l-example`),g=c(`page-filter-test`),_=c(`aloha-page`);return u(),s(_,{"page-title":e.pageTitle},{body:l(()=>[o(d,{tag:`p`,html:`_PAGE_FILTER_ESCAPE_HTML_DESCRIPTION_`}),o(f,{"function-name":`filterEscapeHtml`,"type-import":`filters`}),o(p,{"function-name":`filterEscapeHtml`}),o(m,{"arguments-text":e.argumentsText,"function-description":`filterEscapeHtml(value)`},null,8,[`arguments-text`]),o(h),o(g,{test:e.test},null,8,[`test`])]),_:1},8,[`page-title`])}var C=d(x,[[`render`,S]]);export{C as default};