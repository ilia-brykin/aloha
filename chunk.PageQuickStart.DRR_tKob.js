import{t as e}from"./chunk.AlohaHighlightjs.Bjp0pUPL.js";import{t}from"./chunk.APageTabTitle.CeRzt9y8.js";import{t as n}from"./chunk.ATranslation.DM38VkDi.js";import{Bt as r,Kt as i,Ut as a,cn as o,in as s}from"./chunk.vendor.CLFnS-E0.js";import{t as c}from"./chunk._plugin-vue_export-helper.BDNMzG2s.js";function l(){return{installCode:`# Using npm
$ npm install aloha-vue

# Using yarn
$ yarn add aloha-vue

# Using pnpm
$ pnpm add aloha-vue`,stylesCode:`import { createApp } from "vue";
import App from "./App.vue";
import "aloha-vue/dist/aloha-vue.css";

const app = createApp(App);
app.mount("#app");`,useInHtmlCode:`<template>
  <div>
    <a-button @click="onClick">Click me</a-button>
  </div>
</template>

<script>
export default {
  methods: {
    onClick() {
      alert("The button is pressed!");
    },
  },
};
<\/script>`,useInMainCode:`import { createApp } from "vue";
import App from "./App.vue";
import { AButton } from "aloha-vue";
import "aloha-vue/dist/aloha-vue.css";

const app = createApp(App);

app.component("AButton", AButton);

app.mount("#app");`}}var u={name:`PageQuickStart`,components:{AlohaHighlightjs:e,APageTabTitle:t,ATranslation:n},setup(){let{installCode:e,stylesCode:t,useInHtmlCode:n,useInMainCode:r}=l();return{installCode:e,stylesCode:t,useInHtmlCode:n,useInMainCode:r}}};function d(e,t,n,c,l,u){let d=o(`a-page-tab-title`),f=o(`a-translation`),p=o(`aloha-highlightjs`);return s(),a(`div`,null,[i(d,{title:`_PAGE_QUICK_START_H1_`}),i(f,{class:`a_mb_3`,tag:`h1`,"safe-html":`_PAGE_QUICK_START_H1_`}),i(f,{class:`a_mb_3`,tag:`div`,"safe-html":`_PAGE_QUICK_START_INSTALL_`}),i(p,{code:e.installCode,language:`markdown`},null,8,[`code`]),t[0]||=r(`hr`,{class:`a_my_5`},null,-1),i(f,{tag:`div`,"safe-html":`_PAGE_QUICK_START_STYLES_`}),i(p,{code:e.stylesCode,language:`javascript`},null,8,[`code`]),t[1]||=r(`hr`,{class:`a_my_5`},null,-1),i(f,{tag:`div`,"safe-html":`_PAGE_QUICK_START_USE_`}),i(p,{code:e.useInMainCode,language:`javascript`},null,8,[`code`]),i(f,{class:`a_my_3`,tag:`p`,"safe-html":`_PAGE_QUICK_START_IN_TEMPLATE_`}),i(p,{code:e.useInHtmlCode,language:`html`},null,8,[`code`])])}var f=c(u,[[`render`,d]]);export{f as default};