import{t as e}from"./chunk.AlohaPage.DrHhcq4Y.js";import{Gt as t,Ht as n,Kt as r,Wt as i,Yt as a,dn as o,fn as s,gn as c,hn as l,sn as u,vn as d}from"./chunk.vendor.DFTxWoSm.js";import{t as f}from"./chunk.AlohaExample.CGh71gou.js";import{t as p}from"./chunk.AFocus.BcZUGHon.js";import{l as m,t as h}from"./chunk.ATranslation.e1zgJbov.js";import{t as g}from"./chunk._plugin-vue_export-helper.BDNMzG2s.js";function _(){return{codeHtmlBasic:`<button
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
</div>`}}var v={name:`PageFocusExample`,components:{AlohaExample:f,ATranslation:h},directives:{AFocus:p},setup(){let e=d(!1),t=d(!1);return{..._(),show:e,showSelect:t}}},y={key:0,class:`a_form_control a_mt_3`,value:`Aloha`,"aria-label":`Aloha`},b={key:0,class:`a_form_control a_mt_3`,value:`Aloha`,"aria-label":`Aloha`};function x(e,n,i,d,f,p){let m=o(`a-translation`),h=o(`aloha-example`),g=s(`a-focus`);return u(),r(`div`,null,[a(h,{"code-html":e.codeHtmlBasic,"code-js":e.codeJsBasic,header:`_A_FOCUS_DIRECTIVE_EXAMPLE_BASIC_`},{default:l(()=>[a(m,{class:`a_btn a_btn_primary`,tag:`button`,type:`button`,text:`_A_FOCUS_DIRECTIVE_SHOW_`,onClick:n[0]||=t=>e.show=!e.show}),e.show?c((u(),r(`input`,y,null,512)),[[g]]):t(``,!0)]),_:1},8,[`code-html`,`code-js`]),a(h,{class:`a_mt_3`,"code-html":e.codeHtmlSelect,header:`_A_FOCUS_DIRECTIVE_EXAMPLE_SELECT_`},{default:l(()=>[a(m,{class:`a_btn a_btn_primary`,tag:`button`,type:`button`,text:`_A_FOCUS_DIRECTIVE_SHOW_`,onClick:n[1]||=t=>e.showSelect=!e.showSelect}),e.showSelect?c((u(),r(`input`,b,null,512)),[[g,void 0,void 0,{select:!0}]]):t(``,!0)]),_:1},8,[`code-html`])])}var S=g(v,[[`render`,x]]);function C(){let e=n(()=>m({placeholder:`_A_FOCUS_DIRECTIVE_NAME_`}));return{pageTitle:n(()=>`AFocus${e.value?` (${e.value})`:``}`)}}var w={name:`PageFocus`,components:{AlohaPage:e,ATranslation:h,PageFocusExample:S},setup(){let{pageTitle:e}=C();return{pageTitle:e}}};function T(e,t,n,r,s,c){let d=o(`a-translation`),f=o(`page-focus-example`),p=o(`aloha-page`);return u(),i(p,{"page-title":e.pageTitle},{body:l(()=>[a(d,{tag:`div`,html:`_A_FOCUS_DIRECTIVE_DESCRIPTION_`}),a(d,{class:`a_mt_3`,tag:`div`,html:`_A_FOCUS_DIRECTIVE_OPTIONS_`}),a(f)]),_:1},8,[`page-title`])}var E=g(w,[[`render`,T]]);export{E as default};