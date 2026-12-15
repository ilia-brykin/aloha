import{t as e}from"./chunk.AlohaPage.CEsK_Idy.js";import{$t as t,Cn as n,Qt as r,Sn as i,Tn as a,Yt as o,Zt as s,mn as c,nn as l,vn as u,yn as d}from"./chunk.vendor.BtQAk4eC.js";import{t as f}from"./chunk.AlohaExample.CvNnoriR.js";import{t as p}from"./chunk.AClickOutside.LNfqSLyB.js";import{l as m,t as h}from"./chunk.ATranslation.BS_RhtrQ.js";import{t as g}from"./chunk._plugin-vue_export-helper.BDNMzG2s.js";function _(){return{codeHtmlBasic:`<button
  class="a_btn a_btn_primary toggle"
  type="button"
  @click="isOpen = !isOpen"
>Open</button>
<div
  v-if="isOpen"
  v-a-click-outside="{ handler: close, exclude: ['.toggle'] }"
>
  Click outside of this panel to close it.
</div>`,codeJsBasic:`import {
  ref,
} from "vue";
import {
  AClickOutside,
} from "aloha-vue";

export default {
  directives: {
    AClickOutside,
  },
  setup() {
    const isOpen = ref(false);

    const close = () => {
      isOpen.value = false;
    };

    return {
      close,
      isOpen,
    };
  },
};`}}var v={name:`PageClickOutsideExample`,components:{AlohaExample:f,ATranslation:h},directives:{AClickOutside:p},setup(){let e=a(!1),t=()=>{e.value=!1};return{..._(),close:t,isOpen:e}}},y={key:0,class:`a_p_3 a_mt_3`,style:{border:`1px solid var(--a_border_color)`,"border-radius":`.5rem`}};function b(e,a,o,s,f,p){let m=u(`a-translation`),h=u(`aloha-example`),g=d(`a-click-outside`);return c(),t(`div`,null,[l(h,{"code-html":e.codeHtmlBasic,"code-js":e.codeJsBasic,header:`_A_CLICK_OUTSIDE_DIRECTIVE_EXAMPLE_BASIC_`},{default:i(()=>[l(m,{class:`a_btn a_btn_primary docs_click_outside_toggle`,tag:`button`,type:`button`,text:`_A_CLICK_OUTSIDE_DIRECTIVE_OPEN_`,onClick:a[0]||=t=>e.isOpen=!e.isOpen}),e.isOpen?n((c(),t(`div`,y,[l(m,{tag:`span`,text:`_A_CLICK_OUTSIDE_DIRECTIVE_PANEL_`})])),[[g,{handler:e.close,exclude:[`.docs_click_outside_toggle`]}]]):r(``,!0)]),_:1},8,[`code-html`,`code-js`])])}var x=g(v,[[`render`,b]]);function S(){let e=o(()=>m({placeholder:`_A_CLICK_OUTSIDE_DIRECTIVE_NAME_`}));return{pageTitle:o(()=>`AClickOutside${e.value?` (${e.value})`:``}`)}}var C={name:`PageClickOutside`,components:{AlohaPage:e,ATranslation:h,PageClickOutsideExample:x},setup(){let{pageTitle:e}=S();return{pageTitle:e}}};function w(e,t,n,r,a,o){let d=u(`a-translation`),f=u(`page-click-outside-example`),p=u(`aloha-page`);return c(),s(p,{"page-title":e.pageTitle},{body:i(()=>[l(d,{tag:`div`,html:`_A_CLICK_OUTSIDE_DIRECTIVE_DESCRIPTION_`}),l(d,{class:`a_mt_3`,tag:`div`,html:`_A_CLICK_OUTSIDE_DIRECTIVE_OPTIONS_`}),l(f)]),_:1},8,[`page-title`])}var T=g(C,[[`render`,w]]);export{T as default};