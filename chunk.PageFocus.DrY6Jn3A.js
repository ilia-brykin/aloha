import{t as e}from"./chunk.AlohaPage.Bjrg3jTz.js";import{$t as t,Cn as n,Qt as r,Sn as i,Tn as a,Yt as o,Zt as s,mn as c,nn as l,vn as u,yn as d}from"./chunk.vendor.BtQAk4eC.js";import{t as f}from"./chunk.AlohaExample.CvNnoriR.js";import{t as p}from"./chunk.AFocus.D0uOG23e.js";import{l as m,t as h}from"./chunk.ATranslation.BS_RhtrQ.js";import{t as g}from"./chunk._plugin-vue_export-helper.BDNMzG2s.js";function _(){return{codeHtmlBasic:`<button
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
</div>`}}var v={name:`PageFocusExample`,components:{AlohaExample:f,ATranslation:h},directives:{AFocus:p},setup(){let e=a(!1),t=a(!1);return{..._(),show:e,showSelect:t}}},y={key:0,class:`a_form_control a_mt_3`,value:`Aloha`,"aria-label":`Aloha`},b={key:0,class:`a_form_control a_mt_3`,value:`Aloha`,"aria-label":`Aloha`};function x(e,a,o,s,f,p){let m=u(`a-translation`),h=u(`aloha-example`),g=d(`a-focus`);return c(),t(`div`,null,[l(h,{"code-html":e.codeHtmlBasic,"code-js":e.codeJsBasic,header:`_A_FOCUS_DIRECTIVE_EXAMPLE_BASIC_`},{default:i(()=>[l(m,{class:`a_btn a_btn_primary`,tag:`button`,type:`button`,text:`_A_FOCUS_DIRECTIVE_SHOW_`,onClick:a[0]||=t=>e.show=!e.show}),e.show?n((c(),t(`input`,y,null,512)),[[g]]):r(``,!0)]),_:1},8,[`code-html`,`code-js`]),l(h,{class:`a_mt_3`,"code-html":e.codeHtmlSelect,header:`_A_FOCUS_DIRECTIVE_EXAMPLE_SELECT_`},{default:i(()=>[l(m,{class:`a_btn a_btn_primary`,tag:`button`,type:`button`,text:`_A_FOCUS_DIRECTIVE_SHOW_`,onClick:a[1]||=t=>e.showSelect=!e.showSelect}),e.showSelect?n((c(),t(`input`,b,null,512)),[[g,void 0,void 0,{select:!0}]]):r(``,!0)]),_:1},8,[`code-html`])])}var S=g(v,[[`render`,x]]);function C(){let e=o(()=>m({placeholder:`_A_FOCUS_DIRECTIVE_NAME_`}));return{pageTitle:o(()=>`AFocus${e.value?` (${e.value})`:``}`)}}var w={name:`PageFocus`,components:{AlohaPage:e,ATranslation:h,PageFocusExample:S},setup(){let{pageTitle:e}=C();return{pageTitle:e}}};function T(e,t,n,r,a,o){let d=u(`a-translation`),f=u(`page-focus-example`),p=u(`aloha-page`);return c(),s(p,{"page-title":e.pageTitle},{body:i(()=>[l(d,{tag:`div`,html:`_A_FOCUS_DIRECTIVE_DESCRIPTION_`}),l(d,{class:`a_mt_3`,tag:`div`,html:`_A_FOCUS_DIRECTIVE_OPTIONS_`}),l(f)]),_:1},8,[`page-title`])}var E=g(w,[[`render`,T]]);export{E as default};