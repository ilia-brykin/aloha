import{t as e}from"./chunk.AlohaPage.Ce-4LVHX.js";import{Jt as t,Qt as n,Sn as r,Xt as i,Zt as a,_n as o,pn as s,tn as c,vn as l,wn as u,xn as d}from"./chunk.vendor.DfDYYihs.js";import{t as f}from"./chunk.AlohaExample.j9Vizbxj.js";import{t as p}from"./chunk.AFocus.D0uOG23e.js";import{l as m,t as h}from"./chunk.ATranslation.C7PPB2JP.js";import{t as g}from"./chunk._plugin-vue_export-helper.BDNMzG2s.js";function _(){return{codeHtmlBasic:`<button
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
</div>`}}var v={name:`PageFocusExample`,components:{AlohaExample:f,ATranslation:h},directives:{AFocus:p},setup(){let e=u(!1),t=u(!1);return{..._(),show:e,showSelect:t}}},y={key:0,class:`a_form_control a_mt_3`,value:`Aloha`,"aria-label":`Aloha`},b={key:0,class:`a_form_control a_mt_3`,value:`Aloha`,"aria-label":`Aloha`};function x(e,t,i,u,f,p){let m=o(`a-translation`),h=o(`aloha-example`),g=l(`a-focus`);return s(),n(`div`,null,[c(h,{"code-html":e.codeHtmlBasic,"code-js":e.codeJsBasic,header:`_A_FOCUS_DIRECTIVE_EXAMPLE_BASIC_`},{default:d(()=>[c(m,{class:`a_btn a_btn_primary`,tag:`button`,type:`button`,text:`_A_FOCUS_DIRECTIVE_SHOW_`,onClick:t[0]||=t=>e.show=!e.show}),e.show?r((s(),n(`input`,y,null,512)),[[g]]):a(``,!0)]),_:1},8,[`code-html`,`code-js`]),c(h,{class:`a_mt_3`,"code-html":e.codeHtmlSelect,header:`_A_FOCUS_DIRECTIVE_EXAMPLE_SELECT_`},{default:d(()=>[c(m,{class:`a_btn a_btn_primary`,tag:`button`,type:`button`,text:`_A_FOCUS_DIRECTIVE_SHOW_`,onClick:t[1]||=t=>e.showSelect=!e.showSelect}),e.showSelect?r((s(),n(`input`,b,null,512)),[[g,void 0,void 0,{select:!0}]]):a(``,!0)]),_:1},8,[`code-html`])])}var S=g(v,[[`render`,x]]);function C(){let e=t(()=>m({placeholder:`_A_FOCUS_DIRECTIVE_NAME_`}));return{pageTitle:t(()=>`AFocus${e.value?` (${e.value})`:``}`)}}var w={name:`PageFocus`,components:{AlohaPage:e,ATranslation:h,PageFocusExample:S},setup(){let{pageTitle:e}=C();return{pageTitle:e}}};function T(e,t,n,r,a,l){let u=o(`a-translation`),f=o(`page-focus-example`),p=o(`aloha-page`);return s(),i(p,{"page-title":e.pageTitle},{body:d(()=>[c(u,{tag:`div`,html:`_A_FOCUS_DIRECTIVE_DESCRIPTION_`}),c(u,{class:`a_mt_3`,tag:`div`,html:`_A_FOCUS_DIRECTIVE_OPTIONS_`}),c(f)]),_:1},8,[`page-title`])}var E=g(w,[[`render`,T]]);export{E as default};