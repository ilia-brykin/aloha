import{t as e}from"./chunk.AlohaPage.CSukKDLO.js";import{Gt as t,Jt as n,Ut as r,Vt as i,Wt as a,_n as o,dn as s,hn as c,mn as l,on as u,un as d}from"./chunk.vendor.DbolJ89Z.js";import{t as f}from"./chunk.AlohaExample.DzqpArTl.js";import{t as p}from"./chunk.AFocus.BcZUGHon.js";import{l as m,t as h}from"./chunk.ATranslation.CNjMTgJ7.js";import{t as g}from"./chunk._plugin-vue_export-helper.BDNMzG2s.js";function _(){return{codeHtmlBasic:`<button
  class="a_btn a_btn_primary"
  type="button"
  @click="show = !show"
>Show the field</button>
<input
  v-if="show"
  v-a-focus
  class="a_form_control a_mt_3"
  value="Aloha"
  aria-label="Aloha"
>`,codeJsBasic:`import {
  ref,
} from "vue";
import {
  AFocus,
} from "aloha-vue";

export default {
  directives: {
    AFocus,
  },
  setup() {
    const show = ref(false);

    return {
      show,
    };
  },
};`,codeHtmlSelect:`<input
  v-if="show"
  v-a-focus.select
  class="a_form_control a_mt_3"
  value="Aloha"
  aria-label="Aloha"
>
<!-- the same with options -->
<div v-a-focus="{ selector: 'input', select: true, delay: 100 }">
  <input class="a_form_control" value="Aloha" aria-label="Aloha">
</div>`}}var v={name:`PageFocusExample`,components:{AlohaExample:f,ATranslation:h},directives:{AFocus:p},setup(){let e=o(!1),t=o(!1);return{..._(),show:e,showSelect:t}}},y={key:0,class:`a_form_control a_mt_3`,value:`Aloha`,"aria-label":`Aloha`},b={key:0,class:`a_form_control a_mt_3`,value:`Aloha`,"aria-label":`Aloha`};function x(e,r,i,o,f,p){let m=d(`a-translation`),h=d(`aloha-example`),g=s(`a-focus`);return u(),t(`div`,null,[n(h,{"code-html":e.codeHtmlBasic,"code-js":e.codeJsBasic,header:`_A_FOCUS_DIRECTIVE_EXAMPLE_BASIC_`},{default:l(()=>[n(m,{class:`a_btn a_btn_primary`,tag:`button`,type:`button`,text:`_A_FOCUS_DIRECTIVE_SHOW_`,onClick:r[0]||=t=>e.show=!e.show}),e.show?c((u(),t(`input`,y,null,512)),[[g]]):a(``,!0)]),_:1},8,[`code-html`,`code-js`]),n(h,{class:`a_mt_3`,"code-html":e.codeHtmlSelect,header:`_A_FOCUS_DIRECTIVE_EXAMPLE_SELECT_`},{default:l(()=>[n(m,{class:`a_btn a_btn_primary`,tag:`button`,type:`button`,text:`_A_FOCUS_DIRECTIVE_SHOW_`,onClick:r[1]||=t=>e.showSelect=!e.showSelect}),e.showSelect?c((u(),t(`input`,b,null,512)),[[g,void 0,void 0,{select:!0}]]):a(``,!0)]),_:1},8,[`code-html`])])}var S=g(v,[[`render`,x]]);function C(){let e=i(()=>m({placeholder:`_A_FOCUS_DIRECTIVE_NAME_`}));return{pageTitle:i(()=>`AFocus${e.value?` (${e.value})`:``}`)}}var w={name:`PageFocus`,components:{AlohaPage:e,ATranslation:h,PageFocusExample:S},setup(){let{pageTitle:e}=C();return{pageTitle:e}}};function T(e,t,i,a,o,s){let c=d(`a-translation`),f=d(`page-focus-example`),p=d(`aloha-page`);return u(),r(p,{"page-title":e.pageTitle},{body:l(()=>[n(c,{tag:`div`,html:`_A_FOCUS_DIRECTIVE_DESCRIPTION_`}),n(c,{class:`a_mt_3`,tag:`div`,html:`_A_FOCUS_DIRECTIVE_OPTIONS_`}),n(f)]),_:1},8,[`page-title`])}var E=g(w,[[`render`,T]]);export{E as default};