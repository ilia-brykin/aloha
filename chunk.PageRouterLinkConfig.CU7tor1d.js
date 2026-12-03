import{t as e}from"./chunk.ATranslation.CNjMTgJ7.js";import{t}from"./chunk.AlohaPage.Rf9ITix2.js";import{t as n}from"./chunk.AlohaTableProps.Bq5Pq2aK.js";import{t as r}from"./chunk.AlohaTableTranslate.Cw0Reuvj.js";import{t as i}from"./chunk.AlohaTranslationVisibilityExample.DNzvoG_1.js";import{Ht as a,Jt as o,Ut as s,_n as c,mn as l,on as u,un as d,wn as f}from"./chunk.vendor.DbolJ89Z.js";import{m as p}from"./chunk.AFieldset.IwBe9uWk.js";import{t as m}from"./chunk.AlohaExample.BajwyNq-.js";import{t as h}from"./chunk._plugin-vue_export-helper.BDNMzG2s.js";import{i as g,n as _,r as v,t as y}from"./chunk.TranslateAPI.DFSR6vYn.js";function b(){return{codeHtml:`<a-router-link-config
  v-model="model"
  :required="true"
  label="Aloha"
></a-router-link-config>
<div>model: {{ model }}</div>`}}function x(){return{codeJs:`import {
  ref,
} from "vue";

import {
  ARouterLinkConfig,
} from "aloha-vue";
    
export default {
  name: "PageRouterLinkConfigReadonly",
  components: {
    ARouterLinkConfig,
  },
  setup() {
    const model = ref({
      route: "NotFoundTest",
      query: {
        key: "Aloha",
      },
    });
    
    return {
      model,
    };
  },
};`}}var S={name:`PageRouterLinkConfigBasic`,components:{AlohaExample:m,ARouterLinkConfig:p},setup(){let e=c({route:`NotFoundTest`,query:{key:`Aloha`}}),{codeHtml:t}=b(),{codeJs:n}=x();return{codeHtml:t,codeJs:n,model:e}}};function C(e,t,n,r,i,c){let p=d(`a-router-link-config`),m=d(`aloha-example`);return u(),s(m,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_BASIC_USAGE_`,props:[`model-value`,`label`]},{default:l(()=>[o(p,{modelValue:e.model,"onUpdate:modelValue":t[0]||=t=>e.model=t,required:!0,label:`Aloha`},null,8,[`modelValue`]),a(`div`,null,`model: `+f(e.model),1)]),_:1},8,[`code-html`,`code-js`])}var w=h(S,[[`render`,C]]);function T(){return{codeHtml:`<a-router-link-config
  v-model="model"
  label="Router"
  label-description="Aloha"
></a-router-link-config>
<div>model: {{ model }}</div>`}}function E(){return{codeJs:`import {
  ref,
} from "vue";

import {
  ARouterLinkConfig,
} from "aloha-vue";
    
export default {
  name: "PageRouterLinkConfigLabelDescription",
  components: {
    ARouterLinkConfig,
  },
  setup() {
    const model = ref({
      route: "NotFoundTest",
      query: {
        key: "Aloha",
      },
    });
    
    return {
      model,
    };
  },
};`}}var D={name:`PageRouterLinkConfigLabelDescription`,components:{AlohaExample:m,ARouterLinkConfig:p},setup(){let e=c({route:`NotFoundTest`,query:{key:`Aloha`}}),{codeHtml:t}=T(),{codeJs:n}=E();return{codeHtml:t,codeJs:n,model:e}}};function O(e,t,n,r,i,c){let p=d(`a-router-link-config`),m=d(`aloha-example`);return u(),s(m,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_UI_GROUP_LABEL_DESCRIPTION_HEADER_`,description:`_A_UI_GROUP_LABEL_DESCRIPTION_DESCRIPTION_`,props:[`label-description`]},{default:l(()=>[o(p,{modelValue:e.model,"onUpdate:modelValue":t[0]||=t=>e.model=t,label:`Router`,"label-description":`Aloha`},null,8,[`modelValue`]),a(`div`,null,`model: `+f(e.model),1)]),_:1},8,[`code-html`,`code-js`])}var k=h(D,[[`render`,O]]);function A(){return{codeHtml:`<a-router-link-config
  :model-value="model1"
  :readonly="true"
  label="Router 1"
  readonly-default-param="-"
></a-router-link-config>
<a-router-link-config
  :model-value="model2"
  :readonly="true"
  class="a_mt_3"
  label="Router 2"
  readonly-default-query="-"
  readonly-default-target="-"
></a-router-link-config>
<a-router-link-config
  :model-value="model3"
  :readonly="true"
  class="a_mt_3"
  label="Router 3"
></a-router-link-config>
<a-router-link-config
  :model-value="model3"
  :readonly="true"
  class="a_mt_3"
  label="Router 4"
  readonly-default="-"
></a-router-link-config>
<a-router-link-config
  :model-value="model3"
  :readonly="true"
  class="a_mt_3"
  help-text="Aloha"
  label="Router 5"
  readonly-default-route="-"
></a-router-link-config>`}}function j(){return{codeJs:`import {
  ref,
} from "vue";

import {
  ARouterLinkConfig,
} from "aloha-vue";
    
export default {
  name: "PageRouterLinkConfigReadonly",
  components: {
    ARouterLinkConfig,
  },
  setup() {
    const model1 = ref({
      route: "NotFoundTest",
      param: {
        id: 123,
      },
      query: {
        key: "Aloha",
      },
      target: "_self",
    });
    const model2 = ref({
      route: "PageQuickStart",
    });
    const model3 = ref(undefined);
    
    return {
      model1,
      model2,
      model3,
    };
  },
};`}}var M={name:`PageRouterLinkConfigReadonly`,components:{AlohaExample:m,ARouterLinkConfig:p},setup(){let e=c({route:`NotFoundTest`,param:{id:123},query:{key:`Aloha`},target:`_self`}),t=c({route:`PageQuickStart`}),n=c(void 0),{codeHtml:r}=A(),{codeJs:i}=j();return{codeHtml:r,codeJs:i,model1:e,model2:t,model3:n}}};function N(e,t,n,r,i,a){let c=d(`a-router-link-config`),f=d(`aloha-example`);return u(),s(f,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_UI_GROUP_READONLY_HEADER_`,description:`_A_UI_GROUP_READONLY_DESCRIPTION_`,props:[`readonly`,`readonly-default`,`readonly-default-route`,`readonly-default-param`,`readonly-default-query`,`readonly-default-target`]},{default:l(()=>[o(c,{"model-value":e.model1,readonly:!0,label:`Router 1`,"readonly-default-param":`-`},null,8,[`model-value`]),o(c,{class:`a_mt_3`,"model-value":e.model2,readonly:!0,label:`Router 2`,"readonly-default-query":`-`,"readonly-default-target":`-`},null,8,[`model-value`]),o(c,{class:`a_mt_3`,"model-value":e.model3,readonly:!0,label:`Router 3`},null,8,[`model-value`]),o(c,{class:`a_mt_3`,"model-value":e.model3,readonly:!0,label:`Router 4`,"readonly-default":`-`},null,8,[`model-value`]),o(c,{class:`a_mt_3`,"model-value":e.model3,readonly:!0,"help-text":`Aloha`,label:`Router 5`,"readonly-default-route":`-`},null,8,[`model-value`])]),_:1},8,[`code-html`,`code-js`])}var P=h(M,[[`render`,N]]);function F(){return{codeHtml:`<a-router-link-config
  v-model="model1"
  :required="true"
  label="Select"
  type="selectRoute"
></a-router-link-config>
<div>model1: {{ model1 }}</div>
<a-router-link-config
  v-model="model2"
  :required="true"
  class="a_mt_3"
  label="Select"
  type="multiselectRoute"
></a-router-link-config>
<div>model2: {{ model2 }}</div>`}}function I(){return{codeJs:`import {
  ref,
} from "vue";

import {
  ARouterLinkConfig,
} from "aloha-vue";
    
export default {
  name: "PageRouterLinkConfigType",
  components: {
    ARouterLinkConfig,
  },
  setup() {
    const model1 = ref(undefined);
    const model2 = ref(undefined);
    
    return {
      model1,
      model2,
    };
  },
};`}}var L={name:`PageRouterLinkConfigType`,components:{AlohaExample:m,ARouterLinkConfig:p},setup(){let e=c(void 0),t=c(void 0),{codeHtml:n}=F(),{codeJs:r}=I();return{codeHtml:n,codeJs:r,model1:e,model2:t}}};function R(e,t,n,r,i,c){let p=d(`a-router-link-config`),m=d(`aloha-example`);return u(),s(m,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_ROUTER_LINK_CONFIG_GROUP_READONLY_HEADER_`,description:`_A_ROUTER_LINK_CONFIG_GROUP_READONLY_DESCRIPTION_`,props:[`type`]},{default:l(()=>[o(p,{modelValue:e.model1,"onUpdate:modelValue":t[0]||=t=>e.model1=t,required:!0,label:`Select`,type:`selectRoute`},null,8,[`modelValue`]),a(`div`,null,`model1: `+f(e.model1),1),o(p,{class:`a_mt_3`,modelValue:e.model2,"onUpdate:modelValue":t[1]||=t=>e.model2=t,required:!0,label:`Select`,type:`multiselectRoute`},null,8,[`modelValue`]),a(`div`,null,`model2: `+f(e.model2),1)]),_:1},8,[`code-html`,`code-js`])}var z={name:`PageRouterLinkConfig`,components:{AlohaTranslationVisibilityExample:i,AlohaPage:t,AlohaTableProps:n,AlohaTableTranslate:r,ATranslation:e,PageRouterLinkConfigBasic:w,PageRouterLinkConfigLabelDescription:k,PageRouterLinkConfigReadonly:P,PageRouterLinkConfigType:h(L,[[`render`,R]])},setup(){let{pageTitle:e}=v(),{dataProps:t}=_(),{dataTranslate:n}=y(),{dataEvents:r}=g();return{dataEvents:r,dataProps:t,dataTranslate:n,pageTitle:e}}};function B(e,t,n,r,i,a){let c=d(`a-translation`),f=d(`aloha-translation-visibility-example`),p=d(`page-router-link-config-basic`),m=d(`page-router-link-config-label-description`),h=d(`page-router-link-config-type`),g=d(`page-router-link-config-readonly`),_=d(`aloha-table-translate`),v=d(`aloha-page`);return u(),s(v,{"page-title":e.pageTitle},{body:l(()=>[o(c,{tag:`p`,html:`_A_ROUTER_LINK_CONFIG_COMPONENT_DESCRIPTION_`}),o(f,{"component-name":`ARouterLinkConfig`,"is-field":!0}),o(p),o(m),o(h),o(g),o(_,{data:e.dataTranslate},null,8,[`data`])]),_:1},8,[`page-title`])}var V=h(z,[[`render`,B]]);export{V as default};