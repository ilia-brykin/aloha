import{t as e}from"./chunk.AlohaPage.BdvGWiw0.js";import{Gt as t,Ht as n,Kt as r,Wt as i,Yt as a,dn as o,fn as s,gn as c,hn as l,sn as u,vn as d}from"./chunk.vendor.DFTxWoSm.js";import{t as f}from"./chunk.AlohaExample.CGh71gou.js";import{t as p}from"./chunk.AClickOutside.aXp3zDem.js";import{l as m,t as h}from"./chunk.ATranslation.e1zgJbov.js";import{t as g}from"./chunk._plugin-vue_export-helper.BDNMzG2s.js";function _(){return{codeHtmlBasic:`<button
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
};`}}var v={name:`PageClickOutsideExample`,components:{AlohaExample:f,ATranslation:h},directives:{AClickOutside:p},setup(){let e=d(!1),t=()=>{e.value=!1};return{..._(),close:t,isOpen:e}}},y={key:0,class:`a_p_3 a_mt_3`,style:{border:`1px solid var(--a_border_color)`,"border-radius":`.5rem`}};function b(e,n,i,d,f,p){let m=o(`a-translation`),h=o(`aloha-example`),g=s(`a-click-outside`);return u(),r(`div`,null,[a(h,{"code-html":e.codeHtmlBasic,"code-js":e.codeJsBasic,header:`_A_CLICK_OUTSIDE_DIRECTIVE_EXAMPLE_BASIC_`},{default:l(()=>[a(m,{class:`a_btn a_btn_primary docs_click_outside_toggle`,tag:`button`,type:`button`,text:`_A_CLICK_OUTSIDE_DIRECTIVE_OPEN_`,onClick:n[0]||=t=>e.isOpen=!e.isOpen}),e.isOpen?c((u(),r(`div`,y,[a(m,{tag:`span`,text:`_A_CLICK_OUTSIDE_DIRECTIVE_PANEL_`})])),[[g,{handler:e.close,exclude:[`.docs_click_outside_toggle`]}]]):t(``,!0)]),_:1},8,[`code-html`,`code-js`])])}var x=g(v,[[`render`,b]]);function S(){let e=n(()=>m({placeholder:`_A_CLICK_OUTSIDE_DIRECTIVE_NAME_`}));return{pageTitle:n(()=>`AClickOutside${e.value?` (${e.value})`:``}`)}}var C={name:`PageClickOutside`,components:{AlohaPage:e,ATranslation:h,PageClickOutsideExample:x},setup(){let{pageTitle:e}=S();return{pageTitle:e}}};function w(e,t,n,r,s,c){let d=o(`a-translation`),f=o(`page-click-outside-example`),p=o(`aloha-page`);return u(),i(p,{"page-title":e.pageTitle},{body:l(()=>[a(d,{tag:`div`,html:`_A_CLICK_OUTSIDE_DIRECTIVE_DESCRIPTION_`}),a(d,{class:`a_mt_3`,tag:`div`,html:`_A_CLICK_OUTSIDE_DIRECTIVE_OPTIONS_`}),a(f)]),_:1},8,[`page-title`])}var T=g(C,[[`render`,w]]);export{T as default};