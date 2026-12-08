import{t as e}from"./chunk.AlohaPage.CCrszKz3.js";import{Jt as t,Qt as n,Sn as r,Xt as i,Yt as a,Zt as o,_n as s,pn as c,tn as l,vn as u,wn as d,xn as f}from"./chunk.vendor.DfDYYihs.js";import{t as p}from"./chunk.AlohaExample.j9Vizbxj.js";import{t as m}from"./chunk.AButton.Bqcin1Q7.js";import{l as h,t as g}from"./chunk.ATranslation.C7PPB2JP.js";import{t as _}from"./chunk.ATrapFocus.2kFRhTrT.js";import{t as v}from"./chunk._plugin-vue_export-helper.BDNMzG2s.js";function y(){return{codeHtmlBasic:`<div
  v-if="isOpen"
  v-a-trap-focus
>
  <input type="text">
  <input type="text">
  <button @click="isOpen = false">Close</button>
</div>`,codeJsBasic:`import {
  ref,
} from "vue";
import {
  ATrapFocus,
} from "aloha-vue";

export default {
  directives: {
    ATrapFocus,
  },
  setup() {
    const isOpen = ref(false);

    return {
      isOpen,
    };
  },
};`}}var b={name:`PageTrapFocusExample`,components:{AButton:m,AlohaExample:p,ATranslation:g},directives:{ATrapFocus:_},setup(){let e=d(!1);return{...y(),isOpen:e}}},x={key:0,class:`a_p_3 a_mt_2`,style:{border:`1px solid var(--a_border_color)`,"border-radius":`.5rem`}},S={class:`a_mb_2`},C={class:`a_form_label`,for:`trap_focus_name`},w={class:`a_mb_2`},T={class:`a_form_label`,for:`trap_focus_email`};function E(e,t,i,d,p,m){let h=s(`a-translation`),g=s(`a-button`),_=s(`aloha-example`),v=u(`a-trap-focus`);return c(),n(`div`,null,[l(_,{"code-html":e.codeHtmlBasic,"code-js":e.codeJsBasic,header:`_A_TRAP_FOCUS_DIRECTIVE_EXAMPLE_BASIC_`},{default:f(()=>[l(h,{class:`a_mb_2`,tag:`p`,text:`_A_TRAP_FOCUS_DIRECTIVE_HINT_`}),l(g,{class:`a_btn a_btn_primary`,text:`_A_TRAP_FOCUS_DIRECTIVE_OPEN_`,onClick:t[0]||=t=>e.isOpen=!0}),e.isOpen?r((c(),n(`div`,x,[a(`div`,S,[a(`label`,C,[l(h,{tag:`span`,text:`_A_TRAP_FOCUS_DIRECTIVE_NAME_FIELD_`})]),t[2]||=a(`input`,{class:`a_form_control`,id:`trap_focus_name`,type:`text`},null,-1)]),a(`div`,w,[a(`label`,T,[l(h,{tag:`span`,text:`_A_TRAP_FOCUS_DIRECTIVE_EMAIL_FIELD_`})]),t[3]||=a(`input`,{class:`a_form_control`,id:`trap_focus_email`,type:`text`},null,-1)]),l(g,{class:`a_btn a_btn_secondary`,text:`_A_TRAP_FOCUS_DIRECTIVE_CLOSE_`,onClick:t[1]||=t=>e.isOpen=!1})])),[[v]]):o(``,!0)]),_:1},8,[`code-html`,`code-js`])])}var D=v(b,[[`render`,E]]);function O(){let e=t(()=>h({placeholder:`_A_TRAP_FOCUS_DIRECTIVE_NAME_`}));return{pageTitle:t(()=>`ATrapFocus${e.value?` (${e.value})`:``}`)}}var k={name:`PageTrapFocus`,components:{AlohaPage:e,ATranslation:g,PageTrapFocusExample:D},setup(){let{pageTitle:e}=O();return{pageTitle:e}}};function A(e,t,n,r,a,o){let u=s(`a-translation`),d=s(`page-trap-focus-example`),p=s(`aloha-page`);return c(),i(p,{"page-title":e.pageTitle},{body:f(()=>[l(u,{tag:`div`,html:`_A_TRAP_FOCUS_DIRECTIVE_DESCRIPTION_`}),l(u,{class:`a_mt_3`,tag:`div`,html:`_A_TRAP_FOCUS_DIRECTIVE_OPTIONS_`}),l(d)]),_:1},8,[`page-title`])}var j=v(k,[[`render`,A]]);export{j as default};