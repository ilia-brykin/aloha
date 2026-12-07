import{t as e}from"./chunk.AlohaPage.D9NCVqEB.js";import{t}from"./chunk.AlohaTableProps.Bc1XzSIp.js";import{t as n}from"./chunk.AlohaExample.CgeyHRVA.js";import{t as r}from"./chunk.AAccordion.hg8asUkH.js";import{Jt as i,Xt as a,Yt as o,_n as s,jn as c,ln as l,pn as u,tn as d,wn as f,xn as p}from"./chunk.vendor.DfDYYihs.js";import{t as m}from"./chunk._plugin-vue_export-helper.BDNMzG2s.js";import{t as h}from"./chunk.AButton.D4_DFHdM.js";import{l as g,t as _}from"./chunk.ATranslation.D4jANxcB.js";function v(){return{codeHtml:`<a-accordion
  :data="data"
  :always-open="true"
  :with-gap="true"
/>`}}function y(){return{codeJs:`import {
  AAccordion,
} from "aloha-vue";

export default {
  components: {
    AAccordion,
  },
  data() {
    return {
      data: [
        {
          label: "_A_ACCORDION_EXAMPLE_SHIPPING_",
          content: "_A_ACCORDION_EXAMPLE_SHIPPING_CONTENT_",
        },
        {
          label: "_A_ACCORDION_EXAMPLE_PAYMENT_",
          content: "_A_ACCORDION_EXAMPLE_PAYMENT_CONTENT_",
        },
        {
          label: "_A_ACCORDION_EXAMPLE_RETURNS_",
          content: "_A_ACCORDION_EXAMPLE_RETURNS_CONTENT_",
        },
      ],
    };
  },
};`}}var b={name:`PageAccordionAlwaysOpen`,components:{AAccordion:r,AlohaExample:n},setup(){let{codeHtml:e}=v(),{codeJs:t}=y();return{codeHtml:e,codeJs:t}},data(){return{data:[{label:`_A_ACCORDION_EXAMPLE_SHIPPING_`,content:`_A_ACCORDION_EXAMPLE_SHIPPING_CONTENT_`},{label:`_A_ACCORDION_EXAMPLE_PAYMENT_`,content:`_A_ACCORDION_EXAMPLE_PAYMENT_CONTENT_`},{label:`_A_ACCORDION_EXAMPLE_RETURNS_`,content:`_A_ACCORDION_EXAMPLE_RETURNS_CONTENT_`}]}}};function x(e,t,n,r,i,o){let c=s(`a-accordion`),l=s(`aloha-example`);return u(),a(l,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_ACCORDION_ALWAYS_OPEN_HEADER_`,description:`_A_ACCORDION_ALWAYS_OPEN_DESCRIPTION_`,props:[`always-open`,`with-gap`]},{default:p(()=>[d(c,{data:e.data,"always-open":!0,"with-gap":!0},null,8,[`data`])]),_:1},8,[`code-html`,`code-js`])}var S=m(b,[[`render`,x]]);function ee(){return{codeHtml:`<a-accordion
  :data="data"
/>`}}function C(){return{codeJs:`import {
  AAccordion,
} from "aloha-vue";

export default {
  components: {
    AAccordion,
  },
  data() {
    return {
      data: [
        {
          label: "_A_ACCORDION_EXAMPLE_SHIPPING_",
          content: "_A_ACCORDION_EXAMPLE_SHIPPING_CONTENT_",
        },
        {
          label: "_A_ACCORDION_EXAMPLE_PAYMENT_",
          content: "_A_ACCORDION_EXAMPLE_PAYMENT_CONTENT_",
        },
        {
          label: "_A_ACCORDION_EXAMPLE_RETURNS_",
          content: "_A_ACCORDION_EXAMPLE_RETURNS_CONTENT_",
        },
      ],
    };
  },
};`}}var w={name:`PageAccordionBasic`,components:{AAccordion:r,AlohaExample:n},setup(){let{codeHtml:e}=ee(),{codeJs:t}=C();return{codeHtml:e,codeJs:t}},data(){return{data:[{label:`_A_ACCORDION_EXAMPLE_SHIPPING_`,content:`_A_ACCORDION_EXAMPLE_SHIPPING_CONTENT_`},{label:`_A_ACCORDION_EXAMPLE_PAYMENT_`,content:`_A_ACCORDION_EXAMPLE_PAYMENT_CONTENT_`},{label:`_A_ACCORDION_EXAMPLE_RETURNS_`,content:`_A_ACCORDION_EXAMPLE_RETURNS_CONTENT_`}]}}};function T(e,t,n,r,i,o){let c=s(`a-accordion`),l=s(`aloha-example`);return u(),a(l,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_BASIC_USAGE_`,description:`_A_ACCORDION_BASIC_DESCRIPTION_`,props:[`data`,`header-tag`]},{default:p(()=>[d(c,{data:e.data},null,8,[`data`])]),_:1},8,[`code-html`,`code-js`])}var E=m(w,[[`render`,T]]);function D(){return{codeHtml:`<a-accordion
  :data="data"
  :indexes-for-open="indexesForOpen"
  key-id="id"
/>`}}function O(){return{codeJs:`import {
  AAccordion,
} from "aloha-vue";

export default {
  components: {
    AAccordion,
  },
  data() {
    return {
      data: [
        {
          id: "shipping",
          label: "_A_ACCORDION_EXAMPLE_SHIPPING_",
          content: "_A_ACCORDION_EXAMPLE_SHIPPING_CONTENT_",
          children: [
            {
              id: "germany",
              label: "_A_ACCORDION_EXAMPLE_GERMANY_",
              content: "_A_ACCORDION_EXAMPLE_GERMANY_CONTENT_",
            },
            {
              id: "abroad",
              label: "_A_ACCORDION_EXAMPLE_ABROAD_",
              content: "_A_ACCORDION_EXAMPLE_ABROAD_CONTENT_",
            },
          ],
        },
        {
          id: "payment",
          label: "_A_ACCORDION_EXAMPLE_PAYMENT_",
          content: "_A_ACCORDION_EXAMPLE_PAYMENT_CONTENT_",
        },
      ],
      indexesForOpen: ["0", "0.1"],
    };
  },
};`}}var k={name:`PageAccordionChildren`,components:{AAccordion:r,AlohaExample:n},setup(){let{codeHtml:e}=D(),{codeJs:t}=O();return{codeHtml:e,codeJs:t}},data(){return{data:[{id:`shipping`,label:`_A_ACCORDION_EXAMPLE_SHIPPING_`,content:`_A_ACCORDION_EXAMPLE_SHIPPING_CONTENT_`,children:[{id:`germany`,label:`_A_ACCORDION_EXAMPLE_GERMANY_`,content:`_A_ACCORDION_EXAMPLE_GERMANY_CONTENT_`},{id:`abroad`,label:`_A_ACCORDION_EXAMPLE_ABROAD_`,content:`_A_ACCORDION_EXAMPLE_ABROAD_CONTENT_`}]},{id:`payment`,label:`_A_ACCORDION_EXAMPLE_PAYMENT_`,content:`_A_ACCORDION_EXAMPLE_PAYMENT_CONTENT_`}],indexesForOpen:[`0`,`0.1`]}}};function A(e,t,n,r,i,o){let c=s(`a-accordion`),l=s(`aloha-example`);return u(),a(l,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_ACCORDION_CHILDREN_HEADER_`,description:`_A_ACCORDION_CHILDREN_DESCRIPTION_`,props:[`key-children`,`key-id`,`indexes-for-open`]},{default:p(()=>[d(c,{data:e.data,"indexes-for-open":e.indexesForOpen,"key-id":`id`},null,8,[`data`,`indexes-for-open`])]),_:1},8,[`code-html`,`code-js`])}var j=m(k,[[`render`,A]]);function M(){return{codeHtml:`<a-accordion
  :data="data"
/>`}}function N(){return{codeJs:`import {
  AAccordion,
} from "aloha-vue";

export default {
  components: {
    AAccordion,
  },
  data() {
    return {
      data: [
        {
          label: "_A_ACCORDION_EXAMPLE_SHIPPING_",
          content: "_A_ACCORDION_EXAMPLE_SHIPPING_CONTENT_",
        },
        {
          label: "_A_ACCORDION_EXAMPLE_PAYMENT_",
          content: "_A_ACCORDION_EXAMPLE_PAYMENT_CONTENT_",
        },
        {
          label: "_A_ACCORDION_EXAMPLE_RETURNS_",
          content: "_A_ACCORDION_EXAMPLE_RETURNS_CONTENT_",
          disabled: true,
        },
      ],
    };
  },
};`}}var P={name:`PageAccordionDisabled`,components:{AAccordion:r,AlohaExample:n},setup(){let{codeHtml:e}=M(),{codeJs:t}=N();return{codeHtml:e,codeJs:t}},data(){return{data:[{label:`_A_ACCORDION_EXAMPLE_SHIPPING_`,content:`_A_ACCORDION_EXAMPLE_SHIPPING_CONTENT_`},{label:`_A_ACCORDION_EXAMPLE_PAYMENT_`,content:`_A_ACCORDION_EXAMPLE_PAYMENT_CONTENT_`},{label:`_A_ACCORDION_EXAMPLE_RETURNS_`,content:`_A_ACCORDION_EXAMPLE_RETURNS_CONTENT_`,disabled:!0}]}}};function F(e,t,n,r,i,o){let c=s(`a-accordion`),l=s(`aloha-example`);return u(),a(l,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_ACCORDION_DISABLED_HEADER_`,description:`_A_ACCORDION_DISABLED_DESCRIPTION_`,props:[`disabled`]},{default:p(()=>[d(c,{data:e.data},null,8,[`data`])]),_:1},8,[`code-html`,`code-js`])}var I=m(P,[[`render`,F]]);function L(){return{codeHtml:`<a-accordion
  :data="data"
  :ids-for-open-default="idsForOpenDefault"
  :one-item-always-open="true"
/>`}}function R(){return{codeJs:`import {
  AAccordion,
} from "aloha-vue";

export default {
  components: {
    AAccordion,
  },
  data() {
    return {
      data: [
        {
          label: "_A_ACCORDION_EXAMPLE_SHIPPING_",
          content: "_A_ACCORDION_EXAMPLE_SHIPPING_CONTENT_",
        },
        {
          label: "_A_ACCORDION_EXAMPLE_PAYMENT_",
          content: "_A_ACCORDION_EXAMPLE_PAYMENT_CONTENT_",
        },
        {
          label: "_A_ACCORDION_EXAMPLE_RETURNS_",
          content: "_A_ACCORDION_EXAMPLE_RETURNS_CONTENT_",
        },
      ],
      idsForOpenDefault: ["0"],
    };
  },
};`}}var z={name:`PageAccordionOneItemAlwaysOpen`,components:{AAccordion:r,AlohaExample:n},setup(){let{codeHtml:e}=L(),{codeJs:t}=R();return{codeHtml:e,codeJs:t}},data(){return{data:[{label:`_A_ACCORDION_EXAMPLE_SHIPPING_`,content:`_A_ACCORDION_EXAMPLE_SHIPPING_CONTENT_`},{label:`_A_ACCORDION_EXAMPLE_PAYMENT_`,content:`_A_ACCORDION_EXAMPLE_PAYMENT_CONTENT_`},{label:`_A_ACCORDION_EXAMPLE_RETURNS_`,content:`_A_ACCORDION_EXAMPLE_RETURNS_CONTENT_`}],idsForOpenDefault:[`0`]}}};function B(e,t,n,r,i,o){let c=s(`a-accordion`),l=s(`aloha-example`);return u(),a(l,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_ACCORDION_ONE_ITEM_ALWAYS_OPEN_HEADER_`,description:`_A_ACCORDION_ONE_ITEM_ALWAYS_OPEN_DESCRIPTION_`,props:[`one-item-always-open`,`ids-for-open-default`]},{default:p(()=>[d(c,{data:e.data,"ids-for-open-default":e.idsForOpenDefault,"one-item-always-open":!0},null,8,[`data`,`ids-for-open-default`])]),_:1},8,[`code-html`,`code-js`])}var V=m(z,[[`render`,B]]);function H(){return{codeHtml:`<a-button class="a_btn a_btn_secondary a_mb_3" text="_A_SKELETON_EXAMPLE_BTN_LOAD_" :disabled="loading" @click="load"></a-button>
<a-accordion :data="data" :loading="loading" :skeleton="true"></a-accordion>`}}function te(){return{codeJs:`import {
  onBeforeUnmount,
  ref,
} from "vue";
import {
  AButton,
  AAccordion,
} from "aloha-vue";

export default {
  name: "PageAccordionSkeleton",
  components: {
    AButton,
    AAccordion,
  },
  setup() {
    const loading = ref(false);
    let timer;

    const load = () => {
      loading.value = true;
      clearTimeout(timer);
      timer = setTimeout(() => {
        loading.value = false;
      }, 5000);
    };

    onBeforeUnmount(() => {
      clearTimeout(timer);
    });
    const data = [
      { label: "Aloha 1", content: "Lorem ipsum dolor sit amet." },
      { label: "Aloha 2", content: "Consectetur adipiscing elit." },
    ];

    return {
      data,
      load,
      loading,
    };
  },
};`}}var U={name:`PageAccordionSkeleton`,components:{AAccordion:r,AButton:h,AlohaExample:n},setup(){let e=f(!1),t,n=()=>{e.value=!0,clearTimeout(t),t=setTimeout(()=>{e.value=!1},5e3)};l(()=>{clearTimeout(t)});let r=[{label:`Aloha 1`,content:`Lorem ipsum dolor sit amet.`},{label:`Aloha 2`,content:`Consectetur adipiscing elit.`}],{codeHtml:i}=H(),{codeJs:a}=te();return{codeHtml:i,codeJs:a,data:r,load:n,loading:e}}};function W(e,t,n,r,i,o){let c=s(`a-button`),l=s(`a-accordion`),f=s(`aloha-example`);return u(),a(f,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_SKELETON_EXAMPLE_HEADER_`,description:`_A_SKELETON_EXAMPLE_DESCRIPTION_`,props:[`loading`,`skeleton`]},{default:p(()=>[d(c,{class:`a_btn a_btn_secondary a_mb_3`,text:`_A_SKELETON_EXAMPLE_BTN_LOAD_`,disabled:e.loading,onClick:e.load},null,8,[`disabled`,`onClick`]),d(l,{data:e.data,loading:e.loading,skeleton:!0},null,8,[`data`,`loading`])]),_:1},8,[`code-html`,`code-js`])}var G=m(U,[[`render`,W]]);function K(){return{codeHtml:`<a-accordion
  :data="data"
>
  <template v-slot:returnsButton>
    <a-translation
      tag="span"
      text="_A_ACCORDION_EXAMPLE_RETURNS_"
    />
    <a-translation
      class="a_badge a_badge_success a_ml_2"
      tag="span"
      text="_A_ACCORDION_EXAMPLE_NEW_"
    />
  </template>
  <template v-slot:returnsContent>
    <a-translation
      tag="p"
      text="_A_ACCORDION_EXAMPLE_RETURNS_CONTENT_"
    />
    <a-button
      class="a_btn a_btn_primary"
      text="_A_ACCORDION_EXAMPLE_RETURN_BTN_"
    />
  </template>
</a-accordion>`}}function q(){return{codeJs:`import {
  AAccordion,
  AButton,
  ATranslation,
} from "aloha-vue";

export default {
  components: {
    AAccordion,
    AButton,
    ATranslation,
  },
  data() {
    return {
      data: [
        {
          label: "_A_ACCORDION_EXAMPLE_SHIPPING_",
          content: "_A_ACCORDION_EXAMPLE_SHIPPING_CONTENT_",
        },
        {
          slotButton: "returnsButton",
          slotContent: "returnsContent",
          isRenderBodyByFirstOpen: true,
        },
      ],
    };
  },
};`}}var J={name:`PageAccordionSlots`,components:{AAccordion:r,AButton:h,ATranslation:_,AlohaExample:n},setup(){let{codeHtml:e}=K(),{codeJs:t}=q();return{codeHtml:e,codeJs:t}},data(){return{data:[{label:`_A_ACCORDION_EXAMPLE_SHIPPING_`,content:`_A_ACCORDION_EXAMPLE_SHIPPING_CONTENT_`},{slotButton:`returnsButton`,slotContent:`returnsContent`,isRenderBodyByFirstOpen:!0}]}}};function Y(e,t,n,r,i,o){let c=s(`a-translation`),l=s(`a-button`),f=s(`a-accordion`),m=s(`aloha-example`);return u(),a(m,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_ACCORDION_SLOTS_HEADER_`,description:`_A_ACCORDION_SLOTS_DESCRIPTION_`,props:[`key-is-render-body-by-first-open`]},{default:p(()=>[d(f,{data:e.data},{returnsButton:p(()=>[d(c,{tag:`span`,text:`_A_ACCORDION_EXAMPLE_RETURNS_`}),d(c,{class:`a_badge a_badge_success a_ml_2`,tag:`span`,text:`_A_ACCORDION_EXAMPLE_NEW_`})]),returnsContent:p(()=>[d(c,{tag:`p`,text:`_A_ACCORDION_EXAMPLE_RETURNS_CONTENT_`}),d(l,{class:`a_btn a_btn_primary`,text:`_A_ACCORDION_EXAMPLE_RETURN_BTN_`})]),_:1},8,[`data`])]),_:1},8,[`code-html`,`code-js`])}var X=m(J,[[`render`,Y]]);function Z(){return{codeHtml:`<div class="a_mb_3">
  <a-button
    class="a_btn a_btn_secondary a_mr_2"
    text="_A_ACCORDION_EXAMPLE_OPEN_ALL_"
    @click="openAll"
  />
  <a-button
    class="a_btn a_btn_secondary"
    text="_A_ACCORDION_EXAMPLE_CLOSE_ALL_"
    @click="closeAll"
  />
</div>
<a-accordion
  v-model="idsOpen"
  :data="data"
  :always-open="true"
/>
<p class="a_mt_3">v-model: {{ idsOpen }}</p>`}}function Q(){return{codeJs:`import {
  AAccordion,
  AButton,
} from "aloha-vue";

export default {
  components: {
    AAccordion,
    AButton,
  },
  data() {
    return {
      data: [
        {
          label: "_A_ACCORDION_EXAMPLE_SHIPPING_",
          content: "_A_ACCORDION_EXAMPLE_SHIPPING_CONTENT_",
        },
        {
          label: "_A_ACCORDION_EXAMPLE_PAYMENT_",
          content: "_A_ACCORDION_EXAMPLE_PAYMENT_CONTENT_",
        },
        {
          label: "_A_ACCORDION_EXAMPLE_RETURNS_",
          content: "_A_ACCORDION_EXAMPLE_RETURNS_CONTENT_",
        },
      ],
      idsOpen: ["1"],
    };
  },
  methods: {
    openAll() {
      this.idsOpen = ["0", "1", "2"];
    },

    closeAll() {
      this.idsOpen = [];
    },
  },
};`}}var ne={name:`PageAccordionVModel`,components:{AAccordion:r,AButton:h,AlohaExample:n},setup(){let{codeHtml:e}=Z(),{codeJs:t}=Q();return{codeHtml:e,codeJs:t}},data(){return{data:[{label:`_A_ACCORDION_EXAMPLE_SHIPPING_`,content:`_A_ACCORDION_EXAMPLE_SHIPPING_CONTENT_`},{label:`_A_ACCORDION_EXAMPLE_PAYMENT_`,content:`_A_ACCORDION_EXAMPLE_PAYMENT_CONTENT_`},{label:`_A_ACCORDION_EXAMPLE_RETURNS_`,content:`_A_ACCORDION_EXAMPLE_RETURNS_CONTENT_`}],idsOpen:[`1`]}},methods:{openAll(){this.idsOpen=[`0`,`1`,`2`]},closeAll(){this.idsOpen=[]}}},re={class:`a_mb_3`},ie={class:`a_mt_3`};function ae(e,t,n,r,i,l){let f=s(`a-button`),m=s(`a-accordion`),h=s(`aloha-example`);return u(),a(h,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_ACCORDION_V_MODEL_HEADER_`,description:`_A_ACCORDION_V_MODEL_DESCRIPTION_`,props:[`model-value`,`always-open`]},{default:p(()=>[o(`div`,re,[d(f,{class:`a_btn a_btn_secondary a_mr_2`,text:`_A_ACCORDION_EXAMPLE_OPEN_ALL_`,onClick:e.openAll},null,8,[`onClick`]),d(f,{class:`a_btn a_btn_secondary`,text:`_A_ACCORDION_EXAMPLE_CLOSE_ALL_`,onClick:e.closeAll},null,8,[`onClick`])]),d(m,{modelValue:e.idsOpen,"onUpdate:modelValue":t[0]||=t=>e.idsOpen=t,data:e.data,"always-open":!0},null,8,[`modelValue`,`data`]),o(`p`,ie,`v-model: `+c(e.idsOpen),1)]),_:1},8,[`code-html`,`code-js`])}var oe=m(ne,[[`render`,ae]]);function $(){return{dataEvents:[{name:`toggle`,description:`_A_ACCORDION_EVENTS_TOGGLE_DESCRIPTION_`,type:`Function`},{name:`update:modelValue`,description:`_A_ACCORDION_EVENTS_UPDATE_MODEL_VALUE_DESCRIPTION_`,type:`Function`}]}}function se(){let e=i(()=>g({placeholder:`_A_ACCORDION_COMPONENT_NAME_`}));return{pageTitle:i(()=>`AAccordion${e.value?` (${e.value})`:``}`)}}function ce(){return{dataProps:[{name:`always-open`,description:`_A_ACCORDION_PROPS_ALWAYS_OPEN_DESCRIPTION_`,type:`Boolean`,default:`false`,required:!1},{name:`always-translate`,description:`_A_TRANSLATION_PROPS_ALWAYS_TRANSLATE_DESCRIPTION_`,type:`Boolean`,default:void 0,required:!1},{name:`class-body`,description:`_A_ACCORDION_PROPS_CLASS_BODY_DESCRIPTION_`,type:`String / Object`,default:`""`,required:!1},{name:`class-button`,description:`_A_ACCORDION_PROPS_CLASS_BUTTON_DESCRIPTION_`,type:`String / Object`,default:void 0,required:!1},{name:`class-header`,description:`_A_ACCORDION_PROPS_CLASS_HEADER_DESCRIPTION_`,type:`String / Object`,default:`""`,required:!1},{name:`data`,description:`_A_ACCORDION_PROPS_DATA_DESCRIPTION_`,type:`Array`,default:void 0,required:!0},{name:`disabled`,description:`_A_ACCORDION_PROPS_DISABLED_DESCRIPTION_`,type:`Boolean`,default:void 0,required:!1},{name:`extra`,description:`_A_GLOBAL_PROPS_EXTRA_DESCRIPTION_`,type:`Object`,default:void 0,required:!1},{name:`header-tag`,description:`_A_ACCORDION_PROPS_HEADER_TAG_DESCRIPTION_`,type:`String`,default:`"h3"`,required:!1},{name:`id`,description:`_A_ACCORDION_PROPS_ID_DESCRIPTION_`,type:`String`,default:`"accordion_…"`,required:!1},{name:`ids-for-open-default`,description:`_A_ACCORDION_PROPS_IDS_FOR_OPEN_DEFAULT_DESCRIPTION_`,type:`Array`,default:`[]`,required:!1},{name:`indexes-for-open`,description:`_A_ACCORDION_PROPS_INDEXES_FOR_OPEN_DESCRIPTION_`,type:`Array`,default:`[]`,required:!1},{name:`is-caret`,description:`_A_ACCORDION_PROPS_IS_CARET_DESCRIPTION_`,type:`Boolean`,default:`true`,required:!1},{name:`key-children`,description:`_A_ACCORDION_PROPS_KEY_CHILDREN_DESCRIPTION_`,type:`String`,default:`"children"`,required:!1},{name:`key-class-body`,description:`_A_ACCORDION_PROPS_KEY_CLASS_BODY_DESCRIPTION_`,type:`String`,default:`"classBody"`,required:!1},{name:`key-class-button`,description:`_A_ACCORDION_PROPS_KEY_CLASS_BUTTON_DESCRIPTION_`,type:`String`,default:`"classButton"`,required:!1},{name:`key-class-header`,description:`_A_ACCORDION_PROPS_KEY_CLASS_HEADER_DESCRIPTION_`,type:`String`,default:`"classHeader"`,required:!1},{name:`key-content`,description:`_A_ACCORDION_PROPS_KEY_CONTENT_DESCRIPTION_`,type:`String`,default:`"content"`,required:!1},{name:`key-id`,description:`_A_ACCORDION_PROPS_KEY_ID_DESCRIPTION_`,type:`String`,default:void 0,required:!1},{name:`key-is-render`,description:`_A_ACCORDION_PROPS_KEY_IS_RENDER_DESCRIPTION_`,type:`String`,default:`"isRender"`,required:!1},{name:`key-is-render-body-by-first-open`,description:`_A_ACCORDION_PROPS_KEY_IS_RENDER_BODY_BY_FIRST_OPEN_DESCRIPTION_`,type:`String`,default:`"isRenderBodyByFirstOpen"`,required:!1},{name:`key-label`,description:`_A_ACCORDION_PROPS_KEY_LABEL_DESCRIPTION_`,type:`String`,default:`"label"`,required:!1},{name:`loading`,description:`_ALOHA_PROP_LOADING_SKELETON_`,type:`Boolean`,default:`false`,required:!1,since:`3.0.0`},{name:`model-value`,description:`_A_ACCORDION_PROPS_MODEL_VALUE_DESCRIPTION_`,type:`Array`,default:void 0,required:!1},{name:`one-item-always-open`,description:`_A_ACCORDION_PROPS_ONE_ITEM_ALWAYS_OPEN_DESCRIPTION_`,type:`Boolean`,default:`false`,required:!1},{name:`prevent`,description:`_A_ACCORDION_PROPS_PREVENT_DESCRIPTION_`,type:`Boolean`,default:void 0,required:!1},{name:`readonly`,description:`_A_ACCORDION_PROPS_READONLY_DESCRIPTION_`,type:`Boolean`,default:void 0,required:!1},{name:`skeleton`,description:`_ALOHA_PROP_SKELETON_`,type:`Boolean / Object`,default:`false`,required:!1,since:`3.0.0`},{name:`stop`,description:`_A_ACCORDION_PROPS_STOP_DESCRIPTION_`,type:`Boolean`,default:void 0,required:!1},{name:`with-gap`,description:`_A_ACCORDION_PROPS_WITH_GAP_DESCRIPTION_`,type:`Boolean`,default:void 0,required:!1}]}}function le(){return{dataSlots:[{name:`accordionButton`,description:`_A_ACCORDION_SLOTS_ACCORDION_BUTTON_DESCRIPTION_`},{name:`accordionContent`,description:`_A_ACCORDION_SLOTS_ACCORDION_CONTENT_DESCRIPTION_`},{name:`[item.slotButton]`,description:`_A_ACCORDION_SLOTS_SLOT_BUTTON_DESCRIPTION_`},{name:`[item.slotContent]`,description:`_A_ACCORDION_SLOTS_SLOT_CONTENT_DESCRIPTION_`}]}}var ue={name:`PageAccordion`,components:{AlohaPage:e,PageAccordionSkeleton:G,AlohaTableProps:t,ATranslation:_,PageAccordionBasic:E,PageAccordionAlwaysOpen:S,PageAccordionOneItemAlwaysOpen:V,PageAccordionVModel:oe,PageAccordionChildren:j,PageAccordionSlots:X,PageAccordionDisabled:I},setup(){let{pageTitle:e}=se(),{dataProps:t}=ce(),{dataSlots:n}=le(),{dataEvents:r}=$();return{dataEvents:r,dataProps:t,dataSlots:n,pageTitle:e}}};function de(e,t,n,r,i,o){let c=s(`a-translation`),l=s(`page-accordion-basic`),f=s(`page-accordion-always-open`),m=s(`page-accordion-one-item-always-open`),h=s(`page-accordion-v-model`),g=s(`page-accordion-children`),_=s(`page-accordion-slots`),v=s(`page-accordion-disabled`),y=s(`page-accordion-skeleton`),b=s(`aloha-table-props`),x=s(`aloha-table-css-vars`),S=s(`aloha-page`);return u(),a(S,{"page-title":e.pageTitle},{body:p(()=>[d(c,{tag:`p`,html:`_A_ACCORDION_COMPONENT_DESCRIPTION_`}),d(l),d(f),d(m),d(h),d(g),d(_),d(v),d(y),d(b,{data:e.dataProps},null,8,[`data`]),d(b,{"table-label":`Slots`,data:e.dataSlots,columns:[`name`,`description`]},null,8,[`data`]),d(b,{"table-label":`Events`,data:e.dataEvents,columns:[`name`,`type`,`description`]},null,8,[`data`]),d(x,{files:`utils/accordion`})]),_:1},8,[`page-title`])}var fe=m(ue,[[`render`,de]]);export{fe as default};