import{n as e,t}from"./chunk.AlohaPage.BXduZNxn.js";import{t as n}from"./chunk.AlohaTableProps.x6rQuNY8.js";import{t as r}from"./chunk.AlohaTableTranslate.BHWnhToD.js";import{t as i}from"./chunk.AlohaExample.CgeyHRVA.js";import{Jt as a,Kt as o,Qt as s,Xt as c,Yt as l,_n as u,hn as d,jn as f,kn as p,pn as m,tn as h,wn as g,xn as _}from"./chunk.vendor.DfDYYihs.js";import{t as v}from"./chunk._plugin-vue_export-helper.BDNMzG2s.js";import{l as y,t as b}from"./chunk.ATranslation.D4jANxcB.js";function x(){return{codeHtml:`<a-scroll-menu
  container="#scroll_menu_basic"
  scroll-container="#scroll_menu_basic"
  selector="h4"
></a-scroll-menu>`}}function S(){return{codeJs:`import {
  AScrollMenu,
} from "aloha-vue";

export default {
  name: "PageScrollMenuBasic",
  components: {
    AScrollMenu,
  },
};`}}var C={name:`PageScrollMenuBasic`,components:{AlohaExample:i,AScrollMenu:e},setup(){let{codeHtml:e}=x(),{codeJs:t}=S();return{codeHtml:e,codeJs:t}}},w={class:`a_d_flex a_gap_3`},T={id:`scroll_menu_basic`,style:{height:`14rem`,overflow:`auto`,flex:`1 1 auto`,position:`relative`}};function E(e,t,n,r,i,a){let f=u(`a-scroll-menu`),p=u(`aloha-example`);return m(),c(p,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_BASIC_USAGE_`},{default:_(()=>[l(`div`,w,[l(`div`,T,[t[0]||=l(`h4`,null,`Section 1`,-1),(m(),s(o,null,d(6,e=>l(`p`,{key:e},`Lorem ipsum dolor sit amet, consectetur adipiscing elit.`)),64)),t[1]||=l(`h4`,null,`Section 2`,-1),(m(),s(o,null,d(6,e=>l(`p`,{key:e},`Lorem ipsum dolor sit amet, consectetur adipiscing elit.`)),64)),t[2]||=l(`h4`,null,`Section 3`,-1),(m(),s(o,null,d(6,e=>l(`p`,{key:e},`Lorem ipsum dolor sit amet, consectetur adipiscing elit.`)),64))]),h(f,{container:`#scroll_menu_basic`,"scroll-container":`#scroll_menu_basic`,selector:`h4`})])]),_:1},8,[`code-html`,`code-js`])}var D=v(C,[[`render`,E]]);function O(){return{codeHtml:`<a-scroll-menu
  container="#scroll_menu_items"
  scroll-container="#scroll_menu_items"
  :items="items"
></a-scroll-menu>`}}function k(){return{codeJs:`import {
  AScrollMenu,
} from "aloha-vue";

export default {
  name: "PageScrollMenuItems",
  components: {
    AScrollMenu,
  },
};`}}var A={name:`PageScrollMenuItems`,components:{AlohaExample:i,AScrollMenu:e},setup(){let e=[{id:`items_1`,label:`First`,level:1},{id:`items_2`,label:`Second`,level:1},{id:`items_3`,label:`Third`,level:2}],{codeHtml:t}=O(),{codeJs:n}=k();return{items:e,codeHtml:t,codeJs:n}}},j={class:`a_d_flex a_gap_3`},M={id:`scroll_menu_items`,style:{height:`14rem`,overflow:`auto`,flex:`1 1 auto`,position:`relative`}};function N(e,t,n,r,i,a){let f=u(`a-scroll-menu`),p=u(`aloha-example`);return m(),c(p,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_SCROLL_MENU_GROUP_ITEMS_`},{default:_(()=>[l(`div`,j,[l(`div`,M,[t[0]||=l(`h4`,{id:`items_1`},`Section 1`,-1),(m(),s(o,null,d(6,e=>l(`p`,{key:e},`Lorem ipsum dolor sit amet, consectetur adipiscing elit.`)),64)),t[1]||=l(`h4`,{id:`items_2`},`Section 2`,-1),(m(),s(o,null,d(6,e=>l(`p`,{key:e},`Lorem ipsum dolor sit amet, consectetur adipiscing elit.`)),64)),t[2]||=l(`h4`,{id:`items_3`},`Section 3`,-1),(m(),s(o,null,d(6,e=>l(`p`,{key:e},`Lorem ipsum dolor sit amet, consectetur adipiscing elit.`)),64))]),h(f,{container:`#scroll_menu_items`,"scroll-container":`#scroll_menu_items`,items:e.items},null,8,[`items`])])]),_:1},8,[`code-html`,`code-js`])}var P=v(A,[[`render`,N]]);function F(){return{codeHtml:`<a-scroll-menu
  v-model="activeId"
  container="#scroll_menu_model"
  scroll-container="#scroll_menu_model"
  selector="h4"
></a-scroll-menu>`}}function ee(){return{codeJs:`import {
  AScrollMenu,
} from "aloha-vue";

export default {
  name: "PageScrollMenuModelValue",
  components: {
    AScrollMenu,
  },
};`}}var I={name:`PageScrollMenuModelValue`,components:{AlohaExample:i,AScrollMenu:e},setup(){let e=g(),{codeHtml:t}=F(),{codeJs:n}=ee();return{activeId:e,codeHtml:t,codeJs:n}}},L={class:`a_d_flex a_gap_3`},R={id:`scroll_menu_model`,style:{height:`14rem`,overflow:`auto`,flex:`1 1 auto`,position:`relative`}};function z(e,t,n,r,i,a){let f=u(`a-scroll-menu`),p=u(`aloha-example`);return m(),c(p,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_SCROLL_MENU_GROUP_MODEL_VALUE_`},{default:_(()=>[l(`div`,L,[l(`div`,R,[t[1]||=l(`h4`,null,`Section 1`,-1),(m(),s(o,null,d(6,e=>l(`p`,{key:e},`Lorem ipsum dolor sit amet, consectetur adipiscing elit.`)),64)),t[2]||=l(`h4`,null,`Section 2`,-1),(m(),s(o,null,d(6,e=>l(`p`,{key:e},`Lorem ipsum dolor sit amet, consectetur adipiscing elit.`)),64)),t[3]||=l(`h4`,null,`Section 3`,-1),(m(),s(o,null,d(6,e=>l(`p`,{key:e},`Lorem ipsum dolor sit amet, consectetur adipiscing elit.`)),64))]),h(f,{container:`#scroll_menu_model`,"scroll-container":`#scroll_menu_model`,modelValue:e.activeId,"onUpdate:modelValue":t[0]||=t=>e.activeId=t,selector:`h4`},null,8,[`modelValue`])])]),_:1},8,[`code-html`,`code-js`])}var B=v(I,[[`render`,z]]);function V(){return{codeHtml:`<a-scroll-menu
  container="#scroll_menu_slot"
  scroll-container="#scroll_menu_slot"
  selector="h4"
>
  <template v-slot:item="{ item, isActive, onClick }">
    <a :href="\`#\${ item.id }\`" @click="onClick">{{ item.label }}</a>
  </template>
</a-scroll-menu>`}}function H(){return{codeJs:`import {
  AScrollMenu,
} from "aloha-vue";

export default {
  name: "PageScrollMenuSlotItem",
  components: {
    AScrollMenu,
  },
};`}}var U={name:`PageScrollMenuSlotItem`,components:{AlohaExample:i,AScrollMenu:e},setup(){let{codeHtml:e}=V(),{codeJs:t}=H();return{codeHtml:e,codeJs:t}}},W={class:`a_d_flex a_gap_3`},G={id:`scroll_menu_slot`,style:{height:`14rem`,overflow:`auto`,flex:`1 1 auto`,position:`relative`}},K=[`href`,`onClick`];function q(e,t,n,r,i,a){let g=u(`a-scroll-menu`),v=u(`aloha-example`);return m(),c(v,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_SCROLL_MENU_GROUP_SLOT_ITEM_`},{default:_(()=>[l(`div`,W,[l(`div`,G,[t[0]||=l(`h4`,null,`Section 1`,-1),(m(),s(o,null,d(6,e=>l(`p`,{key:e},`Lorem ipsum dolor sit amet, consectetur adipiscing elit.`)),64)),t[1]||=l(`h4`,null,`Section 2`,-1),(m(),s(o,null,d(6,e=>l(`p`,{key:e},`Lorem ipsum dolor sit amet, consectetur adipiscing elit.`)),64)),t[2]||=l(`h4`,null,`Section 3`,-1),(m(),s(o,null,d(6,e=>l(`p`,{key:e},`Lorem ipsum dolor sit amet, consectetur adipiscing elit.`)),64))]),h(g,{container:`#scroll_menu_slot`,"scroll-container":`#scroll_menu_slot`,selector:`h4`},{item:_(({item:e,isActive:t,onClick:n})=>[l(`a`,{href:`#${e.id}`,class:p(t?`a_fw_bold`:``),onClick:n},f(t?`→ `:``)+f(e.label),11,K)]),_:1})])]),_:1},8,[`code-html`,`code-js`])}var J=v(U,[[`render`,q]]);function Y(){return{dataEvents:[{name:`click`,description:`_A_SCROLL_MENU_EVENTS_CLICK_DESCRIPTION_`,type:`Function`},{name:`itemsChange`,description:`_A_SCROLL_MENU_EVENTS_ITEMS_CHANGE_DESCRIPTION_`,type:`Function`},{name:`update:modelValue`,description:`_A_SCROLL_MENU_EVENTS_UPDATE_MODEL_VALUE_DESCRIPTION_`,type:`Function`}]}}function X(){return{dataExposes:[{name:`activeId`,description:`_A_SCROLL_MENU_EXPOSES_ACTIVE_ID_DESCRIPTION_`,type:`Object`},{name:`refresh`,description:`_A_SCROLL_MENU_EXPOSES_REFRESH_DESCRIPTION_`,type:`Function`},{name:`scrollTo`,description:`_A_SCROLL_MENU_EXPOSES_SCROLL_TO_DESCRIPTION_`,type:`Function`}]}}function Z(){let e=a(()=>y({placeholder:`_A_SCROLL_MENU_COMPONENT_NAME_`}));return{pageTitle:a(()=>`AScrollMenu${e.value?` (${e.value})`:``}`)}}function Q(){return{dataProps:[{name:`aria-label`,description:`_A_SCROLL_MENU_PROPS_ARIA_LABEL_DESCRIPTION_`,type:`String`,default:`_A_SCROLL_MENU_ARIA_LABEL_`,required:!1},{name:`container`,description:`_A_SCROLL_MENU_PROPS_CONTAINER_DESCRIPTION_`,type:`String / Object`,default:`#main`,required:!1},{name:`debounce`,description:`_A_SCROLL_MENU_PROPS_DEBOUNCE_DESCRIPTION_`,type:`Number`,default:`100`,required:!1},{name:`is-focus-after-click`,description:`_A_SCROLL_MENU_PROPS_IS_FOCUS_AFTER_CLICK_DESCRIPTION_`,type:`Boolean`,default:`true`,required:!1},{name:`is-hash-update`,description:`_A_SCROLL_MENU_PROPS_IS_HASH_UPDATE_DESCRIPTION_`,type:`Boolean`,default:`true`,required:!1},{name:`items`,description:`_A_SCROLL_MENU_PROPS_ITEMS_DESCRIPTION_`,type:`Array`,default:void 0,required:!1},{name:`min-items`,description:`_A_SCROLL_MENU_PROPS_MIN_ITEMS_DESCRIPTION_`,type:`Number`,default:`2`,required:!1},{name:`model-value`,description:`_A_SCROLL_MENU_PROPS_MODEL_VALUE_DESCRIPTION_`,type:`String`,default:void 0,required:!1},{name:`offset`,description:`_A_SCROLL_MENU_PROPS_OFFSET_DESCRIPTION_`,type:`Number`,default:`0`,required:!1},{name:`scroll-behavior`,description:`_A_SCROLL_MENU_PROPS_SCROLL_BEHAVIOR_DESCRIPTION_`,type:`String`,default:`smooth`,required:!1},{name:`scroll-container`,description:`_A_SCROLL_MENU_PROPS_SCROLL_CONTAINER_DESCRIPTION_`,type:`String / Object`,default:void 0,required:!1},{name:`selector`,description:`_A_SCROLL_MENU_PROPS_SELECTOR_DESCRIPTION_`,type:`String`,default:`h2, h3`,required:!1},{name:`title`,description:`_A_SCROLL_MENU_PROPS_TITLE_DESCRIPTION_`,type:`String`,default:`_A_SCROLL_MENU_TITLE_`,required:!1}]}}function $(){return{dataSlots:[{name:`item`,description:`_A_SCROLL_MENU_SLOT_ITEM_DESCRIPTION_`},{name:`title`,description:`_A_SCROLL_MENU_SLOT_TITLE_DESCRIPTION_`}]}}function te(){return{dataTranslate:[`_A_SCROLL_MENU_ARIA_LABEL_`,`_A_SCROLL_MENU_TITLE_`]}}var ne={name:`PageScrollMenu`,components:{AlohaPage:t,AlohaTableProps:n,AlohaTableTranslate:r,ATranslation:b,PageScrollMenuBasic:D,PageScrollMenuItems:P,PageScrollMenuModelValue:B,PageScrollMenuSlotItem:J},setup(){let{dataEvents:e}=Y(),{dataExposes:t}=X(),{pageTitle:n}=Z(),{dataProps:r}=Q(),{dataSlots:i}=$(),{dataTranslate:a}=te();return{dataEvents:e,dataExposes:t,dataProps:r,dataSlots:i,dataTranslate:a,pageTitle:n}}};function re(e,t,n,r,i,a){let o=u(`a-translation`),s=u(`page-scroll-menu-basic`),l=u(`page-scroll-menu-items`),d=u(`page-scroll-menu-model-value`),f=u(`page-scroll-menu-slot-item`),p=u(`aloha-table-props`),g=u(`aloha-table-translate`),v=u(`aloha-page`);return m(),c(v,{"page-title":e.pageTitle,"is-scroll-menu":!1},{body:_(()=>[h(o,{tag:`p`,html:`_A_SCROLL_MENU_COMPONENT_DESCRIPTION_`}),h(s),h(l),h(d),h(f),h(p,{data:e.dataProps},null,8,[`data`]),h(p,{"table-label":`Events`,data:e.dataEvents,columns:[`name`,`type`,`description`]},null,8,[`data`]),h(p,{"table-label":`Slots`,data:e.dataSlots,columns:[`name`,`description`]},null,8,[`data`]),h(p,{"table-label":`Exposes`,data:e.dataExposes,columns:[`name`,`type`,`description`]},null,8,[`data`]),h(g,{data:e.dataTranslate},null,8,[`data`])]),_:1},8,[`page-title`])}var ie=v(ne,[[`render`,re]]);export{ie as default};