import{t as e}from"./chunk.AlohaPage.DdBDTudM.js";import{Jt as t,Qt as n,Sn as r,Xt as i,Zt as a,_n as o,pn as s,tn as c,vn as l,wn as u,xn as d}from"./chunk.vendor.DfDYYihs.js";import{t as f}from"./chunk.AlohaExample.CgeyHRVA.js";import{t as p}from"./chunk.AClickOutside.DnNWbh_Y.js";import{l as m,t as h}from"./chunk.ATranslation.D4jANxcB.js";import{t as g}from"./chunk._plugin-vue_export-helper.BDNMzG2s.js";function _(){return{codeHtmlBasic:`<button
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
};`}}var v={name:`PageClickOutsideExample`,components:{AlohaExample:f,ATranslation:h},directives:{AClickOutside:p},setup(){let e=u(!1),t=()=>{e.value=!1};return{..._(),close:t,isOpen:e}}},y={key:0,class:`a_p_3 a_mt_3`,style:{border:`1px solid var(--a_border_color)`,"border-radius":`.5rem`}};function b(e,t,i,u,f,p){let m=o(`a-translation`),h=o(`aloha-example`),g=l(`a-click-outside`);return s(),n(`div`,null,[c(h,{"code-html":e.codeHtmlBasic,"code-js":e.codeJsBasic,header:`_A_CLICK_OUTSIDE_DIRECTIVE_EXAMPLE_BASIC_`},{default:d(()=>[c(m,{class:`a_btn a_btn_primary docs_click_outside_toggle`,tag:`button`,type:`button`,text:`_A_CLICK_OUTSIDE_DIRECTIVE_OPEN_`,onClick:t[0]||=t=>e.isOpen=!e.isOpen}),e.isOpen?r((s(),n(`div`,y,[c(m,{tag:`span`,text:`_A_CLICK_OUTSIDE_DIRECTIVE_PANEL_`})])),[[g,{handler:e.close,exclude:[`.docs_click_outside_toggle`]}]]):a(``,!0)]),_:1},8,[`code-html`,`code-js`])])}var x=g(v,[[`render`,b]]);function S(){let e=t(()=>m({placeholder:`_A_CLICK_OUTSIDE_DIRECTIVE_NAME_`}));return{pageTitle:t(()=>`AClickOutside${e.value?` (${e.value})`:``}`)}}var C={name:`PageClickOutside`,components:{AlohaPage:e,ATranslation:h,PageClickOutsideExample:x},setup(){let{pageTitle:e}=S();return{pageTitle:e}}};function w(e,t,n,r,a,l){let u=o(`a-translation`),f=o(`page-click-outside-example`),p=o(`aloha-page`);return s(),i(p,{"page-title":e.pageTitle},{body:d(()=>[c(u,{tag:`div`,html:`_A_CLICK_OUTSIDE_DIRECTIVE_DESCRIPTION_`}),c(u,{class:`a_mt_3`,tag:`div`,html:`_A_CLICK_OUTSIDE_DIRECTIVE_OPTIONS_`}),c(f)]),_:1},8,[`page-title`])}var T=g(C,[[`render`,w]]);export{T as default};