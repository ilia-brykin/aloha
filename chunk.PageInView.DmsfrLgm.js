import{t as e}from"./chunk.AlohaPage.CEsK_Idy.js";import{$t as t,An as n,Cn as r,Sn as i,Tn as a,Xt as o,Yt as s,Zt as c,mn as l,nn as u,vn as d,yn as f}from"./chunk.vendor.BtQAk4eC.js";import{t as p}from"./chunk.AlohaExample.CvNnoriR.js";import{t as m}from"./chunk.AInView.C70wheWk.js";import{l as h,t as g}from"./chunk.ATranslation.BS_RhtrQ.js";import{t as _}from"./chunk._plugin-vue_export-helper.BDNMzG2s.js";function v(){return{codeHtmlBasic:`<div v-a-in-view="onInView">...</div>`,codeJsBasic:`import {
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
};`}}var y={name:`PageInViewExample`,components:{AlohaExample:p,ATranslation:g},directives:{AInView:m},setup(){let e=a(!1),t=t=>{e.value=t.isIntersecting};return{...v(),isVisible:e,onInView:t}}},b={style:{height:`10rem`,overflow:`auto`,border:`1px solid var(--a_border_color)`,"border-radius":`.5rem`}};function x(e,a,s,c,p,m){let h=d(`a-translation`),g=d(`aloha-example`),_=f(`a-in-view`);return l(),t(`div`,null,[u(g,{"code-html":e.codeHtmlBasic,"code-js":e.codeJsBasic,header:`_A_IN_VIEW_DIRECTIVE_EXAMPLE_BASIC_`},{default:i(()=>[u(h,{class:`a_mb_2`,tag:`p`,text:`_A_IN_VIEW_DIRECTIVE_HINT_`}),o(`div`,b,[a[0]||=o(`div`,{style:{height:`14rem`}},null,-1),r((l(),t(`div`,{class:n([`a_p_2`,e.isVisible?`a_text_success`:`a_text_danger`])},[u(h,{tag:`span`,text:e.isVisible?`_A_IN_VIEW_DIRECTIVE_VISIBLE_`:`_A_IN_VIEW_DIRECTIVE_HIDDEN_`},null,8,[`text`])],2)),[[_,e.onInView]]),a[1]||=o(`div`,{style:{height:`14rem`}},null,-1)])]),_:1},8,[`code-html`,`code-js`])])}var S=_(y,[[`render`,x]]);function C(){let e=s(()=>h({placeholder:`_A_IN_VIEW_DIRECTIVE_NAME_`}));return{pageTitle:s(()=>`AInView${e.value?` (${e.value})`:``}`)}}var w={name:`PageInView`,components:{AlohaPage:e,ATranslation:g,PageInViewExample:S},setup(){let{pageTitle:e}=C();return{pageTitle:e}}};function T(e,t,n,r,a,o){let s=d(`a-translation`),f=d(`page-in-view-example`),p=d(`aloha-page`);return l(),c(p,{"page-title":e.pageTitle},{body:i(()=>[u(s,{tag:`div`,html:`_A_IN_VIEW_DIRECTIVE_DESCRIPTION_`}),u(s,{class:`a_mt_3`,tag:`div`,html:`_A_IN_VIEW_DIRECTIVE_OPTIONS_`}),u(f)]),_:1},8,[`page-title`])}var E=_(w,[[`render`,T]]);export{E as default};