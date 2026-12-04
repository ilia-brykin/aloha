import{t as e}from"./chunk.ATranslation.e1zgJbov.js";import{t}from"./chunk.AlohaPage.CCk15lqE.js";import{t as n}from"./chunk.AlohaTableProps.DtG1mRla.js";import{t as r}from"./chunk.AlohaTableTranslate.BsyjDd79.js";import{t as i}from"./chunk.AlohaTranslationVisibilityExample.FdCZwkoL.js";import{Tn as a,Ut as o,Wt as s,Yt as c,dn as l,hn as u,sn as d,vn as f}from"./chunk.vendor.DFTxWoSm.js";import{m as p}from"./chunk.AFieldset.CO5C4oqX.js";import{t as m}from"./chunk.AlohaExample.CGh71gou.js";import{t as h}from"./chunk._plugin-vue_export-helper.BDNMzG2s.js";import{i as g,n as _,r as v,t as y}from"./chunk.TranslateAPI.DzvubDxJ.js";function b(){return{codeHtml:`<a-router-link-config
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
};`}}var S={name:`PageRouterLinkConfigBasic`,components:{AlohaExample:m,ARouterLinkConfig:p},setup(){let e=f({route:`NotFoundTest`,query:{key:`Aloha`}}),{codeHtml:t}=b(),{codeJs:n}=x();return{codeHtml:t,codeJs:n,model:e}}};function C(e,t,n,r,i,f){let p=l(`a-router-link-config`),m=l(`aloha-example`);return d(),s(m,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_BASIC_USAGE_`,props:[`model-value`,`label`]},{default:u(()=>[c(p,{modelValue:e.model,"onUpdate:modelValue":t[0]||=t=>e.model=t,required:!0,label:`Aloha`},null,8,[`modelValue`]),o(`div`,null,`model: `+a(e.model),1)]),_:1},8,[`code-html`,`code-js`])}var w=h(S,[[`render`,C]]);function T(){return{codeHtml:`<a-router-link-config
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
};`}}var D={name:`PageRouterLinkConfigLabelDescription`,components:{AlohaExample:m,ARouterLinkConfig:p},setup(){let e=f({route:`NotFoundTest`,query:{key:`Aloha`}}),{codeHtml:t}=T(),{codeJs:n}=E();return{codeHtml:t,codeJs:n,model:e}}};function O(e,t,n,r,i,f){let p=l(`a-router-link-config`),m=l(`aloha-example`);return d(),s(m,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_UI_GROUP_LABEL_DESCRIPTION_HEADER_`,description:`_A_UI_GROUP_LABEL_DESCRIPTION_DESCRIPTION_`,props:[`label-description`]},{default:u(()=>[c(p,{modelValue:e.model,"onUpdate:modelValue":t[0]||=t=>e.model=t,label:`Router`,"label-description":`Aloha`},null,8,[`modelValue`]),o(`div`,null,`model: `+a(e.model),1)]),_:1},8,[`code-html`,`code-js`])}var k=h(D,[[`render`,O]]);function A(){return{codeHtml:`<a-router-link-config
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
};`}}var M={name:`PageRouterLinkConfigReadonly`,components:{AlohaExample:m,ARouterLinkConfig:p},setup(){let e=f({route:`NotFoundTest`,param:{id:123},query:{key:`Aloha`},target:`_self`}),t=f({route:`PageQuickStart`}),n=f(void 0),{codeHtml:r}=A(),{codeJs:i}=j();return{codeHtml:r,codeJs:i,model1:e,model2:t,model3:n}}};function N(e,t,n,r,i,a){let o=l(`a-router-link-config`),f=l(`aloha-example`);return d(),s(f,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_UI_GROUP_READONLY_HEADER_`,description:`_A_UI_GROUP_READONLY_DESCRIPTION_`,props:[`readonly`,`readonly-default`,`readonly-default-route`,`readonly-default-param`,`readonly-default-query`,`readonly-default-target`]},{default:u(()=>[c(o,{"model-value":e.model1,readonly:!0,label:`Router 1`,"readonly-default-param":`-`},null,8,[`model-value`]),c(o,{class:`a_mt_3`,"model-value":e.model2,readonly:!0,label:`Router 2`,"readonly-default-query":`-`,"readonly-default-target":`-`},null,8,[`model-value`]),c(o,{class:`a_mt_3`,"model-value":e.model3,readonly:!0,label:`Router 3`},null,8,[`model-value`]),c(o,{class:`a_mt_3`,"model-value":e.model3,readonly:!0,label:`Router 4`,"readonly-default":`-`},null,8,[`model-value`]),c(o,{class:`a_mt_3`,"model-value":e.model3,readonly:!0,"help-text":`Aloha`,label:`Router 5`,"readonly-default-route":`-`},null,8,[`model-value`])]),_:1},8,[`code-html`,`code-js`])}var P=h(M,[[`render`,N]]);function F(){return{codeHtml:`<a-router-link-config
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
};`}}var L={name:`PageRouterLinkConfigType`,components:{AlohaExample:m,ARouterLinkConfig:p},setup(){let e=f(void 0),t=f(void 0),{codeHtml:n}=F(),{codeJs:r}=I();return{codeHtml:n,codeJs:r,model1:e,model2:t}}};function R(e,t,n,r,i,f){let p=l(`a-router-link-config`),m=l(`aloha-example`);return d(),s(m,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_ROUTER_LINK_CONFIG_GROUP_READONLY_HEADER_`,description:`_A_ROUTER_LINK_CONFIG_GROUP_READONLY_DESCRIPTION_`,props:[`type`]},{default:u(()=>[c(p,{modelValue:e.model1,"onUpdate:modelValue":t[0]||=t=>e.model1=t,required:!0,label:`Select`,type:`selectRoute`},null,8,[`modelValue`]),o(`div`,null,`model1: `+a(e.model1),1),c(p,{class:`a_mt_3`,modelValue:e.model2,"onUpdate:modelValue":t[1]||=t=>e.model2=t,required:!0,label:`Select`,type:`multiselectRoute`},null,8,[`modelValue`]),o(`div`,null,`model2: `+a(e.model2),1)]),_:1},8,[`code-html`,`code-js`])}var z={name:`PageRouterLinkConfig`,components:{AlohaTranslationVisibilityExample:i,AlohaPage:t,AlohaTableProps:n,AlohaTableTranslate:r,ATranslation:e,PageRouterLinkConfigBasic:w,PageRouterLinkConfigLabelDescription:k,PageRouterLinkConfigReadonly:P,PageRouterLinkConfigType:h(L,[[`render`,R]])},setup(){let{pageTitle:e}=v(),{dataProps:t}=_(),{dataTranslate:n}=y(),{dataEvents:r}=g();return{dataEvents:r,dataProps:t,dataTranslate:n,pageTitle:e}}};function B(e,t,n,r,i,a){let o=l(`a-translation`),f=l(`aloha-translation-visibility-example`),p=l(`page-router-link-config-basic`),m=l(`page-router-link-config-label-description`),h=l(`page-router-link-config-type`),g=l(`page-router-link-config-readonly`),_=l(`aloha-table-translate`),v=l(`aloha-page`);return d(),s(v,{"page-title":e.pageTitle},{body:u(()=>[c(o,{tag:`p`,html:`_A_ROUTER_LINK_CONFIG_COMPONENT_DESCRIPTION_`}),c(f,{"component-name":`ARouterLinkConfig`,"is-field":!0}),c(p),c(m),c(h),c(g),c(_,{data:e.dataTranslate},null,8,[`data`])]),_:1},8,[`page-title`])}var V=h(z,[[`render`,B]]);export{V as default};