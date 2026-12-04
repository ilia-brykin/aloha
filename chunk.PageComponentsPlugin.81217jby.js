import{t as e}from"./chunk.AlohaHighlightjs.DxceOL2f.js";import{t}from"./chunk.APageTabTitle.CPLXl7jT.js";import{t as n}from"./chunk.ATranslation.e1zgJbov.js";import{Kt as r,Ut as i,Yt as a,dn as o,sn as s}from"./chunk.vendor.DFTxWoSm.js";import{t as c}from"./chunk._plugin-vue_export-helper.BDNMzG2s.js";function l(){return{connectionCode:`import { createApp } from "vue";
import App from "./App.vue";
import router from "./router";
import {
  AComponentsPlugin,
} from "aloha-vue";
import CheckLg from "aloha-svg/dist/js/bootstrap/CheckLg";

const app = createApp(App);

app.use(AComponentsPlugin, {
  // AModalForm and AModalWizard take these props too
  AModal: {
    props: {
      closeButtonClass: "a_btn a_btn_link",
      useEscape: false,
    },
  },
  AModalWizard: {
    props: {
      useEscape: true,
    },
  },
  AAlert: {
    props: {
      closable: true,
    },
    icons: {
      info: CheckLg,
    },
  },
  ASelect: {
    props: {
      keyId: "id",
      keyLabel: "name",
    },
  },
  ASelectStyle: {
    cssClasses: [
      { label: "My style", value: "my_style", group: "my", groupName: "My styles" },
    ],
  },
  ATable: {
    props: {
      isStriped: true,
    },
    config: {
      isHtmlTitleSort: true,
    },
  },
  ARouterLinkConfig: {
    routes: router.getRoutes(),
    excludedPathRoutes: ["/:catchAll(.*)"],
  },
});

app.mount("#app");`,ownComponentCode:`import {
  getComponentOption,
  getPropDefault,
} from "aloha-vue";

export default {
  name: "MyDialog",
  props: {
    size: {
      type: String,
      required: false,
      default: () => getPropDefault({ componentName: "MyDialog", propName: "size", defaultValue: "medium" }),
    },
  },
  computed: {
    icons() {
      return getComponentOption("MyDialog", "icons", {});
    },
  },
};

// app.use(AComponentsPlugin, {
//   MyDialog: {
//     extends: "AModal", // the props of AModal are the defaults of MyDialog
//     props: { size: "large" },
//     icons: { close: "<svg>…</svg>" },
//   },
// });`}}var u={name:`PageComponentsPlugin`,components:{AlohaHighlightjs:e,APageTabTitle:t,ATranslation:n},setup(){let{connectionCode:e,ownComponentCode:t}=l();return{connectionCode:e,ownComponentCode:t}}};function d(e,t,n,c,l,u){let d=o(`a-page-tab-title`),f=o(`a-translation`),p=o(`aloha-highlightjs`);return s(),r(`div`,null,[a(d,{title:`_PAGE_PLUGIN_COMPONENTS_PAGE_TITLE_`}),a(f,{class:`a_mb_3`,tag:`h1`,"safe-html":`_PAGE_PLUGIN_COMPONENTS_H1_`}),a(f,{class:`a_mb_3`,tag:`div`,"safe-html":`_PAGE_PLUGIN_COMPONENTS_INTRODUCTION_`}),t[0]||=i(`hr`,{class:`a_my_5`},null,-1),a(f,{tag:`div`,"safe-html":`_PAGE_PLUGIN_COMPONENTS_CONNECTION_`}),a(p,{code:e.connectionCode,language:`javascript`},null,8,[`code`]),a(f,{class:`a_mt_3`,tag:`div`,"safe-html":`_PAGE_PLUGIN_COMPONENTS_NOTES_`}),t[1]||=i(`hr`,{class:`a_my_5`},null,-1),a(f,{tag:`div`,"safe-html":`_PAGE_PLUGIN_COMPONENTS_OPTIONS_`}),t[2]||=i(`hr`,{class:`a_my_5`},null,-1),a(f,{tag:`div`,"safe-html":`_PAGE_PLUGIN_COMPONENTS_INHERITANCE_`}),t[3]||=i(`hr`,{class:`a_my_5`},null,-1),a(f,{tag:`div`,"safe-html":`_PAGE_PLUGIN_COMPONENTS_OWN_COMPONENTS_`}),a(p,{code:e.ownComponentCode,language:`javascript`},null,8,[`code`])])}var f=c(u,[[`render`,d]]);export{f as default};