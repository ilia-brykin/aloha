import{t as e}from"./chunk.AlohaPage.DPJzxd7v.js";import{t}from"./chunk.AlohaTableProps.rpn0AEcI.js";import{t as n}from"./chunk.AlohaExample.CgeyHRVA.js";import{o as r}from"./chunk.ATable.C50D_Khy.js";import{Jt as i,Xt as a,Yt as o,_n as s,en as c,pn as l,tn as u,xn as d}from"./chunk.vendor.DfDYYihs.js";import{t as f}from"./chunk._plugin-vue_export-helper.BDNMzG2s.js";import{l as p,t as m}from"./chunk.ATranslation.D4jANxcB.js";function h(){return{codeHtml:`<a-get
  :data="user"
  key-label="name"
></a-get>`}}function g(){return{codeJs:`import {
  AGet,
} from "aloha-vue";

export default {
  name: "PageAGetBasic",
  components: {
    AGet,
  },
  setup() {
    const user = { name: "Anna" };

    return {
      user,
    };
  },
};`}}var _={name:`PageAGetBasic`,components:{AGet:r,AlohaExample:n},setup(){let e={name:`Anna`},{codeHtml:t}=h(),{codeJs:n}=g();return{codeHtml:t,codeJs:n,user:e}}};function v(e,t,n,r,i,c){let f=s(`a-get`),p=s(`aloha-example`);return l(),a(p,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_BASIC_USAGE_`},{default:d(()=>[o(`div`,null,[u(f,{data:e.user,"key-label":`name`},null,8,[`data`])])]),_:1},8,[`code-html`,`code-js`])}var y=f(_,[[`render`,v]]);function b(){return{codeHtml:`<a-get
  :data="user"
  key-label="email"
  default-value="—"
></a-get>`}}function x(){return{codeJs:`import {
  AGet,
} from "aloha-vue";

export default {
  name: "PageAGetDefaultValue",
  components: {
    AGet,
  },
  setup() {
    const user = { name: "Anna" };

    return {
      user,
    };
  },
};`}}var S={name:`PageAGetDefaultValue`,components:{AGet:r,AlohaExample:n},setup(){let e={name:`Anna`},{codeHtml:t}=b(),{codeJs:n}=x();return{codeHtml:t,codeJs:n,user:e}}};function C(e,t,n,r,i,c){let f=s(`a-get`),p=s(`aloha-example`);return l(),a(p,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_GET_GROUP_DEFAULT_VALUE_`},{default:d(()=>[o(`div`,null,[u(f,{data:e.user,"key-label":`email`,"default-value":`—`},null,8,[`data`])])]),_:1},8,[`code-html`,`code-js`])}var w=f(S,[[`render`,C]]);function T(){return{codeHtml:`<a-get
  :data="user"
  key-label="size"
  filter="fileSize"
  :filter-parameters="{ units: 'mb' }"
></a-get>`}}function E(){return{codeJs:`import {
  AGet,
} from "aloha-vue";

export default {
  name: "PageAGetFilter",
  components: {
    AGet,
  },
  setup() {
    const user = { size: 3145728 };

    return {
      user,
    };
  },
};`}}var D={name:`PageAGetFilter`,components:{AGet:r,AlohaExample:n},setup(){let e={size:3145728},{codeHtml:t}=T(),{codeJs:n}=E();return{codeHtml:t,codeJs:n,user:e}}};function O(e,t,n,r,i,c){let f=s(`a-get`),p=s(`aloha-example`);return l(),a(p,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_GET_GROUP_FILTER_`},{default:d(()=>[o(`div`,null,[u(f,{data:e.user,"key-label":`size`,filter:`fileSize`,"filter-parameters":{units:`mb`}},null,8,[`data`])])]),_:1},8,[`code-html`,`code-js`])}var k=f(D,[[`render`,O]]);function A(){return{codeHtml:`<a-get :data="user" key-label="tags[1]"></a-get>
<a-get :data="user" :key-label="['tags', 0]"></a-get>`}}function j(){return{codeJs:`import {
  AGet,
} from "aloha-vue";

export default {
  name: "PageAGetPath",
  components: {
    AGet,
  },
  setup() {
    const user = { tags: ["vue", "docs"] };

    return {
      user,
    };
  },
};`}}var M={name:`PageAGetPath`,components:{AGet:r,AlohaExample:n},setup(){let e={tags:[`vue`,`docs`]},{codeHtml:t}=A(),{codeJs:n}=j();return{codeHtml:t,codeJs:n,user:e}}};function N(e,t,n,r,i,f){let p=s(`a-get`),m=s(`aloha-example`);return l(),a(m,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_GET_GROUP_PATH_`},{default:d(()=>[o(`div`,null,[u(p,{data:e.user,"key-label":`tags[1]`},null,8,[`data`]),t[0]||=c(` / `,-1),u(p,{data:e.user,"key-label":[`tags`,0]},null,8,[`data`])])]),_:1},8,[`code-html`,`code-js`])}var P=f(M,[[`render`,N]]);function F(){return{codeHtml:`<a-get
  :data="user"
  key-label="phone"
  default-value="—"
  :replaced-with-default="['', 0]"
></a-get>`}}function I(){return{codeJs:`import {
  AGet,
} from "aloha-vue";

export default {
  name: "PageAGetReplacedWithDefault",
  components: {
    AGet,
  },
  setup() {
    const user = { phone: "" };

    return {
      user,
    };
  },
};`}}var L={name:`PageAGetReplacedWithDefault`,components:{AGet:r,AlohaExample:n},setup(){let e={phone:``},{codeHtml:t}=F(),{codeJs:n}=I();return{codeHtml:t,codeJs:n,user:e}}};function R(e,t,n,r,i,c){let f=s(`a-get`),p=s(`aloha-example`);return l(),a(p,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_GET_GROUP_REPLACED_WITH_DEFAULT_`},{default:d(()=>[o(`div`,null,[u(f,{data:e.user,"key-label":`phone`,"default-value":`—`,"replaced-with-default":[``,0]},null,8,[`data`])])]),_:1},8,[`code-html`,`code-js`])}var z=f(L,[[`render`,R]]);function B(){return{codeHtml:`<a-get
  tag="strong"
  :data="user"
  key-label="name"
></a-get>`}}function V(){return{codeJs:`import {
  AGet,
} from "aloha-vue";

export default {
  name: "PageAGetTag",
  components: {
    AGet,
  },
  setup() {
    const user = { name: "Anna" };

    return {
      user,
    };
  },
};`}}var H={name:`PageAGetTag`,components:{AGet:r,AlohaExample:n},setup(){let e={name:`Anna`},{codeHtml:t}=B(),{codeJs:n}=V();return{codeHtml:t,codeJs:n,user:e}}};function U(e,t,n,r,i,c){let f=s(`a-get`),p=s(`aloha-example`);return l(),a(p,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_GET_GROUP_TAG_`},{default:d(()=>[o(`div`,null,[u(f,{tag:`strong`,data:e.user,"key-label":`name`},null,8,[`data`])])]),_:1},8,[`code-html`,`code-js`])}var W=f(H,[[`render`,U]]);function G(){let e=i(()=>p({placeholder:`_A_GET_COMPONENT_NAME_`}));return{pageTitle:i(()=>`AGet${e.value?` (${e.value})`:``}`)}}function K(){return{dataProps:[{name:`data`,description:`_A_GET_PROPS_DATA_DESCRIPTION_`,type:`String / Number / Boolean / Array / Object / Date / Function / Symbol`,default:void 0,required:!1},{name:`default-value`,description:`_A_GET_PROPS_DEFAULT_VALUE_DESCRIPTION_`,type:`String / Number / Boolean / Array / Object / Date / Function / Symbol`,default:void 0,required:!1},{name:`filter`,description:`_A_GET_PROPS_FILTER_DESCRIPTION_`,type:`String`,default:void 0,required:!1},{name:`filter-parameters`,description:`_A_GET_PROPS_FILTER_PARAMETERS_DESCRIPTION_`,type:`Object / String / Number / Boolean`,default:void 0,required:!1},{name:`key-label`,description:`_A_GET_PROPS_KEY_LABEL_DESCRIPTION_`,type:`String / Array`,default:void 0,required:!0},{name:`replaced-with-default`,description:`_A_GET_PROPS_REPLACED_WITH_DEFAULT_DESCRIPTION_`,type:`String / Number / Boolean / Array / Object / Date / Function / Symbol`,default:void 0,required:!1},{name:`tag`,description:`_A_GET_PROPS_TAG_DESCRIPTION_`,type:`String`,default:`span`,required:!1}]}}var q={name:`PageAGet`,components:{AlohaPage:e,AlohaTableProps:t,ATranslation:m,PageAGetBasic:y,PageAGetPath:P,PageAGetDefaultValue:w,PageAGetReplacedWithDefault:z,PageAGetFilter:k,PageAGetTag:W},setup(){let{pageTitle:e}=G(),{dataProps:t}=K();return{dataProps:t,pageTitle:e}}};function J(e,t,n,r,i,o){let c=s(`a-translation`),f=s(`page-a-get-basic`),p=s(`page-a-get-path`),m=s(`page-a-get-default-value`),h=s(`page-a-get-replaced-with-default`),g=s(`page-a-get-filter`),_=s(`page-a-get-tag`),v=s(`aloha-table-props`),y=s(`aloha-page`);return l(),a(y,{"page-title":e.pageTitle},{body:d(()=>[u(c,{tag:`p`,html:`_A_GET_COMPONENT_DESCRIPTION_`}),u(f),u(p),u(m),u(h),u(g),u(_),u(v,{data:e.dataProps},null,8,[`data`])]),_:1},8,[`page-title`])}var Y=f(q,[[`render`,J]]);export{Y as default};