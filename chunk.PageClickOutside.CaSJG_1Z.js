import{t as e}from"./chunk.AlohaPage.Chattoqi.js";import{Gt as t,Jt as n,Ut as r,Vt as i,Wt as a,_n as o,dn as s,hn as c,mn as l,on as u,un as d}from"./chunk.vendor.DbolJ89Z.js";import{t as f}from"./chunk.AlohaExample.BajwyNq-.js";import{t as p}from"./chunk.AClickOutside.C6VEbAjF.js";import{l as m,t as h}from"./chunk.ATranslation.CNjMTgJ7.js";import{t as g}from"./chunk._plugin-vue_export-helper.BDNMzG2s.js";function _(){return{codeHtmlBasic:`<button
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
};`}}var v={name:`PageClickOutsideExample`,components:{AlohaExample:f,ATranslation:h},directives:{AClickOutside:p},setup(){let e=o(!1),t=()=>{e.value=!1};return{..._(),close:t,isOpen:e}}},y={key:0,class:`a_p_3 a_mt_3`,style:{border:`1px solid var(--a_border_color)`,"border-radius":`.5rem`}};function b(e,r,i,o,f,p){let m=d(`a-translation`),h=d(`aloha-example`),g=s(`a-click-outside`);return u(),t(`div`,null,[n(h,{"code-html":e.codeHtmlBasic,"code-js":e.codeJsBasic,header:`_A_CLICK_OUTSIDE_DIRECTIVE_EXAMPLE_BASIC_`},{default:l(()=>[n(m,{class:`a_btn a_btn_primary docs_click_outside_toggle`,tag:`button`,type:`button`,text:`_A_CLICK_OUTSIDE_DIRECTIVE_OPEN_`,onClick:r[0]||=t=>e.isOpen=!e.isOpen}),e.isOpen?c((u(),t(`div`,y,[n(m,{tag:`span`,text:`_A_CLICK_OUTSIDE_DIRECTIVE_PANEL_`})])),[[g,{handler:e.close,exclude:[`.docs_click_outside_toggle`]}]]):a(``,!0)]),_:1},8,[`code-html`,`code-js`])])}var x=g(v,[[`render`,b]]);function S(){let e=i(()=>m({placeholder:`_A_CLICK_OUTSIDE_DIRECTIVE_NAME_`}));return{pageTitle:i(()=>`AClickOutside${e.value?` (${e.value})`:``}`)}}var C={name:`PageClickOutside`,components:{AlohaPage:e,ATranslation:h,PageClickOutsideExample:x},setup(){let{pageTitle:e}=S();return{pageTitle:e}}};function w(e,t,i,a,o,s){let c=d(`a-translation`),f=d(`page-click-outside-example`),p=d(`aloha-page`);return u(),r(p,{"page-title":e.pageTitle},{body:l(()=>[n(c,{tag:`div`,html:`_A_CLICK_OUTSIDE_DIRECTIVE_DESCRIPTION_`}),n(c,{class:`a_mt_3`,tag:`div`,html:`_A_CLICK_OUTSIDE_DIRECTIVE_OPTIONS_`}),n(f)]),_:1},8,[`page-title`])}var T=g(C,[[`render`,w]]);export{T as default};