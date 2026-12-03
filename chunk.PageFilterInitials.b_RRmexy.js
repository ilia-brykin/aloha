import{t as e}from"./chunk.AlohaPage.hFSHm0Ss.js";import{n as t,r as n,t as r}from"./chunk.PageFilterTest.BtSolMmN.js";import{t as i}from"./chunk.PageFilterImportCompositionApi.CyduXyN7.js";import{t as a}from"./chunk.AlohaExample.BajwyNq-.js";import{t as o}from"./chunk.filterInitials.Ba2nvkdY.js";import{Gt as s,Ht as c,Jt as l,Ut as u,Vt as d,cn as f,mn as p,on as m,un as h,wn as g,zt as _}from"./chunk.vendor.DbolJ89Z.js";import{t as v}from"./chunk._plugin-vue_export-helper.BDNMzG2s.js";import{t as y}from"./chunk.ATranslation.CNjMTgJ7.js";function b(){return{codeHtml:`<div
  v-for="user in users"
  :key="user.name"
  class="a_d_flex a_align_items_center a_gap_2"
>
  <span
    class="a_rounded_circle a_bg_primary a_color_white a_d_inline_flex a_align_items_center a_justify_content_center"
    style="width: 2.5rem; height: 2.5rem;"
    aria-hidden="true"
  >{{ user.initials }}</span>
  <span>{{ user.name }}</span>
</div>`,codeJs:`import {
  filterInitials,
} from "aloha-vue";

const users = [
  "Ilia Brykin",
  "Anna Maria Schmidt",
  "Ölçer Ünal",
].map(name => ({
  name,
  initials: filterInitials(name),
}));`,users:[`Ilia Brykin`,`Anna Maria Schmidt`,`Ölçer Ünal`].map(e=>({name:e,initials:o(e)}))}}var x={name:`PageFilterInitialsAvatar`,components:{AlohaExample:a},setup(){let{codeHtml:e,codeJs:t,users:n}=b();return{codeHtml:e,codeJs:t,users:n}}},S={class:`a_d_flex a_flex_column a_gap_2`},C={class:`a_rounded_circle a_bg_primary a_color_white a_d_inline_flex a_align_items_center a_justify_content_center`,style:{width:`2.5rem`,height:`2.5rem`},"aria-hidden":`true`};function w(e,t,n,r,i,a){let o=h(`aloha-example`);return m(),u(o,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_PAGE_FILTER_INITIALS_AVATAR_HEADER_`,description:`_PAGE_FILTER_INITIALS_AVATAR_DESCRIPTION_`,"is-code-visible-default":!0},{default:p(()=>[c(`div`,S,[(m(!0),s(_,null,f(e.users,e=>(m(),s(`div`,{class:`a_d_flex a_align_items_center a_gap_2`,key:e.name},[c(`span`,C,g(e.initials),1),c(`span`,null,g(e.name),1)]))),128))])]),_:1},8,[`code-html`,`code-js`])}var T=v(x,[[`render`,w]]);function E(){return{codeJs:d(()=>`filterInitials("Ilia Brykin");
// ${o(`Ilia Brykin`)}

filterInitials("Anna Maria Schmidt");
// ${o(`Anna Maria Schmidt`)}

filterInitials("Anna-Lena Müller");
// ${o(`Anna-Lena Müller`)}

filterInitials("Ölçer Ünal");
// ${o(`Ölçer Ünal`)}

filterInitials("Max");
// ${o(`Max`)}`)}}var D={name:`PageFilterInitialsExample`,components:{AlohaExample:a},setup(){let{codeJs:e}=E();return{codeJs:e}}};function O(e,t,n,r,i,a){let o=h(`aloha-example`);return m(),u(o,{"code-js":e.codeJs,header:`_A_BASIC_USAGE_`,"is-code-visible-default":!0},null,8,[`code-js`])}var k=v(D,[[`render`,O]]);function A(){return{codeJs:d(()=>`filterInitials("anna schmidt", { isUppercase: false });
// ${o(`anna schmidt`,{isUppercase:!1})}`)}}var j={name:`PageFilterInitialsIsUppercase`,components:{AlohaExample:a},setup(){let{codeJs:e}=A();return{codeJs:e}}};function M(e,t,n,r,i,a){let o=h(`aloha-example`);return m(),u(o,{"code-js":e.codeJs,header:`isUppercase`,"is-code-visible-default":!0},null,8,[`code-js`])}var N=v(j,[[`render`,M]]);function P(){return{codeJs:d(()=>`filterInitials("Anna Maria Schmidt", { limit: 3 });
// ${o(`Anna Maria Schmidt`,{limit:3})}

filterInitials("Anna Maria Schmidt", { limit: 1 });
// ${o(`Anna Maria Schmidt`,{limit:1})}`)}}var F={name:`PageFilterInitialsLimit`,components:{AlohaExample:a},setup(){let{codeJs:e}=P();return{codeJs:e}}};function I(e,t,n,r,i,a){let o=h(`aloha-example`);return m(),u(o,{"code-js":e.codeJs,header:`limit`,"is-code-visible-default":!0},null,8,[`code-js`])}var L=v(F,[[`render`,I]]);function R(){return{argumentsText:[{value:`value`,types:[`String`],text:`_PAGE_FILTER_INITIALS_ARGUMENTS_VALUE_`},{value:`[limit=2]`,types:[`Number`],text:`_PAGE_FILTER_INITIALS_ARGUMENTS_LIMIT_`},{value:`[isUppercase=true]`,types:[`Boolean`],text:`_PAGE_FILTER_INITIALS_ARGUMENTS_IS_UPPERCASE_`}]}}function z(){return{pageTitle:`filterInitials`}}var B=`import {
  describe,
  expect,
  it,
} from "vitest";

import filterInitials from "../filterInitials.js";

describe("filterInitials", () => {
  it("default", () => {
    expect(filterInitials("Ilia Brykin")).toBe("IB");
    expect(filterInitials("anna maria schmidt")).toBe("AS");
    expect(filterInitials("Anna-Lena Schmidt")).toBe("AS");
    expect(filterInitials("  Max  ")).toBe("M");
    expect(filterInitials("Ölçer Ünal")).toBe("ÖÜ");
    expect(filterInitials("Иван Петров")).toBe("ИП");
    expect(filterInitials("(Max) Mustermann")).toBe("MM");
  });

  it("limit", () => {
    expect(filterInitials("Anna Maria Schmidt", { limit: 3 })).toBe("AMS");
    expect(filterInitials("Anna Maria Schmidt", { limit: 1 })).toBe("A");
    expect(filterInitials("Anna Maria Schmidt", { limit: 0 })).toBe("");
  });

  it("isUppercase", () => {
    expect(filterInitials("anna schmidt", { isUppercase: false })).toBe("as");
  });

  it("empty values", () => {
    expect(filterInitials(undefined)).toBe("");
    expect(filterInitials(null)).toBe("");
    expect(filterInitials("")).toBe("");
    expect(filterInitials(" - ")).toBe("");
  });
});
`,V={name:`PageFilterInitials`,components:{AlohaPage:e,ATranslation:y,PageFilterArguments:n,PageFilterImportCompositionApi:i,PageFilterImportFunction:t,PageFilterInitialsAvatar:T,PageFilterInitialsExample:k,PageFilterInitialsIsUppercase:N,PageFilterInitialsLimit:L,PageFilterTest:r},setup(){let{pageTitle:e}=z(),{argumentsText:t}=R();return{argumentsText:t,pageTitle:e,test:B}}};function H(e,t,n,r,i,a){let o=h(`a-translation`),s=h(`page-filter-import-function`),c=h(`page-filter-import-composition-api`),d=h(`page-filter-arguments`),f=h(`page-filter-initials-example`),g=h(`page-filter-initials-limit`),_=h(`page-filter-initials-is-uppercase`),v=h(`page-filter-initials-avatar`),y=h(`page-filter-test`),b=h(`aloha-page`);return m(),u(b,{"page-title":e.pageTitle},{body:p(()=>[l(o,{tag:`p`,html:`_PAGE_FILTER_INITIALS_DESCRIPTION_`}),l(s,{"function-name":`filterInitials`,"type-import":`filters`}),l(c,{"function-name":`filterInitials`}),l(d,{"arguments-text":e.argumentsText,"function-description":`filterInitials(value, { [limit=2], [isUppercase=true] })`},null,8,[`arguments-text`]),l(f),l(g),l(_),l(v),l(y,{test:e.test},null,8,[`test`])]),_:1},8,[`page-title`])}var U=v(V,[[`render`,H]]);export{U as default};