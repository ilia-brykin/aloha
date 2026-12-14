import{t as e}from"./chunk.AlohaPage.Ccbg45sq.js";import{$t as t,Cn as n,Qt as r,Sn as i,Tn as a,Xt as o,Yt as s,Zt as c,mn as l,nn as u,vn as d,yn as f}from"./chunk.vendor.BtQAk4eC.js";import{t as p}from"./chunk.AlohaExample.CvNnoriR.js";import{t as m}from"./chunk.AButton.Zqif4C8n.js";import{l as h,t as g}from"./chunk.ATranslation.BS_RhtrQ.js";import{t as _}from"./chunk.ATrapFocus.2kFRhTrT.js";import{t as v}from"./chunk._plugin-vue_export-helper.BDNMzG2s.js";function y(){return{codeHtmlBasic:`<div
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
};`}}var b={name:`PageTrapFocusExample`,components:{AButton:m,AlohaExample:p,ATranslation:g},directives:{ATrapFocus:_},setup(){let e=a(!1);return{...y(),isOpen:e}}},x={key:0,class:`a_p_3 a_mt_2`,style:{border:`1px solid var(--a_border_color)`,"border-radius":`.5rem`}},S={class:`a_mb_2`},C={class:`a_form_label`,for:`trap_focus_name`},w={class:`a_mb_2`},T={class:`a_form_label`,for:`trap_focus_email`};function E(e,a,s,c,p,m){let h=d(`a-translation`),g=d(`a-button`),_=d(`aloha-example`),v=f(`a-trap-focus`);return l(),t(`div`,null,[u(_,{"code-html":e.codeHtmlBasic,"code-js":e.codeJsBasic,header:`_A_TRAP_FOCUS_DIRECTIVE_EXAMPLE_BASIC_`},{default:i(()=>[u(h,{class:`a_mb_2`,tag:`p`,text:`_A_TRAP_FOCUS_DIRECTIVE_HINT_`}),u(g,{class:`a_btn a_btn_primary`,text:`_A_TRAP_FOCUS_DIRECTIVE_OPEN_`,onClick:a[0]||=t=>e.isOpen=!0}),e.isOpen?n((l(),t(`div`,x,[o(`div`,S,[o(`label`,C,[u(h,{tag:`span`,text:`_A_TRAP_FOCUS_DIRECTIVE_NAME_FIELD_`})]),a[2]||=o(`input`,{class:`a_form_control`,id:`trap_focus_name`,type:`text`},null,-1)]),o(`div`,w,[o(`label`,T,[u(h,{tag:`span`,text:`_A_TRAP_FOCUS_DIRECTIVE_EMAIL_FIELD_`})]),a[3]||=o(`input`,{class:`a_form_control`,id:`trap_focus_email`,type:`text`},null,-1)]),u(g,{class:`a_btn a_btn_secondary`,text:`_A_TRAP_FOCUS_DIRECTIVE_CLOSE_`,onClick:a[1]||=t=>e.isOpen=!1})])),[[v]]):r(``,!0)]),_:1},8,[`code-html`,`code-js`])])}var D=v(b,[[`render`,E]]);function O(){let e=s(()=>h({placeholder:`_A_TRAP_FOCUS_DIRECTIVE_NAME_`}));return{pageTitle:s(()=>`ATrapFocus${e.value?` (${e.value})`:``}`)}}var k={name:`PageTrapFocus`,components:{AlohaPage:e,ATranslation:g,PageTrapFocusExample:D},setup(){let{pageTitle:e}=O();return{pageTitle:e}}};function A(e,t,n,r,a,o){let s=d(`a-translation`),f=d(`page-trap-focus-example`),p=d(`aloha-page`);return l(),c(p,{"page-title":e.pageTitle},{body:i(()=>[u(s,{tag:`div`,html:`_A_TRAP_FOCUS_DIRECTIVE_DESCRIPTION_`}),u(s,{class:`a_mt_3`,tag:`div`,html:`_A_TRAP_FOCUS_DIRECTIVE_OPTIONS_`}),u(f)]),_:1},8,[`page-title`])}var j=v(k,[[`render`,A]]);export{j as default};