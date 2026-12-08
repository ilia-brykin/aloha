import{t as e}from"./chunk.AlohaExample.j9Vizbxj.js";import{En as t,Jt as n,Xt as r,_n as i,pn as a}from"./chunk.vendor.DfDYYihs.js";import{t as o}from"./chunk._plugin-vue_export-helper.BDNMzG2s.js";function s(e){let r=t(e,`functionName`);return{codeJs:n(()=>`import { AFiltersAPI } from "aloha-vue";

export default {
  setup() {  
    const {
      ${r.value},
    } = AFiltersAPI();
  },
};`)}}var c={name:`PageFilterImportCompositionApi`,components:{AlohaExample:e},props:{functionName:{type:String,required:!0}},setup(e){let{codeJs:t}=s(e);return{codeJs:t}}};function l(e,t,n,o,s,c){let l=i(`aloha-example`);return a(),r(l,{"code-js":e.codeJs,header:`_PAGE_FUNCTIONS_IMPORT_COMPOSITION_API_HEADER_`,"is-code-visible-default":!0},null,8,[`code-js`])}var u=o(c,[[`render`,l]]);export{u as t};