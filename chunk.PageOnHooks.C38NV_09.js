import{t as e}from"./chunk.AlohaPage.Bk-pZU4z.js";import{t}from"./chunk.AlohaExample.BajwyNq-.js";import{c as n}from"./chunk.AButton.xn6F_bTG.js";import{Gt as r,Jt as i,Ut as a,Vt as o,dn as s,hn as c,mn as l,on as u,qt as d,un as f}from"./chunk.vendor.DbolJ89Z.js";import{t as p}from"./chunk._plugin-vue_export-helper.BDNMzG2s.js";import{l as m,t as h}from"./chunk.ATranslation.CNjMTgJ7.js";function g(){return{codeHtml:`<div
  v-a-on-hooks="{ created: onCreated, beforeMount: onBeforeMount, mounted: onMounted, beforeUnmount: onBeforeUnmount, unmounted: onUnmounted }"
>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</div>`}}function _(){return{codeJs:`import {
  AOnHooks,
} from "aloha-vue";
    
export default {
  name: "PageOnHooksExample",
  directives: {
    AOnHooks,
  },
  setup() {
    const onCreated = (el, binding) => {
      console.log("created", el, binding);
    };
    
    const onBeforeMount = (el, binding) => {
      console.log("beforeMount", el, binding);
    };
    
    const onMounted = (el, binding) => {
      console.log("mounted", el, binding);
    };
    
    const onBeforeUnmount = (el, binding) => {
      console.log("beforeUnmount", el, binding);
    }; 
    
    const onUnmounted = (el, binding) => {
      console.log("unmounted", el, binding);
    };

    return {
      onBeforeMount,
      onBeforeUnmount,
      onCreated,
      onMounted,
      onUnmounted,
    };
  },
};`}}var v={name:`PageOnHooksExample`,components:{AlohaExample:t},directives:{AOnHooks:n},setup(){let{codeHtml:e}=g(),{codeJs:t}=_();return{codeHtml:e,codeJs:t,onBeforeMount:(e,t)=>{console.log(`beforeMount`,e,t)},onBeforeUnmount:(e,t)=>{console.log(`beforeUnmount`,e,t)},onCreated:(e,t)=>{console.log(`created`,e,t)},onMounted:(e,t)=>{console.log(`mounted`,e,t)},onUnmounted:(e,t)=>{console.log(`unmounted`,e,t)}}}};function y(e,t,n,i,o,p){let m=f(`aloha-example`),h=s(`a-on-hooks`);return u(),a(m,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_BASIC_USAGE_`},{default:l(()=>[c((u(),r(`div`,null,[...t[0]||=[d(`Lorem ipsum dolor sit amet, consectetur adipiscing elit.`,-1)]])),[[h,{created:e.onCreated,beforeMount:e.onBeforeMount,mounted:e.onMounted,beforeUnmount:e.onBeforeUnmount,unmounted:e.onUnmounted}]])]),_:1},8,[`code-html`,`code-js`])}var b=p(v,[[`render`,y]]);function x(){let e=o(()=>m({placeholder:`_A_ON_HOOKS_DIRECTIVE_NAME_`}));return{pageTitle:o(()=>`AOnHooks${e.value?` (${e.value})`:``}`)}}var S={name:`PageOnHooks`,components:{AlohaPage:e,ATranslation:h,PageOnHooksExample:b},setup(){let{pageTitle:e}=x();return{pageTitle:e}}};function C(e,t,n,r,o,s){let c=f(`a-translation`),d=f(`page-on-hooks-example`),p=f(`aloha-page`);return u(),a(p,{"page-title":e.pageTitle},{body:l(()=>[i(c,{tag:`p`,html:`_A_ON_HOOKS_DIRECTIVE_DESCRIPTION_`}),i(c,{class:`a_mt_3`,html:`_A_ON_HOOKS_DIRECTIVE_DESCRIPTION_LIST_`}),i(d)]),_:1},8,[`page-title`])}var w=p(S,[[`render`,C]]);export{w as default};