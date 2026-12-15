import{t as e}from"./chunk.AlohaPage.CEsK_Idy.js";import{t}from"./chunk.AlohaTableProps.BwWfUSZn.js";import{t as n}from"./chunk.AlohaTableTranslate.B5R_YjqN.js";import{t as r}from"./chunk.AlohaTranslationVisibilityExample.2w5ev6xQ.js";import{$t as i,Kt as a,Mn as o,Qt as s,Sn as c,Tn as l,Xt as u,Yt as d,Zt as f,mn as p,nn as m,vn as h}from"./chunk.vendor.BtQAk4eC.js";import{t as g}from"./chunk.AlohaExample.CvNnoriR.js";import{G as _,o as v}from"./chunk.AFieldset.zgLIqhVb.js";import{t as y}from"./chunk._plugin-vue_export-helper.BDNMzG2s.js";import{t as b}from"./chunk.AButton.Zqif4C8n.js";import{l as x,t as S}from"./chunk.ATranslation.BS_RhtrQ.js";function C(){return{codeHtml:`<a-date-input
  v-model="model"
  label="_A_DATE_INPUT_EXAMPLE_BIRTHDAY_"
  help-text="_A_DATE_INPUT_EXAMPLE_BIRTHDAY_HELP_"
  max="2025-12-31"
/>
<pre>{{ model }}</pre>`}}function w(){return{codeJs:`import {
  ref,
} from "vue";

import {
  ADateInput,
} from "aloha-vue";

export default {
  components: {
    ADateInput,
  },
  setup() {
    const model = ref("1990-05-17");

    return {
      model,
    };
  },
};`}}var T={name:`PageDateInputBasic`,components:{ADateInput:_,AlohaExample:g},setup(){let{codeHtml:e}=C(),{codeJs:t}=w();return{codeHtml:e,codeJs:t,model:l(`1990-05-17`)}}},E={class:`a_mt_3`};function D(e,t,n,r,i,a){let s=h(`a-date-input`),l=h(`aloha-example`);return p(),f(l,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_BASIC_USAGE_`,description:`_A_DATE_INPUT_BASIC_DESCRIPTION_`},{default:c(()=>[m(s,{modelValue:e.model,"onUpdate:modelValue":t[0]||=t=>e.model=t,label:`_A_DATE_INPUT_EXAMPLE_BIRTHDAY_`,"help-text":`_A_DATE_INPUT_EXAMPLE_BIRTHDAY_HELP_`,max:`2025-12-31`},null,8,[`modelValue`]),u(`pre`,E,o(e.model),1)]),_:1},8,[`code-html`,`code-js`])}var O=y(T,[[`render`,D]]);function k(){return{codeHtml:`<a-date-input
  v-model="model"
  range
  label="_A_DATE_INPUT_EXAMPLE_STAY_"
  :months="2"
  :min-days="1"
  :max-days="14"
  show-today
  show-week-numbers
/>
<pre>{{ model }}</pre>`}}function A(){return{codeJs:`import {
  ref,
} from "vue";

import {
  ADateInput,
} from "aloha-vue";

export default {
  components: {
    ADateInput,
  },
  setup() {
    const model = ref(null);

    return {
      model,
    };
  },
};`}}var j={name:`PageDateInputBooking`,components:{ADateInput:_,AlohaExample:g},setup(){let{codeHtml:e}=k(),{codeJs:t}=A();return{codeHtml:e,codeJs:t,model:l(null)}}},M={class:`a_mt_3`};function N(e,t,n,r,i,a){let s=h(`a-date-input`),l=h(`aloha-example`);return p(),f(l,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_DATE_INPUT_BOOKING_HEADER_`,description:`_A_DATE_INPUT_BOOKING_DESCRIPTION_`},{default:c(()=>[m(s,{modelValue:e.model,"onUpdate:modelValue":t[0]||=t=>e.model=t,range:``,label:`_A_DATE_INPUT_EXAMPLE_STAY_`,months:2,"min-days":1,"max-days":14,"show-today":``,"show-week-numbers":``},null,8,[`modelValue`]),u(`pre`,M,o(e.model),1)]),_:1},8,[`code-html`,`code-js`])}var P=y(j,[[`render`,N]]);function ee(){return{codeHtml:`<a-date-input
  ref="dateInputRef"
  v-model="model"
  label="_A_DATE_INPUT_EXAMPLE_BIRTHDAY_"
  @open="onOpen"
  @close="onClose"
/>
<a-button
  class="a_btn a_btn_outline_primary"
  text="_A_DATE_INPUT_EXAMPLE_OPEN_CALENDAR_"
  @click="openCalendar"
/>
<pre>{{ events }}</pre>`}}function te(){return{codeJs:`import {
  ref,
} from "vue";

import {
  AButton,
  ADateInput,
} from "aloha-vue";

export default {
  components: {
    AButton,
    ADateInput,
  },
  setup() {
    const dateInputRef = ref(undefined);
    const model = ref(null);
    const events = ref([]);

    const onOpen = ({ index }) => events.value.push(\`open \${ index }\`);
    const onClose = ({ index }) => events.value.push(\`close \${ index }\`);
    // the method open() of the component; the focus goes into the calendar
    const openCalendar = () => dateInputRef.value.open();

    return {
      dateInputRef,
      events,
      model,
      onClose,
      onOpen,
      openCalendar,
    };
  },
};`}}var F={name:`PageDateInputEvents`,components:{AButton:b,ADateInput:_,AlohaExample:g},setup(){let{codeHtml:e}=ee(),{codeJs:t}=te(),n=l(void 0),r=l(null),i=l([]);return{codeHtml:e,codeJs:t,dateInputRef:n,events:i,model:r,onClose:({index:e})=>i.value.push(`close ${e}`),onOpen:({index:e})=>i.value.push(`open ${e}`),openCalendar:()=>n.value.open()}}},I={class:`a_mt_3`};function L(e,t,n,r,i,a){let s=h(`a-date-input`),l=h(`a-button`),d=h(`aloha-example`);return p(),f(d,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_DATE_INPUT_EVENTS_HEADER_`,description:`_A_DATE_INPUT_EVENTS_DESCRIPTION_`},{default:c(()=>[m(s,{ref:`dateInputRef`,modelValue:e.model,"onUpdate:modelValue":t[0]||=t=>e.model=t,label:`_A_DATE_INPUT_EXAMPLE_BIRTHDAY_`,onOpen:e.onOpen,onClose:e.onClose},null,8,[`modelValue`,`onOpen`,`onClose`]),m(l,{class:`a_mt_3 a_btn a_btn_outline_primary`,text:`_A_DATE_INPUT_EXAMPLE_OPEN_CALENDAR_`,onClick:e.openCalendar},null,8,[`onClick`]),u(`pre`,I,o(e.events),1)]),_:1},8,[`code-html`,`code-js`])}var R=y(F,[[`render`,L]]);function z(){return{codeHtml:`<a-date-input
  v-model="model"
  label="_A_DATE_INPUT_EXAMPLE_DELIVERY_"
>
  <template v-slot:footer>
    <a-translation
      class="a_mb_0 a_mr_auto"
      tag="p"
      text="_A_DATE_INPUT_EXAMPLE_FOOTER_TEXT_"
    />
  </template>
</a-date-input>
<pre>{{ model }}</pre>`}}function B(){return{codeJs:`import {
  ref,
} from "vue";

import {
  ADateInput,
  ATranslation,
} from "aloha-vue";

export default {
  components: {
    ADateInput,
    ATranslation,
  },
  setup() {
    const model = ref(null);

    return {
      model,
    };
  },
};`}}var V={name:`PageDateInputFooter`,components:{ADateInput:_,ATranslation:S,AlohaExample:g},setup(){let{codeHtml:e}=z(),{codeJs:t}=B();return{codeHtml:e,codeJs:t,model:l(null)}}},H={class:`a_mt_3`};function U(e,t,n,r,i,a){let s=h(`a-translation`),l=h(`a-date-input`),d=h(`aloha-example`);return p(),f(d,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_DATE_INPUT_FOOTER_HEADER_`,description:`_A_DATE_INPUT_FOOTER_DESCRIPTION_`},{default:c(()=>[m(l,{modelValue:e.model,"onUpdate:modelValue":t[0]||=t=>e.model=t,label:`_A_DATE_INPUT_EXAMPLE_DELIVERY_`},{footer:c(()=>[m(s,{class:`a_mb_0 a_mr_auto`,tag:`p`,text:`_A_DATE_INPUT_EXAMPLE_FOOTER_TEXT_`})]),_:1},8,[`modelValue`]),u(`pre`,H,o(e.model),1)]),_:1},8,[`code-html`,`code-js`])}var W=y(V,[[`render`,U]]);function G(){return{codeHtml:`<a-form
  v-model="model"
  :data="dataForm"
/>
<pre>{{ model }}</pre>`}}function K(){return{codeJs:`import {
  ref,
} from "vue";

import {
  AForm,
} from "aloha-vue";

export default {
  components: {
    AForm,
  },
  setup() {
    const dataForm = [
      {
        type: "text",
        id: "title",
        label: "_A_FORM_EXAMPLE_TITLE_",
      },
      {
        type: "dateInput",
        id: "period",
        label: "_A_DATE_INPUT_EXAMPLE_TRAVEL_",
        range: true,
        required: true,
      },
    ];
    const model = ref({
      title: "Aloha",
      period: null,
    });

    return {
      dataForm,
      model,
    };
  },
};`}}var q={name:`PageDateInputForm`,components:{AForm:v,AlohaExample:g},setup(){let{codeHtml:e}=G(),{codeJs:t}=K();return{codeHtml:e,codeJs:t,dataForm:[{type:`text`,id:`title`,label:`_A_FORM_EXAMPLE_TITLE_`},{type:`dateInput`,id:`period`,label:`_A_DATE_INPUT_EXAMPLE_TRAVEL_`,range:!0,required:!0}],model:l({title:`Aloha`,period:null})}}},J={class:`a_mt_3`};function Y(e,t,n,r,i,a){let s=h(`a-form`),l=h(`aloha-example`);return p(),f(l,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_DATE_INPUT_FORM_HEADER_`,description:`_A_DATE_INPUT_FORM_DESCRIPTION_`},{default:c(()=>[m(s,{modelValue:e.model,"onUpdate:modelValue":t[0]||=t=>e.model=t,data:e.dataForm},null,8,[`modelValue`,`data`]),u(`pre`,J,o(e.model),1)]),_:1},8,[`code-html`,`code-js`])}var X=y(q,[[`render`,Y]]);function Z(){return{codeHtml:`<a-date-input
  v-model="model"
  inline
  range
  label="_A_DATE_INPUT_EXAMPLE_TRAVEL_"
/>
<pre>{{ model }}</pre>`}}function Q(){return{codeJs:`import {
  ref,
} from "vue";

import {
  ADateInput,
} from "aloha-vue";

export default {
  components: {
    ADateInput,
  },
  setup() {
    const model = ref(null);

    return {
      model,
    };
  },
};`}}var ne={name:`PageDateInputInline`,components:{ADateInput:_,AlohaExample:g},setup(){let{codeHtml:e}=Z(),{codeJs:t}=Q();return{codeHtml:e,codeJs:t,model:l(null)}}},re={class:`a_mt_3`};function ie(e,t,n,r,i,a){let s=h(`a-date-input`),l=h(`aloha-example`);return p(),f(l,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_DATE_INPUT_INLINE_HEADER_`,description:`_A_DATE_INPUT_INLINE_DESCRIPTION_`},{default:c(()=>[m(s,{modelValue:e.model,"onUpdate:modelValue":t[0]||=t=>e.model=t,inline:``,range:``,label:`_A_DATE_INPUT_EXAMPLE_TRAVEL_`},null,8,[`modelValue`]),u(`pre`,re,o(e.model),1)]),_:1},8,[`code-html`,`code-js`])}var ae=y(ne,[[`render`,ie]]);function oe(){return{codeHtml:`<a-date-input
  v-model="model"
  label-position="float"
  label="_A_DATE_INPUT_EXAMPLE_FLOAT_"
/>
<a-date-input
  v-model="model"
  label-position="inset"
  label="_A_DATE_INPUT_EXAMPLE_INSET_"
/>
<a-date-input
  v-model="model"
  label-position="top"
  label="_A_DATE_INPUT_EXAMPLE_TOP_"
/>`}}function se(){return{codeJs:`import {
  ref,
} from "vue";

import {
  ADateInput,
} from "aloha-vue";

export default {
  components: {
    ADateInput,
  },
  setup() {
    const model = ref(null);

    return {
      model,
    };
  },
};`}}var ce={name:`PageDateInputLabelPosition`,components:{ADateInput:_,AlohaExample:g},setup(){let{codeHtml:e}=oe(),{codeJs:t}=se();return{codeHtml:e,codeJs:t,model:l(null)}}};function le(e,t,n,r,i,a){let o=h(`a-date-input`),s=h(`aloha-example`);return p(),f(s,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_DATE_INPUT_LABEL_HEADER_`,description:`_A_DATE_INPUT_LABEL_DESCRIPTION_`},{default:c(()=>[m(o,{modelValue:e.model,"onUpdate:modelValue":t[0]||=t=>e.model=t,"label-position":`float`,label:`_A_DATE_INPUT_EXAMPLE_FLOAT_`},null,8,[`modelValue`]),m(o,{class:`a_mt_4`,modelValue:e.model,"onUpdate:modelValue":t[1]||=t=>e.model=t,"label-position":`inset`,label:`_A_DATE_INPUT_EXAMPLE_INSET_`},null,8,[`modelValue`]),m(o,{class:`a_mt_4`,modelValue:e.model,"onUpdate:modelValue":t[2]||=t=>e.model=t,"label-position":`top`,label:`_A_DATE_INPUT_EXAMPLE_TOP_`},null,8,[`modelValue`])]),_:1},8,[`code-html`,`code-js`])}var ue=y(ce,[[`render`,le]]);function de(){return{codeHtml:`<a-date-input
  v-model="model"
  label="_A_DATE_INPUT_EXAMPLE_DELIVERY_"
  :min="min"
  :max="max"
  :is-date-disabled="isWeekend"
/>
<pre>{{ model }}</pre>`}}function fe(){return{codeJs:`import {
  ref,
} from "vue";

import {
  ADateInput,
} from "aloha-vue";

export default {
  components: {
    ADateInput,
  },
  setup() {
    const model = ref(null);
    const TODAY = new Date();
    const toIso = date => \`\${ date.getFullYear() }-\${ \`\${ date.getMonth() + 1 }\`.padStart(2, "0") }-\${ \`\${ date.getDate() }\`.padStart(2, "0") }\`;
    const min = toIso(TODAY);
    const max = toIso(new Date(TODAY.getFullYear(), TODAY.getMonth() + 2, TODAY.getDate()));
    // the model is "YYYY-MM-DD"; new Date(year, month - 1, day) gives the day of the week without time zone shifts
    const isWeekend = iso => {
      const [YEAR, MONTH, DAY] = iso.split("-").map(Number);
      const WEEKDAY = new Date(YEAR, MONTH - 1, DAY).getDay();
      return WEEKDAY === 0 || WEEKDAY === 6;
    };

    return {
      isWeekend,
      max,
      min,
      model,
    };
  },
};`}}var pe={name:`PageDateInputLimits`,components:{ADateInput:_,AlohaExample:g},setup(){let{codeHtml:e}=de(),{codeJs:t}=fe(),n=l(null),r=new Date,i=e=>`${e.getFullYear()}-${`${e.getMonth()+1}`.padStart(2,`0`)}-${`${e.getDate()}`.padStart(2,`0`)}`,a=i(r);return{codeHtml:e,codeJs:t,isWeekend:e=>{let[t,n,r]=e.split(`-`).map(Number),i=new Date(t,n-1,r).getDay();return i===0||i===6},max:i(new Date(r.getFullYear(),r.getMonth()+2,r.getDate())),min:a,model:n}}},me={class:`a_mt_3`};function he(e,t,n,r,i,a){let s=h(`a-date-input`),l=h(`aloha-example`);return p(),f(l,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_DATE_INPUT_LIMITS_HEADER_`,description:`_A_DATE_INPUT_LIMITS_DESCRIPTION_`},{default:c(()=>[m(s,{modelValue:e.model,"onUpdate:modelValue":t[0]||=t=>e.model=t,label:`_A_DATE_INPUT_EXAMPLE_DELIVERY_`,min:e.min,max:e.max,"is-date-disabled":e.isWeekend},null,8,[`modelValue`,`min`,`max`,`is-date-disabled`]),u(`pre`,me,o(e.model),1)]),_:1},8,[`code-html`,`code-js`])}var ge=y(pe,[[`render`,he]]);function _e(){return{codeHtml:`<a-date-input
  v-model="modelUtc"
  mode="datetime"
  utc
  label="_A_DATE_INPUT_EXAMPLE_UTC_"
/>
<pre>{{ modelUtc }}</pre>
<a-date-input
  v-model="modelTokens"
  model-format="DD.MM.YYYY"
  label="_A_DATE_INPUT_EXAMPLE_TOKENS_"
/>
<pre>{{ modelTokens }}</pre>
<a-date-input
  v-model="modelTimestamp"
  mode="datetime"
  model-format="timestamp"
  label="_A_DATE_INPUT_EXAMPLE_TIMESTAMP_"
/>
<pre>{{ modelTimestamp }}</pre>`}}function ve(){return{codeJs:`import {
  ref,
} from "vue";

import {
  ADateInput,
} from "aloha-vue";

export default {
  components: {
    ADateInput,
  },
  setup() {
    const modelUtc = ref("2025-03-05T13:30:00Z");
    const modelTokens = ref("05.03.2025");
    const modelTimestamp = ref(Date.now());

    return {
      modelTimestamp,
      modelTokens,
      modelUtc,
    };
  },
};`}}var ye={name:`PageDateInputModelFormat`,components:{ADateInput:_,AlohaExample:g},setup(){let{codeHtml:e}=_e(),{codeJs:t}=ve(),n=l(`2025-03-05T13:30:00Z`),r=l(`05.03.2025`);return{codeHtml:e,codeJs:t,modelTimestamp:l(Date.now()),modelTokens:r,modelUtc:n}}},be={class:`a_mt_3`},xe={class:`a_mt_3`},Se={class:`a_mt_3`};function Ce(e,t,n,r,i,a){let s=h(`a-date-input`),l=h(`aloha-example`);return p(),f(l,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_DATE_INPUT_MODEL_FORMAT_HEADER_`,description:`_A_DATE_INPUT_MODEL_FORMAT_DESCRIPTION_`},{default:c(()=>[m(s,{modelValue:e.modelUtc,"onUpdate:modelValue":t[0]||=t=>e.modelUtc=t,mode:`datetime`,utc:``,label:`_A_DATE_INPUT_EXAMPLE_UTC_`},null,8,[`modelValue`]),u(`pre`,be,o(e.modelUtc),1),m(s,{class:`a_mt_4`,modelValue:e.modelTokens,"onUpdate:modelValue":t[1]||=t=>e.modelTokens=t,"model-format":`DD.MM.YYYY`,label:`_A_DATE_INPUT_EXAMPLE_TOKENS_`},null,8,[`modelValue`]),u(`pre`,xe,o(e.modelTokens),1),m(s,{class:`a_mt_4`,modelValue:e.modelTimestamp,"onUpdate:modelValue":t[2]||=t=>e.modelTimestamp=t,mode:`datetime`,"model-format":`timestamp`,label:`_A_DATE_INPUT_EXAMPLE_TIMESTAMP_`},null,8,[`modelValue`]),u(`pre`,Se,o(e.modelTimestamp),1)]),_:1},8,[`code-html`,`code-js`])}var we=y(ye,[[`render`,Ce]]);function Te(){return{codeHtml:`<a-date-input
  v-model="modelMonth"
  mode="month"
  label="_A_DATE_INPUT_EXAMPLE_BILLING_MONTH_"
/>
<pre>{{ modelMonth }}</pre>
<a-date-input
  v-model="modelYear"
  mode="year"
  label="_A_DATE_INPUT_EXAMPLE_CONSTRUCTION_YEAR_"
  max="2030"
/>
<pre>{{ modelYear }}</pre>`}}function Ee(){return{codeJs:`import {
  ref,
} from "vue";

import {
  ADateInput,
} from "aloha-vue";

export default {
  components: {
    ADateInput,
  },
  setup() {
    const modelMonth = ref("2025-03");
    const modelYear = ref("1998");

    return {
      modelMonth,
      modelYear,
    };
  },
};`}}var De={name:`PageDateInputMonth`,components:{ADateInput:_,AlohaExample:g},setup(){let{codeHtml:e}=Te(),{codeJs:t}=Ee();return{codeHtml:e,codeJs:t,modelMonth:l(`2025-03`),modelYear:l(`1998`)}}},Oe={class:`a_mt_3`},ke={class:`a_mt_3`};function Ae(e,t,n,r,i,a){let s=h(`a-date-input`),l=h(`aloha-example`);return p(),f(l,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_DATE_INPUT_MONTH_HEADER_`,description:`_A_DATE_INPUT_MONTH_DESCRIPTION_`},{default:c(()=>[m(s,{modelValue:e.modelMonth,"onUpdate:modelValue":t[0]||=t=>e.modelMonth=t,mode:`month`,label:`_A_DATE_INPUT_EXAMPLE_BILLING_MONTH_`},null,8,[`modelValue`]),u(`pre`,Oe,o(e.modelMonth),1),m(s,{class:`a_mt_4`,modelValue:e.modelYear,"onUpdate:modelValue":t[1]||=t=>e.modelYear=t,mode:`year`,label:`_A_DATE_INPUT_EXAMPLE_CONSTRUCTION_YEAR_`,max:`2030`},null,8,[`modelValue`]),u(`pre`,ke,o(e.modelYear),1)]),_:1},8,[`code-html`,`code-js`])}var je=y(De,[[`render`,Ae]]);function Me(){return{codeHtml:`<a-date-input
  v-model="model"
  mode="quarter"
  range
  label="_A_DATE_INPUT_EXAMPLE_QUARTER_"
/>
<pre>{{ model }}</pre>`}}function Ne(){return{codeJs:`import {
  ref,
} from "vue";

import {
  ADateInput,
} from "aloha-vue";

export default {
  components: {
    ADateInput,
  },
  setup() {
    const model = ref(["2025-Q1", "2025-Q2"]);

    return {
      model,
    };
  },
};`}}var Pe={name:`PageDateInputQuarter`,components:{ADateInput:_,AlohaExample:g},setup(){let{codeHtml:e}=Me(),{codeJs:t}=Ne();return{codeHtml:e,codeJs:t,model:l([`2025-Q1`,`2025-Q2`])}}},Fe={class:`a_mt_3`};function Ie(e,t,n,r,i,a){let s=h(`a-date-input`),l=h(`aloha-example`);return p(),f(l,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_DATE_INPUT_QUARTER_HEADER_`,description:`_A_DATE_INPUT_QUARTER_DESCRIPTION_`},{default:c(()=>[m(s,{modelValue:e.model,"onUpdate:modelValue":t[0]||=t=>e.model=t,mode:`quarter`,range:``,label:`_A_DATE_INPUT_EXAMPLE_QUARTER_`},null,8,[`modelValue`]),u(`pre`,Fe,o(e.model),1)]),_:1},8,[`code-html`,`code-js`])}var Le=y(Pe,[[`render`,Ie]]);function Re(){return{codeHtml:`<a-date-input
  v-model="modelRange"
  range
  label="_A_DATE_INPUT_EXAMPLE_TRAVEL_"
/>
<pre>{{ modelRange }}</pre>
<a-date-input
  v-model="modelRangeDatetime"
  range
  mode="datetime"
  label="_A_DATE_INPUT_EXAMPLE_EVENT_"
  :default-time="['00:00', '23:59']"
/>
<pre>{{ modelRangeDatetime }}</pre>`}}function ze(){return{codeJs:`import {
  ref,
} from "vue";

import {
  ADateInput,
} from "aloha-vue";

export default {
  components: {
    ADateInput,
  },
  setup() {
    const modelRange = ref(["2025-07-01", "2025-07-14"]);
    const modelRangeDatetime = ref(null);

    return {
      modelRange,
      modelRangeDatetime,
    };
  },
};`}}var Be={name:`PageDateInputRange`,components:{ADateInput:_,AlohaExample:g},setup(){let{codeHtml:e}=Re(),{codeJs:t}=ze();return{codeHtml:e,codeJs:t,modelRange:l([`2025-07-01`,`2025-07-14`]),modelRangeDatetime:l(null)}}},Ve={class:`a_mt_3`},He={class:`a_mt_3`};function Ue(e,t,n,r,i,a){let s=h(`a-date-input`),l=h(`aloha-example`);return p(),f(l,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_DATE_INPUT_RANGE_HEADER_`,description:`_A_DATE_INPUT_RANGE_DESCRIPTION_`},{default:c(()=>[m(s,{modelValue:e.modelRange,"onUpdate:modelValue":t[0]||=t=>e.modelRange=t,range:``,label:`_A_DATE_INPUT_EXAMPLE_TRAVEL_`},null,8,[`modelValue`]),u(`pre`,Ve,o(e.modelRange),1),m(s,{class:`a_mt_4`,modelValue:e.modelRangeDatetime,"onUpdate:modelValue":t[1]||=t=>e.modelRangeDatetime=t,range:``,mode:`datetime`,label:`_A_DATE_INPUT_EXAMPLE_EVENT_`,"default-time":[`00:00`,`23:59`]},null,8,[`modelValue`]),u(`pre`,He,o(e.modelRangeDatetime),1)]),_:1},8,[`code-html`,`code-js`])}var We=y(Be,[[`render`,Ue]]);function Ge(){return{codeHtml:`<a-date-input
  v-model="model"
  range
  clearable
  label="_A_DATE_INPUT_EXAMPLE_REPORT_PERIOD_"
  :shortcuts="shortcuts"
/>
<pre>{{ model }}</pre>`}}function Ke(){return{codeJs:`import {
  ref,
} from "vue";

import {
  ADateInput,
} from "aloha-vue";

export default {
  components: {
    ADateInput,
  },
  setup() {
    const toIso = date => \`\${ date.getFullYear() }-\${ \`\${ date.getMonth() + 1 }\`.padStart(2, "0") }-\${ \`\${ date.getDate() }\`.padStart(2, "0") }\`;
    // functions: the dates are calculated when the button is clicked
    const shortcuts = [
      {
        label: "_A_DATE_INPUT_EXAMPLE_LAST_7_DAYS_",
        value: () => {
          const TODAY = new Date();
          return [toIso(new Date(TODAY.getFullYear(), TODAY.getMonth(), TODAY.getDate() - 6)), toIso(TODAY)];
        },
      },
      {
        label: "_A_DATE_INPUT_EXAMPLE_THIS_MONTH_",
        value: () => {
          const TODAY = new Date();
          return [toIso(new Date(TODAY.getFullYear(), TODAY.getMonth(), 1)), toIso(new Date(TODAY.getFullYear(), TODAY.getMonth() + 1, 0))];
        },
      },
      {
        label: "_A_DATE_INPUT_EXAMPLE_LAST_MONTH_",
        value: () => {
          const TODAY = new Date();
          return [toIso(new Date(TODAY.getFullYear(), TODAY.getMonth() - 1, 1)), toIso(new Date(TODAY.getFullYear(), TODAY.getMonth(), 0))];
        },
      },
    ];
    const model = ref(null);

    return {
      model,
      shortcuts,
    };
  },
};`}}var qe={name:`PageDateInputShortcuts`,components:{ADateInput:_,AlohaExample:g},setup(){let{codeHtml:e}=Ge(),{codeJs:t}=Ke(),n=e=>`${e.getFullYear()}-${`${e.getMonth()+1}`.padStart(2,`0`)}-${`${e.getDate()}`.padStart(2,`0`)}`;return{codeHtml:e,codeJs:t,model:l(null),shortcuts:[{label:`_A_DATE_INPUT_EXAMPLE_LAST_7_DAYS_`,value:()=>{let e=new Date;return[n(new Date(e.getFullYear(),e.getMonth(),e.getDate()-6)),n(e)]}},{label:`_A_DATE_INPUT_EXAMPLE_THIS_MONTH_`,value:()=>{let e=new Date;return[n(new Date(e.getFullYear(),e.getMonth(),1)),n(new Date(e.getFullYear(),e.getMonth()+1,0))]}},{label:`_A_DATE_INPUT_EXAMPLE_LAST_MONTH_`,value:()=>{let e=new Date;return[n(new Date(e.getFullYear(),e.getMonth()-1,1)),n(new Date(e.getFullYear(),e.getMonth(),0))]}}]}}},Je={class:`a_mt_3`};function Ye(e,t,n,r,i,a){let s=h(`a-date-input`),l=h(`aloha-example`);return p(),f(l,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_DATE_INPUT_SHORTCUTS_HEADER_`,description:`_A_DATE_INPUT_SHORTCUTS_DESCRIPTION_`},{default:c(()=>[m(s,{modelValue:e.model,"onUpdate:modelValue":t[0]||=t=>e.model=t,range:``,clearable:``,label:`_A_DATE_INPUT_EXAMPLE_REPORT_PERIOD_`,shortcuts:e.shortcuts},null,8,[`modelValue`,`shortcuts`]),u(`pre`,Je,o(e.model),1)]),_:1},8,[`code-html`,`code-js`])}var Xe=y(qe,[[`render`,Ye]]);function Ze(){return{codeHtml:`<a-date-input
  v-model="model"
  label="_A_DATE_INPUT_EXAMPLE_VACATION_"
>
  <template v-slot:day="{ date }">
    <template v-if="holidays.includes(date)">
      <!-- a mark for the eyes and a text for screen readers -->
      <span class="a_color_danger" aria-hidden="true">•</span>
      <a-translation class="a_sr_only" tag="span" text="_A_DATE_INPUT_EXAMPLE_HOLIDAY_" />
    </template>
  </template>
</a-date-input>
<pre>{{ model }}</pre>`}}function Qe(){return{codeJs:`import {
  ref,
} from "vue";

import {
  ADateInput,
  ATranslation,
} from "aloha-vue";

export default {
  components: {
    ADateInput,
    ATranslation,
  },
  setup() {
    const YEAR = new Date().getFullYear();
    const holidays = [\`\${ YEAR }-12-24\`, \`\${ YEAR }-12-25\`, \`\${ YEAR }-12-26\`, \`\${ YEAR }-12-31\`];
    const model = ref(\`\${ YEAR }-12-01\`);

    return {
      holidays,
      model,
    };
  },
};`}}var $e={name:`PageDateInputSlot`,components:{ADateInput:_,ATranslation:S,AlohaExample:g},setup(){let{codeHtml:e}=Ze(),{codeJs:t}=Qe(),n=new Date().getFullYear();return{codeHtml:e,codeJs:t,holidays:[`${n}-12-24`,`${n}-12-25`,`${n}-12-26`,`${n}-12-31`],model:l(`${n}-12-01`)}}},et={class:`a_mt_3`};function tt(e,t,n,r,l,d){let g=h(`a-translation`),_=h(`a-date-input`),v=h(`aloha-example`);return p(),f(v,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_DATE_INPUT_SLOT_HEADER_`,description:`_A_DATE_INPUT_SLOT_DESCRIPTION_`},{default:c(()=>[m(_,{modelValue:e.model,"onUpdate:modelValue":t[0]||=t=>e.model=t,label:`_A_DATE_INPUT_EXAMPLE_VACATION_`},{day:c(({date:n})=>[e.holidays.includes(n)?(p(),i(a,{key:0},[t[1]||=u(`span`,{class:`a_color_danger`,"aria-hidden":`true`},`•`,-1),m(g,{class:`a_sr_only`,tag:`span`,text:`_A_DATE_INPUT_EXAMPLE_HOLIDAY_`})],64)):s(``,!0)]),_:1},8,[`modelValue`]),u(`pre`,et,o(e.model),1)]),_:1},8,[`code-html`,`code-js`])}var nt=y($e,[[`render`,tt]]);function rt(){return{codeHtml:`<a-date-input
  v-model="modelDatetime"
  mode="datetime"
  label="_A_DATE_INPUT_EXAMPLE_APPOINTMENT_"
/>
<pre>{{ modelDatetime }}</pre>
<a-date-input
  v-model="modelTime"
  mode="time"
  label="_A_DATE_INPUT_EXAMPLE_START_TIME_"
/>
<pre>{{ modelTime }}</pre>`}}function it(){return{codeJs:`import {
  ref,
} from "vue";

import {
  ADateInput,
} from "aloha-vue";

export default {
  components: {
    ADateInput,
  },
  setup() {
    const modelDatetime = ref("2025-03-05T14:30");
    const modelTime = ref("09:00");

    return {
      modelDatetime,
      modelTime,
    };
  },
};`}}var at={name:`PageDateInputTime`,components:{ADateInput:_,AlohaExample:g},setup(){let{codeHtml:e}=rt(),{codeJs:t}=it();return{codeHtml:e,codeJs:t,modelDatetime:l(`2025-03-05T14:30`),modelTime:l(`09:00`)}}},ot={class:`a_mt_3`},st={class:`a_mt_3`};function ct(e,t,n,r,i,a){let s=h(`a-date-input`),l=h(`aloha-example`);return p(),f(l,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_DATE_INPUT_TIME_HEADER_`,description:`_A_DATE_INPUT_TIME_DESCRIPTION_`},{default:c(()=>[m(s,{modelValue:e.modelDatetime,"onUpdate:modelValue":t[0]||=t=>e.modelDatetime=t,mode:`datetime`,label:`_A_DATE_INPUT_EXAMPLE_APPOINTMENT_`},null,8,[`modelValue`]),u(`pre`,ot,o(e.modelDatetime),1),m(s,{class:`a_mt_4`,modelValue:e.modelTime,"onUpdate:modelValue":t[1]||=t=>e.modelTime=t,mode:`time`,label:`_A_DATE_INPUT_EXAMPLE_START_TIME_`},null,8,[`modelValue`]),u(`pre`,st,o(e.modelTime),1)]),_:1},8,[`code-html`,`code-js`])}var lt=y(at,[[`render`,ct]]);function ut(){return{codeHtml:`<a-date-input
  v-model="modelAppointment"
  mode="datetime"
  label="_A_DATE_INPUT_EXAMPLE_APPOINTMENT_"
  :minute-step="15"
  min-time="08:00"
  max-time="18:00"
/>
<pre>{{ modelAppointment }}</pre>
<a-date-input
  v-model="modelMeasurement"
  mode="time"
  with-seconds
  label="_A_DATE_INPUT_EXAMPLE_MEASUREMENT_"
/>
<pre>{{ modelMeasurement }}</pre>`}}function dt(){return{codeJs:`import {
  ref,
} from "vue";

import {
  ADateInput,
} from "aloha-vue";

export default {
  components: {
    ADateInput,
  },
  setup() {
    const modelAppointment = ref("2025-03-05T09:30");
    const modelMeasurement = ref("14:30:15");

    return {
      modelAppointment,
      modelMeasurement,
    };
  },
};`}}var ft={name:`PageDateInputTimeRules`,components:{ADateInput:_,AlohaExample:g},setup(){let{codeHtml:e}=ut(),{codeJs:t}=dt();return{codeHtml:e,codeJs:t,modelAppointment:l(`2025-03-05T09:30`),modelMeasurement:l(`14:30:15`)}}},pt={class:`a_mt_3`},mt={class:`a_mt_3`};function ht(e,t,n,r,i,a){let s=h(`a-date-input`),l=h(`aloha-example`);return p(),f(l,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_DATE_INPUT_TIME_RULES_HEADER_`,description:`_A_DATE_INPUT_TIME_RULES_DESCRIPTION_`},{default:c(()=>[m(s,{modelValue:e.modelAppointment,"onUpdate:modelValue":t[0]||=t=>e.modelAppointment=t,mode:`datetime`,label:`_A_DATE_INPUT_EXAMPLE_APPOINTMENT_`,"minute-step":15,"min-time":`08:00`,"max-time":`18:00`},null,8,[`modelValue`]),u(`pre`,pt,o(e.modelAppointment),1),m(s,{class:`a_mt_4`,modelValue:e.modelMeasurement,"onUpdate:modelValue":t[1]||=t=>e.modelMeasurement=t,mode:`time`,"with-seconds":``,label:`_A_DATE_INPUT_EXAMPLE_MEASUREMENT_`},null,8,[`modelValue`]),u(`pre`,mt,o(e.modelMeasurement),1)]),_:1},8,[`code-html`,`code-js`])}var gt=y(ft,[[`render`,ht]]);function _t(){return{codeHtml:`<a-date-input
  v-model="model"
  mode="datetime"
  auto-format
  show-time-list
  label="_A_DATE_INPUT_EXAMPLE_PICKUP_"
  :minute-step="30"
  min-time="08:00"
  max-time="18:00"
  :is-time-disabled="isLunch"
/>
<pre>{{ model }}</pre>`}}function vt(){return{codeJs:`import {
  ref,
} from "vue";

import {
  ADateInput,
} from "aloha-vue";

export default {
  components: {
    ADateInput,
  },
  setup() {
    const model = ref(null);
    // time "HH:mm", date "YYYY-MM-DD" or null
    const isLunch = time => time >= "12:00" && time < "13:00";

    return {
      isLunch,
      model,
    };
  },
};`}}var yt={name:`PageDateInputTyping`,components:{ADateInput:_,AlohaExample:g},setup(){let{codeHtml:e}=_t(),{codeJs:t}=vt();return{codeHtml:e,codeJs:t,isLunch:e=>e>=`12:00`&&e<`13:00`,model:l(null)}}},bt={class:`a_mt_3`};function xt(e,t,n,r,i,a){let s=h(`a-date-input`),l=h(`aloha-example`);return p(),f(l,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_DATE_INPUT_TYPING_HEADER_`,description:`_A_DATE_INPUT_TYPING_DESCRIPTION_`},{default:c(()=>[m(s,{modelValue:e.model,"onUpdate:modelValue":t[0]||=t=>e.model=t,mode:`datetime`,"auto-format":``,"show-time-list":``,label:`_A_DATE_INPUT_EXAMPLE_PICKUP_`,"minute-step":30,"min-time":`08:00`,"max-time":`18:00`,"is-time-disabled":e.isLunch},null,8,[`modelValue`,`is-time-disabled`]),u(`pre`,bt,o(e.model),1)]),_:1},8,[`code-html`,`code-js`])}var St=y(yt,[[`render`,xt]]);function Ct(){return{codeHtml:`<a-date-input
  v-model="model"
  mode="week"
  label="_A_DATE_INPUT_EXAMPLE_WEEK_"
  show-today
/>
<pre>{{ model }}</pre>`}}function wt(){return{codeJs:`import {
  ref,
} from "vue";

import {
  ADateInput,
} from "aloha-vue";

export default {
  components: {
    ADateInput,
  },
  setup() {
    const model = ref("2025-W10");

    return {
      model,
    };
  },
};`}}var Tt={name:`PageDateInputWeek`,components:{ADateInput:_,AlohaExample:g},setup(){let{codeHtml:e}=Ct(),{codeJs:t}=wt();return{codeHtml:e,codeJs:t,model:l(`2025-W10`)}}},Et={class:`a_mt_3`};function $(e,t,n,r,i,a){let s=h(`a-date-input`),l=h(`aloha-example`);return p(),f(l,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_DATE_INPUT_WEEK_HEADER_`,description:`_A_DATE_INPUT_WEEK_DESCRIPTION_`},{default:c(()=>[m(s,{modelValue:e.model,"onUpdate:modelValue":t[0]||=t=>e.model=t,mode:`week`,label:`_A_DATE_INPUT_EXAMPLE_WEEK_`,"show-today":``},null,8,[`modelValue`]),u(`pre`,Et,o(e.model),1)]),_:1},8,[`code-html`,`code-js`])}var Dt=y(Tt,[[`render`,$]]);function Ot(){return{dataEvents:[{name:`close`,description:`_A_DATE_INPUT_EVENTS_CLOSE_DESCRIPTION_`,type:`Function`},{name:`open`,description:`_A_DATE_INPUT_EVENTS_OPEN_DESCRIPTION_`,type:`Function`},{name:`update:modelValue`,description:`_A_UI_EVENTS_UPDATE_MODEL_VALUE_DESCRIPTION_`,type:`Function`}]}}function kt(){let e=d(()=>x({placeholder:`_A_DATE_INPUT_COMPONENT_NAME_`}));return{pageTitle:d(()=>`ADateInput${e.value?` (${e.value})`:``}`)}}var At=[[`hide-help-text-without-translation`,`_DOCS_TRANSLATION_HIDE_HELP_PROP_`,`Boolean`,!1],[`hide-label-description-without-translation`,`_DOCS_TRANSLATION_HIDE_DESCRIPTION_PROP_`,`Boolean`,!1],[`always-translate`,`_A_TRANSLATION_PROPS_ALWAYS_TRANSLATE_DESCRIPTION_`,`Boolean`,void 0],[`change`,`_A_UI_PROPS_CHANGE_DESCRIPTION_`,`Function`,`() => {}`],[`dependencies`,`_A_UI_PROPS_DEPENDENCIES_DESCRIPTION_`,`Array / Object`,void 0],[`disabled`,`_A_UI_PROPS_DISABLED_DESCRIPTION_`,`Boolean`,void 0],[`errors`,`_A_UI_PROPS_ERRORS_DESCRIPTION_`,`String / Array`,void 0],[`exclude-render-attributes`,`_A_UI_PROPS_EXCLUDE_RENDER_ATTRIBUTES_DESCRIPTION_`,`Array`,`[]`],[`extra`,`_A_TRANSLATION_PROPS_EXTRA_DESCRIPTION_`,`Object`,void 0],[`help-text`,`_A_UI_PROPS_HELP_TEXT_DESCRIPTION_`,`String`,void 0],[`html-id`,`_A_UI_PROPS_HTML_ID_DESCRIPTION_`,`String`,void 0],[`id`,`_A_UI_PROPS_ID_DESCRIPTION_`,`String / Number`,`uniqueId("a_date_input_")`],[`id-prefix`,`_A_UI_PROPS_ID_PREFIX_DESCRIPTION_`,`String`,void 0],[`input-attributes`,`_A_UI_PROPS_INPUT_ATTRIBUTES_DESCRIPTION_`,`Object`,`{}`],[`input-class`,`_A_UI_PROPS_INPUT_CLASS_DESCRIPTION_`,`String / Object`,void 0],[`is-hide`,`_A_UI_PROPS_IS_HIDE_DESCRIPTION_`,`Boolean`,void 0],[`is-render`,`_A_UI_PROPS_IS_RENDER_DESCRIPTION_`,`Boolean`,`true`],[`label`,`_A_UI_PROPS_LABEL_DESCRIPTION_`,`String / Number`,void 0],[`label-class`,`_A_UI_PROPS_LABEL_CLASS_DESCRIPTION_`,`String / Object`,void 0],[`label-description`,`_A_UI_PROPS_LABEL_DESCRIPTION_DESCRIPTION_`,`String`,void 0],[`label-screen-reader`,`_A_UI_PROPS_LABEL_SCREEN_READER_DESCRIPTION_`,`String / Number`,void 0],[`model-dependencies`,`_A_UI_PROPS_MODEL_DEPENDENCIES_DESCRIPTION_`,`Object`,`{}`],[`model-undefined`,`_A_UI_PROPS_MODEL_UNDEFINED_DESCRIPTION_`,`Array / Object / String`,`null`],[`model-value`,`_A_DATE_INPUT_PROPS_MODEL_VALUE_DESCRIPTION_`,`String / Array / Number / Date`,void 0],[`placeholder`,`_A_UI_PROPS_PLACEHOLDER_DESCRIPTION_`,`String`,void 0],[`readonly`,`_A_UI_PROPS_READONLY_DESCRIPTION_`,`Boolean`,void 0],[`readonly-default`,`_A_UI_PROPS_READONLY_DEFAULT_DESCRIPTION_`,`String`,`""`],[`required`,`_A_UI_PROPS_REQUIRED_DESCRIPTION_`,`Boolean`,`false`]],jt=[[`auto-format`,`_A_DATE_INPUT_PROPS_AUTO_FORMAT_DESCRIPTION_`,`Boolean`,`false`],[`in-body`,`_A_DATE_INPUT_PROPS_IN_BODY_DESCRIPTION_`,`Boolean`,`true`],[`inline`,`_A_DATE_INPUT_PROPS_INLINE_DESCRIPTION_`,`Boolean`,`false`],[`floating-flip`,`_A_GLOBAL_PROPS_FLOATING_FLIP_DESCRIPTION_`,`Object`,`() => ({ use: true })`],[`floating-offset`,`_A_GLOBAL_PROPS_FLOATING_OFFSET_DESCRIPTION_`,`Number / Object`,`4`],[`floating-shift`,`_A_GLOBAL_PROPS_FLOATING_SHIFT_DESCRIPTION_`,`Object`,`() => ({ use: true, limiter: true })`],[`placement`,`_A_GLOBAL_PROPS_PLACEMENT_DESCRIPTION_`,`String`,`"bottom-start"`],[`is-close-by-button-invisible-in-viewport`,`_A_GLOBAL_PROPS_IS_CLOSE_BY_BUTTON_INVISIBLE_IN_VIEWPORT_DESCRIPTION_`,`Boolean`,`true`],[`is-time-disabled`,`_A_DATE_INPUT_PROPS_IS_TIME_DISABLED_DESCRIPTION_`,`Function`,void 0],[`popper-container-id`,`_A_DATE_INPUT_PROPS_POPPER_CONTAINER_ID_DESCRIPTION_`,`String`,`"a_date_input_container"`],[`show-time-list`,`_A_DATE_INPUT_PROPS_SHOW_TIME_LIST_DESCRIPTION_`,`Boolean`,`false`],[`is-label-float`,`_A_UI_PROPS_IS_LABEL_FLOAT_DESCRIPTION_`,`Boolean`,void 0],[`label-position`,`_A_UI_PROPS_LABEL_POSITION_DESCRIPTION_`,`String`,void 0],[`max-days`,`_A_DATE_INPUT_PROPS_MAX_DAYS_DESCRIPTION_`,`Number`,void 0],[`max-time`,`_A_DATE_INPUT_PROPS_MAX_TIME_DESCRIPTION_`,`String`,void 0],[`min-days`,`_A_DATE_INPUT_PROPS_MIN_DAYS_DESCRIPTION_`,`Number`,void 0],[`min-time`,`_A_DATE_INPUT_PROPS_MIN_TIME_DESCRIPTION_`,`String`,void 0],[`minute-step`,`_A_DATE_INPUT_PROPS_MINUTE_STEP_DESCRIPTION_`,`Number`,`1`],[`model-format`,`_A_DATE_INPUT_PROPS_MODEL_FORMAT_DESCRIPTION_`,`String`,`"iso"`],[`months`,`_A_DATE_INPUT_PROPS_MONTHS_DESCRIPTION_`,`Number`,`1`],[`show-today`,`_A_DATE_INPUT_PROPS_SHOW_TODAY_DESCRIPTION_`,`Boolean`,`false`],[`show-week-numbers`,`_A_DATE_INPUT_PROPS_SHOW_WEEK_NUMBERS_DESCRIPTION_`,`Boolean`,`false`],[`utc`,`_A_DATE_INPUT_PROPS_UTC_DESCRIPTION_`,`Boolean`,`false`],[`with-seconds`,`_A_DATE_INPUT_PROPS_WITH_SECONDS_DESCRIPTION_`,`Boolean`,`false`],[`clearable`,`_A_DATE_INPUT_PROPS_CLEARABLE_DESCRIPTION_`,`Boolean`,`false`],[`default-time`,`_A_DATE_INPUT_PROPS_DEFAULT_TIME_DESCRIPTION_`,`String / Array`,void 0],[`first-day-of-week`,`_A_DATE_INPUT_PROPS_FIRST_DAY_OF_WEEK_DESCRIPTION_`,`Number`,void 0],[`is-date-disabled`,`_A_DATE_INPUT_PROPS_IS_DATE_DISABLED_DESCRIPTION_`,`Function`,void 0],[`locale`,`_A_DATE_INPUT_PROPS_LOCALE_DESCRIPTION_`,`String`,void 0],[`max`,`_A_DATE_INPUT_PROPS_MAX_DESCRIPTION_`,`String`,void 0],[`min`,`_A_DATE_INPUT_PROPS_MIN_DESCRIPTION_`,`String`,void 0],[`mode`,`_A_DATE_INPUT_PROPS_MODE_DESCRIPTION_`,`String`,`"date"`],[`range`,`_A_DATE_INPUT_PROPS_RANGE_DESCRIPTION_`,`Boolean`,`false`],[`shortcuts`,`_A_DATE_INPUT_PROPS_SHORTCUTS_DESCRIPTION_`,`Array`,`[]`],[`type`,`_A_DATE_INPUT_PROPS_TYPE_DESCRIPTION_`,`String`,`"dateInput"`]];function Mt(){return{dataMethods:[{name:`close`,description:`_A_DATE_INPUT_METHODS_CLOSE_DESCRIPTION_`},{name:`focus`,description:`_A_DATE_INPUT_METHODS_FOCUS_DESCRIPTION_`},{name:`open`,description:`_A_DATE_INPUT_METHODS_OPEN_DESCRIPTION_`}],dataProps:[...At,...jt].map(([e,t,n,r])=>({name:e,description:t,type:n,default:r,required:!1})).sort((e,t)=>e.name.localeCompare(t.name)),dataTranslate:`_A_DATE_INPUT_CHANGE_DATE_._A_DATE_INPUT_CHOOSE_DATE_._A_DATE_INPUT_CLOSE_._A_DATE_INPUT_DATE_._A_DATE_INPUT_DAY_LETTERS_._A_DATE_INPUT_END_DATE_._A_DATE_INPUT_END_TIME_._A_DATE_INPUT_ERROR_DATE_._A_DATE_INPUT_ERROR_DISABLED_._A_DATE_INPUT_ERROR_MAX_._A_DATE_INPUT_ERROR_MIN_._A_DATE_INPUT_ERROR_RANGE_._A_DATE_INPUT_ERROR_TIME_._A_DATE_INPUT_FORMAT_._A_DATE_INPUT_FROM_._A_DATE_INPUT_KEYBOARD_HINT_._A_DATE_INPUT_MONTH_LETTERS_._A_DATE_INPUT_NEXT_MONTH_._A_DATE_INPUT_NEXT_YEAR_._A_DATE_INPUT_PREV_MONTH_._A_DATE_INPUT_PREV_YEAR_._A_DATE_INPUT_START_DATE_._A_DATE_INPUT_START_TIME_._A_DATE_INPUT_TIME_._A_DATE_INPUT_TIME_LETTERS_._A_DATE_INPUT_TO_._A_DATE_INPUT_YEAR_LETTERS_`.split(`.`)}}function Nt(){return{dataSlots:[{name:`day`,description:`_A_DATE_INPUT_SLOTS_DAY_DESCRIPTION_`},{name:`footer`,description:`_A_DATE_INPUT_SLOTS_FOOTER_DESCRIPTION_`}]}}var Pt={name:`PageDateInput`,components:{AlohaTranslationVisibilityExample:r,AlohaPage:e,AlohaTableProps:t,AlohaTableTranslate:n,ATranslation:S,PageDateInputBasic:O,PageDateInputLimits:ge,PageDateInputTime:lt,PageDateInputMonth:je,PageDateInputRange:We,PageDateInputShortcuts:Xe,PageDateInputSlot:nt,PageDateInputTimeRules:gt,PageDateInputBooking:P,PageDateInputWeek:Dt,PageDateInputModelFormat:we,PageDateInputEvents:R,PageDateInputLabelPosition:ue,PageDateInputTyping:St,PageDateInputInline:ae,PageDateInputQuarter:Le,PageDateInputFooter:W,PageDateInputForm:X},setup(){let{dataEvents:e}=Ot(),{pageTitle:t}=kt(),{dataMethods:n,dataProps:r,dataTranslate:i}=Mt(),{dataSlots:a}=Nt();return{dataEvents:e,dataMethods:n,dataProps:r,dataSlots:a,dataTranslate:i,pageTitle:t}}};function Ft(e,t,n,r,i,a){let o=h(`a-translation`),s=h(`page-date-input-basic`),l=h(`page-date-input-limits`),u=h(`page-date-input-time`),d=h(`page-date-input-range`),g=h(`page-date-input-shortcuts`),_=h(`page-date-input-month`),v=h(`page-date-input-slot`),y=h(`page-date-input-time-rules`),b=h(`page-date-input-booking`),x=h(`page-date-input-week`),S=h(`page-date-input-model-format`),C=h(`page-date-input-events`),w=h(`page-date-input-label-position`),T=h(`page-date-input-typing`),E=h(`page-date-input-inline`),D=h(`page-date-input-quarter`),O=h(`page-date-input-footer`),k=h(`page-date-input-form`),A=h(`aloha-translation-visibility-example`),j=h(`aloha-table-props`),M=h(`aloha-table-translate`),N=h(`aloha-table-css-vars`),P=h(`aloha-page`);return p(),f(P,{"page-title":e.pageTitle},{body:c(()=>[m(o,{tag:`p`,html:`_A_DATE_INPUT_COMPONENT_DESCRIPTION_`}),m(o,{class:`a_mb_4`,tag:`div`,html:`_A_DATE_INPUT_ACCESSIBILITY_DESCRIPTION_`}),m(s),m(l),m(u),m(d),m(g),m(_),m(v),m(y),m(b),m(x),m(S),m(C),m(w),m(T),m(E),m(D),m(O),m(k),m(A,{"component-name":`ADateInput`,"is-field":!0}),m(j,{data:e.dataProps},null,8,[`data`]),m(j,{"table-label":`Events`,data:e.dataEvents,columns:[`name`,`type`,`description`]},null,8,[`data`]),m(j,{"table-label":`Slots`,data:e.dataSlots,columns:[`name`,`description`]},null,8,[`data`]),m(j,{"table-label":`Methods`,data:e.dataMethods,columns:[`name`,`description`]},null,8,[`data`]),m(M,{data:e.dataTranslate},null,8,[`data`]),m(N,{files:`components/ui/ADateInput`})]),_:1},8,[`page-title`])}var It=y(Pt,[[`render`,Ft]]);export{It as default};