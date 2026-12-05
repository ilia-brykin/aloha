import{t as e}from"./chunk.AlohaPage.BEEzYxCH.js";import{Jt as t,Qt as n,Sn as r,Xt as i,Yt as a,_n as o,kn as s,pn as c,tn as l,vn as u,wn as d,xn as f}from"./chunk.vendor.DfDYYihs.js";import{t as p}from"./chunk.AlohaExample.CgeyHRVA.js";import{t as m}from"./chunk.AInView.BLDaq0YQ.js";import{l as h,t as g}from"./chunk.ATranslation.D4jANxcB.js";import{t as _}from"./chunk._plugin-vue_export-helper.BDNMzG2s.js";function v(){return{codeHtmlBasic:`<div v-a-in-view="onInView">...</div>`,codeJsBasic:`import {
  ref,
} from "vue";
import {
  AInView,
} from "aloha-vue";

export default {
  directives: {
    AInView,
  },
  setup() {
    const isVisible = ref(false);

    const onInView = info => {
      isVisible.value = info.isIntersecting;
    };

    return {
      isVisible,
      onInView,
    };
  },
};`}}var y={name:`PageInViewExample`,components:{AlohaExample:p,ATranslation:g},directives:{AInView:m},setup(){let e=d(!1),t=t=>{e.value=t.isIntersecting};return{...v(),isVisible:e,onInView:t}}},b={style:{height:`10rem`,overflow:`auto`,border:`1px solid var(--a_border_color)`,"border-radius":`.5rem`}};function x(e,t,i,d,p,m){let h=o(`a-translation`),g=o(`aloha-example`),_=u(`a-in-view`);return c(),n(`div`,null,[l(g,{"code-html":e.codeHtmlBasic,"code-js":e.codeJsBasic,header:`_A_IN_VIEW_DIRECTIVE_EXAMPLE_BASIC_`},{default:f(()=>[l(h,{class:`a_mb_2`,tag:`p`,text:`_A_IN_VIEW_DIRECTIVE_HINT_`}),a(`div`,b,[t[0]||=a(`div`,{style:{height:`14rem`}},null,-1),r((c(),n(`div`,{class:s([`a_p_2`,e.isVisible?`a_text_success`:`a_text_danger`])},[l(h,{tag:`span`,text:e.isVisible?`_A_IN_VIEW_DIRECTIVE_VISIBLE_`:`_A_IN_VIEW_DIRECTIVE_HIDDEN_`},null,8,[`text`])],2)),[[_,e.onInView]]),t[1]||=a(`div`,{style:{height:`14rem`}},null,-1)])]),_:1},8,[`code-html`,`code-js`])])}var S=_(y,[[`render`,x]]);function C(){let e=t(()=>h({placeholder:`_A_IN_VIEW_DIRECTIVE_NAME_`}));return{pageTitle:t(()=>`AInView${e.value?` (${e.value})`:``}`)}}var w={name:`PageInView`,components:{AlohaPage:e,ATranslation:g,PageInViewExample:S},setup(){let{pageTitle:e}=C();return{pageTitle:e}}};function T(e,t,n,r,a,s){let u=o(`a-translation`),d=o(`page-in-view-example`),p=o(`aloha-page`);return c(),i(p,{"page-title":e.pageTitle},{body:f(()=>[l(u,{tag:`div`,html:`_A_IN_VIEW_DIRECTIVE_DESCRIPTION_`}),l(u,{class:`a_mt_3`,tag:`div`,html:`_A_IN_VIEW_DIRECTIVE_OPTIONS_`}),l(d)]),_:1},8,[`page-title`])}var E=_(w,[[`render`,T]]);export{E as default};