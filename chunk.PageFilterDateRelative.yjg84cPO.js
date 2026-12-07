import{t as e}from"./chunk.AlohaPage.D9NCVqEB.js";import{n as t,r as n,t as r}from"./chunk.PageFilterTest.CDmh_cIk.js";import{t as i}from"./chunk.AlohaExample.CgeyHRVA.js";import{Jt as a,Xt as o,_n as s,pn as c,tn as l,xn as u}from"./chunk.vendor.DfDYYihs.js";import{t as d}from"./chunk.filterDateRelative.mvzLRIH5.js";import{t as f}from"./chunk._plugin-vue_export-helper.BDNMzG2s.js";import{t as p}from"./chunk.PageFilterImportCompositionApi.BucFK6go.js";import{t as m}from"./chunk.ATranslation.D4jANxcB.js";function h(){return{codeJs:a(()=>`filterDateRelative(new Date(Date.now() - 5 * 60 * 1000));
// ${d(new Date(Date.now()-3e5))}

filterDateRelative(new Date(Date.now() + 2 * 24 * 60 * 60 * 1000));
// ${d(new Date(Date.now()+1728e5))}

filterDateRelative("Aloha");
// ${d(`Aloha`)}`)}}var g={name:`PageFilterDateRelativeExample`,components:{AlohaExample:i},setup(){let{codeJs:e}=h();return{codeJs:e}}};function _(e,t,n,r,i,a){let l=s(`aloha-example`);return c(),o(l,{"code-js":e.codeJs,header:`_A_BASIC_USAGE_`,"is-code-visible-default":!0},null,8,[`code-js`])}var v=f(g,[[`render`,_]]);function y(){return{codeJs:a(()=>`filterDateRelative("2026-01-01", { now: "2026-03-10" });
// ${d(`2026-01-01`,{now:`2026-03-10`})}

filterDateRelative("2026-03-10T12:00:00", { now: "2026-03-10T11:58:00" });
// ${d(`2026-03-10T12:00:00`,{now:`2026-03-10T11:58:00`})}`)}}var b={name:`PageFilterDateRelativeNow`,components:{AlohaExample:i},setup(){let{codeJs:e}=y();return{codeJs:e}}};function x(e,t,n,r,i,a){let l=s(`aloha-example`);return c(),o(l,{"code-js":e.codeJs,header:`now`,"is-code-visible-default":!0},null,8,[`code-js`])}var S=f(b,[[`render`,x]]);function C(){return{codeJs:a(()=>`filterDateRelative("2026-03-09T12:00:00", { now: "2026-03-10T12:00:00" });
// ${d(`2026-03-09T12:00:00`,{now:`2026-03-10T12:00:00`})}

filterDateRelative("2026-03-09T12:00:00", { now: "2026-03-10T12:00:00", numeric: "always" });
// ${d(`2026-03-09T12:00:00`,{now:`2026-03-10T12:00:00`,numeric:`always`})}`)}}var w={name:`PageFilterDateRelativeNumeric`,components:{AlohaExample:i},setup(){let{codeJs:e}=C();return{codeJs:e}}};function T(e,t,n,r,i,a){let l=s(`aloha-example`);return c(),o(l,{"code-js":e.codeJs,header:`numeric`,"is-code-visible-default":!0},null,8,[`code-js`])}var E=f(w,[[`render`,T]]);function D(){return{argumentsText:[{value:`value`,types:[`String`,`Date`],text:`_PAGE_FILTER_DATE_RELATIVE_ARGUMENTS_VALUE_`},{value:`[now=new Date()]`,types:[`String`,`Date`],text:`_PAGE_FILTER_DATE_RELATIVE_ARGUMENTS_NOW_`},{value:`[locale]`,types:[`String`],text:`_PAGE_FILTER_DATE_RELATIVE_ARGUMENTS_LOCALE_`},{value:`[numeric="auto"]`,types:[`String`],text:`_PAGE_FILTER_DATE_RELATIVE_ARGUMENTS_NUMERIC_`}]}}function O(){return{pageTitle:`filterDateRelative`}}var k=`import {
  afterEach,
  describe,
  expect,
  it,
} from "vitest";

import {
  setLanguage,
} from "../../ATranslation/compositionAPI/ATranslationAPI";

import filterDateRelative from "../filterDateRelative.js";

const NOW = "2026-03-10T12:00:00";

describe("filterDateRelative", () => {
  afterEach(() => {
    setLanguage("de");
  });

  it("default (de)", () => {
    expect(filterDateRelative("2026-03-10T11:55:00", { now: NOW })).toBe("vor 5 Minuten");
    expect(filterDateRelative("2026-03-10T12:00:30", { now: NOW })).toBe("in 30 Sekunden");
    expect(filterDateRelative("2026-03-10T09:00:00", { now: NOW })).toBe("vor 3 Stunden");
    expect(filterDateRelative("2026-03-12T12:00:00", { now: NOW })).toBe("übermorgen");
    expect(filterDateRelative("2026-03-09T12:00:00", { now: NOW })).toBe("gestern");
    expect(filterDateRelative("2026-02-24T12:00:00", { now: NOW })).toBe("vor 2 Wochen");
    expect(filterDateRelative("2025-12-10T12:00:00", { now: NOW })).toBe("vor 3 Monaten");
    expect(filterDateRelative("2028-03-10T12:00:00", { now: NOW })).toBe("in 2 Jahren");
    expect(filterDateRelative(NOW, { now: NOW })).toBe("jetzt");
  });

  it("numeric", () => {
    expect(filterDateRelative("2026-03-09T12:00:00", { now: NOW, numeric: "always" })).toBe("vor 1 Tag");
    expect(filterDateRelative("2026-03-11T12:00:00", { now: NOW, numeric: "always" })).toBe("in 1 Tag");
  });

  it("uses the current language", () => {
    setLanguage("en");
    expect(filterDateRelative("2026-03-10T11:55:00", { now: NOW })).toBe("5 minutes ago");
    expect(filterDateRelative("2026-03-11T12:00:00", { now: NOW })).toBe("tomorrow");
  });

  it("Date objects", () => {
    expect(filterDateRelative(new Date(2026, 2, 10, 11, 0, 0), { now: new Date(2026, 2, 10, 12, 0, 0) })).toBe("vor 1 Stunde");
  });

  it("invalid and empty values", () => {
    expect(filterDateRelative("Aloha", { now: NOW })).toBe("Aloha");
    expect(filterDateRelative(undefined)).toBe("");
    expect(filterDateRelative(null)).toBe("");
    expect(filterDateRelative("")).toBe("");
  });
});

describe("filterDateRelative: language", () => {
  afterEach(() => {
    setLanguage("de");
  });

  it("follows the language of the library", () => {
    setLanguage("en");
    expect(filterDateRelative("2026-03-10T11:55:00", { now: NOW })).toBe("5 minutes ago");
    setLanguage("fr");
    expect(filterDateRelative("2026-03-10T11:55:00", { now: NOW })).toBe("il y a 5 minutes");
  });

  it("the option locale wins over the language of the library", () => {
    setLanguage("en");
    expect(filterDateRelative("2026-03-10T11:55:00", { now: NOW, locale: "de" })).toBe("vor 5 Minuten");
    expect(filterDateRelative("2026-03-10T11:55:00", { now: NOW, locale: "es" })).toBe("hace 5 minutos");
  });

  it("an empty language of the library: the default of Intl", () => {
    setLanguage("");
    expect(typeof filterDateRelative("2026-03-10T11:55:00", { now: NOW })).toBe("string");
  });
});
`,A={name:`PageFilterDateRelative`,components:{AlohaPage:e,ATranslation:m,PageFilterArguments:n,PageFilterDateRelativeExample:v,PageFilterDateRelativeNow:S,PageFilterDateRelativeNumeric:E,PageFilterImportCompositionApi:p,PageFilterImportFunction:t,PageFilterTest:r},setup(){let{pageTitle:e}=O(),{argumentsText:t}=D();return{argumentsText:t,pageTitle:e,test:k}}};function j(e,t,n,r,i,a){let d=s(`a-translation`),f=s(`page-filter-import-function`),p=s(`page-filter-import-composition-api`),m=s(`page-filter-arguments`),h=s(`page-filter-date-relative-example`),g=s(`page-filter-date-relative-numeric`),_=s(`page-filter-date-relative-now`),v=s(`page-filter-test`),y=s(`aloha-page`);return c(),o(y,{"page-title":e.pageTitle},{body:u(()=>[l(d,{tag:`p`,html:`_PAGE_FILTER_DATE_RELATIVE_DESCRIPTION_`}),l(f,{"function-name":`filterDateRelative`,"type-import":`filters`}),l(p,{"function-name":`filterDateRelative`}),l(m,{"arguments-text":e.argumentsText,"function-description":`filterDateRelative(value, { [now=new Date()], [numeric="auto"] })`},null,8,[`arguments-text`]),l(h),l(g),l(_),l(v,{test:e.test},null,8,[`test`])]),_:1},8,[`page-title`])}var M=f(A,[[`render`,j]]);export{M as default};