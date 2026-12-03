import{t as e}from"./chunk.AlohaHighlightjs.Bjp0pUPL.js";import{t}from"./chunk.APageTabTitle.CeRzt9y8.js";import{t as n}from"./chunk.ATranslation.DM38VkDi.js";import{Bt as r,Kt as i,Ut as a,cn as o,in as s}from"./chunk.vendor.CLFnS-E0.js";import{t as c}from"./chunk._plugin-vue_export-helper.BDNMzG2s.js";function l(){return{connectionCode:`import { createApp } from "vue";
import App from "./App.vue";
import {
  APageTabTitlePlugin,
} from "aloha-vue";

const app = createApp(App);

app.use(APageTabTitlePlugin, "Documentation aloha-vue");

app.mount("#app");`,useCode:`<template>
  <div>
    <a-page-tab-title title="Home Page"></a-page-tab-title>
    <h1>Welcome!</h1>
    <p>This is a demo page.</p>
  </div>
</template>

<script>
import { 
  APageTabTitle,
} from "aloha-vue";

export default {
  name: "HomePage",
  components: {
    APageTabTitle,
  },
};
<\/script>`}}var u={name:`PagePageTabTitlePlugin`,components:{AlohaHighlightjs:e,APageTabTitle:t,ATranslation:n},setup(){let{connectionCode:e,useCode:t}=l();return{connectionCode:e,useCode:t}}};function d(e,t,n,c,l,u){let d=o(`a-page-tab-title`),f=o(`a-translation`),p=o(`aloha-highlightjs`);return s(),a(`div`,null,[i(d,{title:`_PAGE_PLUGIN_PAGE_TAB_TITLE_PAGE_TITLE_`}),i(f,{class:`a_mb_3`,tag:`h1`,"safe-html":`_PAGE_PLUGIN_PAGE_TAB_TITLE_H1_`}),i(f,{class:`a_mb_3`,tag:`div`,"safe-html":`_PAGE_PLUGIN_PAGE_TAB_TITLE_INTRODUCTION_`}),t[0]||=r(`hr`,{class:`a_my_5`},null,-1),i(f,{tag:`div`,"safe-html":`_PAGE_PLUGIN_PAGE_TAB_TITLE_CONNECTION_`}),i(p,{code:e.connectionCode,language:`javascript`},null,8,[`code`]),i(f,{class:`a_mt_3`,tag:`div`,"safe-html":`_PAGE_PLUGIN_PAGE_TAB_TITLE_NOTES_`}),t[1]||=r(`hr`,{class:`a_my_5`},null,-1),i(f,{tag:`div`,"safe-html":`_PAGE_PLUGIN_PAGE_TAB_TITLE_EXAMPLES_`}),i(p,{code:e.useCode,language:`html`},null,8,[`code`]),i(f,{class:`a_mt_3`,tag:`div`,"safe-html":`_PAGE_PLUGIN_PAGE_TAB_TITLE_EXAMPLES_NOTES_`})])}var f=c(u,[[`render`,d]]);export{f as default};