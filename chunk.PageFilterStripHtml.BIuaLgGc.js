import{t as e}from"./chunk.AlohaPage.9yge-Kqw.js";import{n as t,r as n,t as r}from"./chunk.PageFilterTest.CDmh_cIk.js";import{t as i}from"./chunk.PageFilterImportCompositionApi.BucFK6go.js";import{t as a}from"./chunk.AlohaExample.CgeyHRVA.js";import{Jt as o,Xt as s,_n as c,pn as l,tn as u,xn as d}from"./chunk.vendor.DfDYYihs.js";import{t as f}from"./chunk.filterStripHtml.CQDU_r9O.js";import{t as p}from"./chunk._plugin-vue_export-helper.BDNMzG2s.js";import{t as m}from"./chunk.ATranslation.D4jANxcB.js";function h(){return{codeJs:o(()=>`filterStripHtml("<p>Hello <strong>World</strong></p>");
// ${f(`<p>Hello <strong>World</strong></p>`)}

filterStripHtml("Tom &amp; Jerry");
// ${f(`Tom &amp; Jerry`)}

filterStripHtml("<script>alert(1)<\/script>Text");
// ${f(`<script>alert(1)<\/script>Text`)}`)}}var g={name:`PageFilterStripHtmlExample`,components:{AlohaExample:a},setup(){let{codeJs:e}=h();return{codeJs:e}}};function _(e,t,n,r,i,a){let o=c(`aloha-example`);return l(),s(o,{"code-js":e.codeJs,header:`_A_BASIC_USAGE_`,"is-code-visible-default":!0},null,8,[`code-js`])}var v=p(g,[[`render`,_]]);function y(){return{argumentsText:[{value:`value`,types:[`String`],text:`_PAGE_FILTER_STRIP_HTML_ARGUMENTS_VALUE_`}]}}function b(){return{pageTitle:`filterStripHtml`}}var x=`import {
  describe,
  expect,
  it,
} from "vitest";

import filterStripHtml from "../filterStripHtml.js";

describe("filterStripHtml", () => {
  it("default", () => {
    expect(filterStripHtml("<p>Hello <strong>World</strong></p>")).toBe("Hello World");
    expect(filterStripHtml("No tags")).toBe("No tags");
    expect(filterStripHtml(42)).toBe("42");
  });

  it("decodes entities", () => {
    expect(filterStripHtml("Tom &amp; Jerry &lt;3")).toBe("Tom & Jerry <3");
  });

  it("removes script and style with their contents", () => {
    expect(filterStripHtml("<script>alert(1)<\/script>Hi<style>p { color: red; }</style>")).toBe("Hi");
    expect(filterStripHtml("<img src=x onerror=alert(1)>Text")).toBe("Text");
  });

  it("empty values", () => {
    expect(filterStripHtml(undefined)).toBe("");
    expect(filterStripHtml(null)).toBe("");
    expect(filterStripHtml("")).toBe("");
  });
});
`,S={name:`PageFilterStripHtml`,components:{AlohaPage:e,ATranslation:m,PageFilterArguments:n,PageFilterImportCompositionApi:i,PageFilterImportFunction:t,PageFilterStripHtmlExample:v,PageFilterTest:r},setup(){let{pageTitle:e}=b(),{argumentsText:t}=y();return{argumentsText:t,pageTitle:e,test:x}}};function C(e,t,n,r,i,a){let o=c(`a-translation`),f=c(`page-filter-import-function`),p=c(`page-filter-import-composition-api`),m=c(`page-filter-arguments`),h=c(`page-filter-strip-html-example`),g=c(`page-filter-test`),_=c(`aloha-page`);return l(),s(_,{"page-title":e.pageTitle},{body:d(()=>[u(o,{tag:`p`,html:`_PAGE_FILTER_STRIP_HTML_DESCRIPTION_`}),u(f,{"function-name":`filterStripHtml`,"type-import":`filters`}),u(p,{"function-name":`filterStripHtml`}),u(m,{"arguments-text":e.argumentsText,"function-description":`filterStripHtml(value)`},null,8,[`arguments-text`]),u(h),u(g,{test:e.test},null,8,[`test`])]),_:1},8,[`page-title`])}var w=p(S,[[`render`,C]]);export{w as default};