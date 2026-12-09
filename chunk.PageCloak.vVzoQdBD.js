import{t as e}from"./chunk.AlohaPage.B4HJncvk.js";import{t}from"./chunk.AlohaTableProps.DDJoSAHe.js";import{t as n}from"./chunk.AlohaTableTranslate.DTSZYQp5.js";import{t as r}from"./chunk.AlohaExample.j9Vizbxj.js";import{Q as i}from"./chunk.ASelect.DYMM2DfX.js";import{Jt as a,Kt as o,Qt as s,Xt as c,Yt as l,Zt as u,_n as d,jn as f,pn as p,tn as m,wn as h,xn as g}from"./chunk.vendor.DfDYYihs.js";import{t as _}from"./chunk._plugin-vue_export-helper.BDNMzG2s.js";import{g as v}from"./chunk.AFieldset.DMnzgBBP.js";import{t as y}from"./chunk.ASwitch.DAR5Y9PQ.js";import{l as b,t as x}from"./chunk.ATranslation.C7PPB2JP.js";function S(){return{codeHtml:`<a-cloak
  align="left"
></a-cloak>
<a-cloak
  align="center"
></a-cloak>
<a-cloak
  align="right"
></a-cloak>`}}function C(){return{codeJs:`import { 
  ACloak,
} from "aloha-vue";
    
export default {
  name: "PageCloakAlign",
  components: {
    ACloak,
  },
};`}}var w={name:`PageCloakAlign`,components:{ACloak:i,AlohaExample:r},setup(){let{codeHtml:e}=S(),{codeJs:t}=C();return{codeHtml:e,codeJs:t}}};function T(e,t,n,r,i,a){let o=d(`a-cloak`),s=d(`aloha-example`);return p(),c(s,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_CLOAK_GROUP_ALIGN_HEADER_`,description:`_A_CLOAK_GROUP_ALIGN_DESCRIPTION_`,props:[`align`]},{default:g(()=>[m(o,{align:`left`}),m(o,{align:`center`}),m(o,{align:`right`})]),_:1},8,[`code-html`,`code-js`])}var E=_(w,[[`render`,T]]);function D(){return{codeHtml:`<a-cloak></a-cloak>`}}function O(){return{codeJs:`import { 
  ACloak,
} from "aloha-vue";
    
export default {
  name: "PageCloakBasic",
  components: {
    ACloak,
  },
};`}}var k={name:`PageCloakBasic`,components:{ACloak:i,AlohaExample:r},setup(){let{codeHtml:e}=D(),{codeJs:t}=O();return{codeHtml:e,codeJs:t}}};function A(e,t,n,r,i,a){let o=d(`a-cloak`),s=d(`aloha-example`);return p(),c(s,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_BASIC_USAGE_`},{default:g(()=>[m(o)]),_:1},8,[`code-html`,`code-js`])}var j=_(k,[[`render`,A]]);function M(){return{codeHtml:`<a-cloak
  size="1"
></a-cloak>
<a-cloak
  size="2"
></a-cloak>
<a-cloak
  size="3"
></a-cloak>
<a-cloak
  size="4"
></a-cloak>
<a-cloak
  size="5"
></a-cloak>
<a-cloak
  size="6"
></a-cloak>
<a-cloak
  size="7"
></a-cloak>`}}function N(){return{codeJs:`import { 
  ACloak,
} from "aloha-vue";
    
export default {
  name: "PageCloakSizes",
  components: {
    ACloak,
  },
};`}}var P={name:`PageCloakSizes`,components:{ACloak:i,AlohaExample:r},setup(){let{codeHtml:e}=M(),{codeJs:t}=N();return{codeHtml:e,codeJs:t}}};function F(e,t,n,r,i,a){let o=d(`a-cloak`),s=d(`aloha-example`);return p(),c(s,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_CLOAK_GROUP_SIZES_HEADER_`,description:`_A_CLOAK_GROUP_SIZES_DESCRIPTION_`,props:[`size`]},{default:g(()=>[m(o,{size:`1`}),m(o,{size:`2`}),m(o,{size:`3`}),m(o,{size:`4`}),m(o,{size:`5`}),m(o,{size:`6`}),m(o,{size:`7`})]),_:1},8,[`code-html`,`code-js`])}var I=_(P,[[`render`,F]]);function L(){return{codeHtml:`<a-radio
  v-model="variant"
  :data="dataVariant"
  label="skeleton"
  :inline="true"
></a-radio>
<a-radio
  v-model="rows"
  :data="dataRows"
  label="rows"
></a-radio>
<a-switch v-model="title" label="title"></a-switch>
<a-switch v-model="avatar" label="avatar"></a-switch>
<a-switch v-model="animated" label="animated"></a-switch>

<a-cloak :skeleton="skeleton"></a-cloak>`}}function ee(){return{codeJs:`import {
  ACloak,
  ARadio,
  ASwitch,
} from "aloha-vue";
import {
  computed,
  ref,
} from "vue";

export default {
  components: {
    ACloak,
    ARadio,
    ASwitch,
  },
  setup() {
    const variant = ref("true");
    const rows = ref(1);
    const title = ref(false);
    const avatar = ref(false);
    const animated = ref(true);

    const dataVariant = [
      { value: "true", label: "true" },
      { value: "object", label: "{ ... }" },
    ];
    const dataRows = [1, 2, 3, 5].map(value => ({ value, label: \`\${ value }\` }));

    // true: one row. An object sets the props of ASkeleton.
    const skeleton = computed(() => {
      if (variant.value === "true") {
        return true;
      }
      return {
        rows: rows.value,
        title: title.value,
        avatar: avatar.value,
        animated: animated.value,
      };
    });

    return {
      animated,
      avatar,
      dataRows,
      dataVariant,
      rows,
      skeleton,
      title,
      variant,
    };
  },
};`}}var R={name:`PageCloakSkeleton`,components:{ACloak:i,AlohaExample:r,ARadio:v,ASwitch:y},setup(){let e=h(`true`),t=h(1),n=h(!1),r=h(!1),i=h(!0),o=[{value:`true`,label:`true`},{value:`object`,label:`{ ... }`}],s=[1,2,3,5].map(e=>({value:e,label:`${e}`})),c=a(()=>e.value===`true`||{rows:t.value,title:n.value,avatar:r.value,animated:i.value}),l=a(()=>JSON.stringify(c.value)),{codeHtml:u}=L(),{codeJs:d}=ee();return{animated:i,avatar:r,codeHtml:u,codeJs:d,dataRows:s,dataVariant:o,rows:t,skeleton:c,skeletonJson:l,title:n,variant:e}}},z={class:`a_d_flex a_gap_4 a_mb_3`},B={class:`a_mb_3`};function V(e,t,n,r,i,a){let h=d(`a-radio`),_=d(`a-switch`),v=d(`a-cloak`),y=d(`aloha-example`);return p(),c(y,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_SKELETON_EXAMPLE_CLOAK_HEADER_`,description:`_A_SKELETON_EXAMPLE_CLOAK_DESCRIPTION_`,props:[`skeleton`]},{default:g(()=>[m(h,{modelValue:e.variant,"onUpdate:modelValue":t[0]||=t=>e.variant=t,data:e.dataVariant,label:`skeleton`,inline:!0},null,8,[`modelValue`,`data`]),e.variant===`object`?(p(),s(o,{key:0},[m(h,{modelValue:e.rows,"onUpdate:modelValue":t[1]||=t=>e.rows=t,data:e.dataRows,label:`rows`,inline:!0},null,8,[`modelValue`,`data`]),l(`div`,z,[m(_,{modelValue:e.title,"onUpdate:modelValue":t[2]||=t=>e.title=t,label:`title`},null,8,[`modelValue`]),m(_,{modelValue:e.avatar,"onUpdate:modelValue":t[3]||=t=>e.avatar=t,label:`avatar`},null,8,[`modelValue`]),m(_,{modelValue:e.animated,"onUpdate:modelValue":t[4]||=t=>e.animated=t,label:`animated`},null,8,[`modelValue`])])],64)):u(``,!0),l(`pre`,B,`:skeleton="`+f(e.skeletonJson)+`"`,1),m(v,{skeleton:e.skeleton},null,8,[`skeleton`])]),_:1},8,[`code-html`,`code-js`])}var H=_(R,[[`render`,V]]);function U(){return{codeHtml:`<a-cloak
  :extra="{ number: 1 }"
  text="_PAGE_CLOAK_TEXT_{{number}}_"
></a-cloak>`}}function W(){return{codeJs:`import { 
  ACloak,
} from "aloha-vue";
    
export default {
  name: "PageCloakText",
  components: {
    ACloak,
  },
};`}}var G={name:`PageCloakText`,components:{ACloak:i,AlohaExample:r},setup(){let{codeHtml:e}=U(),{codeJs:t}=W();return{codeHtml:e,codeJs:t}}};function K(e,t,n,r,i,a){let o=d(`a-cloak`),s=d(`aloha-example`);return p(),c(s,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_CLOAK_GROUP_TEXT_HEADER_`,description:`_A_CLOAK_GROUP_TEXT_DESCRIPTION_`,props:[`text`,`extra`]},{default:g(()=>[m(o,{extra:{number:1},text:`_PAGE_CLOAK_TEXT_{{number}}_`})]),_:1},8,[`code-html`,`code-js`])}var q=_(G,[[`render`,K]]);function J(){return{codeHtml:`<a-cloak
  text-align="left"
></a-cloak>
<a-cloak
  text-align="right"
></a-cloak>`}}function Y(){return{codeJs:`import { 
  ACloak,
} from "aloha-vue";
    
export default {
  name: "PageCloakTextAlign",
  components: {
    ACloak,
  },
};`}}var X={name:`PageCloakTextAlign`,components:{ACloak:i,AlohaExample:r},setup(){let{codeHtml:e}=J(),{codeJs:t}=Y();return{codeHtml:e,codeJs:t}}};function Z(e,t,n,r,i,a){let o=d(`a-cloak`),s=d(`aloha-example`);return p(),c(s,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_CLOAK_GROUP_TEXT_ALIGN_HEADER_`,description:`_A_CLOAK_GROUP_TEXT_ALIGN_DESCRIPTION_`,props:[`text-align`]},{default:g(()=>[m(o,{"text-align":`left`}),m(o,{"text-align":`right`})]),_:1},8,[`code-html`,`code-js`])}var Q=_(X,[[`render`,Z]]);function $(){let e=a(()=>b({placeholder:`_A_CLOAK_COMPONENT_NAME_`}));return{pageTitle:a(()=>`ACloak${e.value?` (${e.value})`:``}`)}}function te(){return{dataProps:[{name:`align`,description:`_A_CLOAK_PROPS_ALIGN_DESCRIPTION_`,type:`String`,default:`center`,required:!1},{name:`always-translate`,description:`_A_TRANSLATION_PROPS_ALWAYS_TRANSLATE_DESCRIPTION_`,type:`Boolean`,default:void 0,required:!1},{name:`extra`,description:`_A_GLOBAL_PROPS_EXTRA_DESCRIPTION_`,type:`Object`,default:void 0,required:!1},{name:`size`,description:`_A_CLOAK_PROPS_SIZE_DESCRIPTION_`,type:`String / Number`,default:`6`,required:!1},{name:`skeleton`,description:`_ALOHA_PROP_SKELETON_`,type:`Boolean / Object`,default:`false`,required:!1,since:`3.0.0`},{name:`spinner-class`,description:`_A_CLOAK_PROPS_SPINNER_CLASS_DESCRIPTION_`,type:`String / Number`,default:void 0,required:!1},{name:`spinner-safe-html`,description:`_A_SPINNER_PROPS_SAFE_HTML_DESCRIPTION_`,type:`String`,default:``,required:!1},{name:`spinner-tag`,description:`_A_SPINNER_PROPS_TAG_DESCRIPTION_`,type:`String`,default:`span`,required:!1},{name:`tag`,description:`_A_CLOAK_PROPS_TAG_DESCRIPTION_`,type:`String`,default:`div`,required:!1},{name:`text`,description:`_A_CLOAK_PROPS_TEXT_DESCRIPTION_`,type:`String`,default:`_A_CLOAK_LOADING_`,required:!1},{name:`text-align`,description:`_A_CLOAK_PROPS_TEXT_ALIGN_DESCRIPTION_`,type:`String`,default:`right`,required:!1}]}}function ne(){return{dataTranslate:[`_A_CLOAK_LOADING_`]}}var re={name:`PageCloak`,components:{AlohaPage:e,PageCloakSkeleton:H,AlohaTableProps:t,AlohaTableTranslate:n,ATranslation:x,PageCloakAlign:E,PageCloakBasic:j,PageCloakSizes:I,PageCloakText:q,PageCloakTextAlign:Q},setup(){let{pageTitle:e}=$(),{dataProps:t}=te(),{dataTranslate:n}=ne();return{dataProps:t,dataTranslate:n,pageTitle:e}}};function ie(e,t,n,r,i,a){let o=d(`a-translation`),s=d(`page-cloak-basic`),l=d(`page-cloak-align`),u=d(`page-cloak-text-align`),f=d(`page-cloak-sizes`),h=d(`page-cloak-text`),_=d(`page-cloak-skeleton`),v=d(`aloha-table-props`),y=d(`aloha-table-translate`),b=d(`aloha-page`);return p(),c(b,{"page-title":e.pageTitle},{body:g(()=>[m(o,{tag:`p`,html:`_A_CLOAK_COMPONENT_DESCRIPTION_`}),m(s),m(l),m(u),m(f),m(h),m(_),m(v,{data:e.dataProps},null,8,[`data`]),m(y,{data:e.dataTranslate},null,8,[`data`])]),_:1},8,[`page-title`])}var ae=_(re,[[`render`,ie]]);export{ae as default};