import{t as e}from"./chunk.AlohaPage.B_OIPNCx.js";import{t}from"./chunk.AlohaTableProps.DI7Khjm-.js";import{t as n}from"./chunk.AlohaTableTranslate.Cw7BQ6J4.js";import{t as r}from"./chunk.AlohaTranslationVisibilityExample.f31bJ-xg.js";import{An as i,B as a,Jt as o,Xt as s,Yt as c,_n as l,jn as u,n as d,pn as f,r as p,rt as m,t as h,tn as g,wn as _,xn as v,z as y}from"./chunk.vendor.DfDYYihs.js";import{t as b}from"./chunk.AlohaExample.CgeyHRVA.js";import{h as x,o as S}from"./chunk.AFieldset.sUjnRhFC.js";import{t as C}from"./chunk._plugin-vue_export-helper.BDNMzG2s.js";import{l as w,t as T}from"./chunk.ATranslation.D4jANxcB.js";function E(){return{codeHtml:`<a-rate
  v-model="model"
  :allow-half="true"
  :show-score="true"
  label="Your rating"
></a-rate>
<div>model: {{ model }}</div>`}}function D(){return{codeJs:`import {
  ref,
} from "vue";

import {
  ARate,
} from "aloha-vue";

export default {
  name: "PageRateAllowHalf",
  components: {
    ARate,
  },
  setup() {
    const model = ref(3.5);

    return {
      model,
    };
  },
};`}}var O={name:`PageRateAllowHalf`,components:{AlohaExample:b,ARate:x},setup(){let e=_(3.5),{codeHtml:t}=E(),{codeJs:n}=D();return{codeHtml:t,codeJs:n,model:e}}};function k(e,t,n,r,i,a){let o=l(`a-rate`),d=l(`aloha-example`);return f(),s(d,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_RATE_GROUP_ALLOW_HALF_HEADER_`,description:`_A_RATE_GROUP_ALLOW_HALF_DESCRIPTION_`,props:[`allow-half`]},{default:v(()=>[g(o,{modelValue:e.model,"onUpdate:modelValue":t[0]||=t=>e.model=t,"allow-half":!0,"show-score":!0,label:`_A_RATE_EXAMPLE_LABEL_`},null,8,[`modelValue`]),c(`div`,null,`model: `+u(e.model),1)]),_:1},8,[`code-html`,`code-js`])}var A=C(O,[[`render`,k]]);function ee(){return{codeHtml:`<a-rate
  v-model="model"
  label="Your rating"
></a-rate>
<div>model: {{ model }}</div>`}}function te(){return{codeJs:`import {
  ref,
} from "vue";

import {
  ARate,
} from "aloha-vue";

export default {
  name: "PageRateBasic",
  components: {
    ARate,
  },
  setup() {
    const model = ref(3);

    return {
      model,
    };
  },
};`}}var j={name:`PageRateBasic`,components:{AlohaExample:b,ARate:x},setup(){let e=_(3),{codeHtml:t}=ee(),{codeJs:n}=te();return{codeHtml:t,codeJs:n,model:e}}};function M(e,t,n,r,i,a){let o=l(`a-rate`),d=l(`aloha-example`);return f(),s(d,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_BASIC_USAGE_`,props:[`model-value`,`label`]},{default:v(()=>[g(o,{modelValue:e.model,"onUpdate:modelValue":t[0]||=t=>e.model=t,label:`_A_RATE_EXAMPLE_LABEL_`},null,8,[`modelValue`]),c(`div`,null,`model: `+u(e.model),1)]),_:1},8,[`code-html`,`code-js`])}var N=C(j,[[`render`,M]]);function P(){return{codeHtml:`<a-rate
  v-model="model"
  :clearable="true"
  :show-text="true"
  label="Your rating"
  help-text="Click the same icon again to remove the rating"
></a-rate>
<div>model: {{ model }}</div>`}}function F(){return{codeJs:`import {
  ref,
} from "vue";

import {
  ARate,
} from "aloha-vue";

export default {
  name: "PageRateClearable",
  components: {
    ARate,
  },
  setup() {
    const model = ref(3);

    return {
      model,
    };
  },
};`}}var I={name:`PageRateClearable`,components:{AlohaExample:b,ARate:x},setup(){let e=_(3),{codeHtml:t}=P(),{codeJs:n}=F();return{codeHtml:t,codeJs:n,model:e}}};function L(e,t,n,r,i,a){let o=l(`a-rate`),d=l(`aloha-example`);return f(),s(d,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_RATE_GROUP_CLEARABLE_HEADER_`,description:`_A_RATE_GROUP_CLEARABLE_DESCRIPTION_`,props:[`clearable`,`model-undefined`]},{default:v(()=>[g(o,{modelValue:e.model,"onUpdate:modelValue":t[0]||=t=>e.model=t,clearable:!0,"show-text":!0,label:`_A_RATE_EXAMPLE_LABEL_`,"help-text":`_A_RATE_EXAMPLE_HELP_TEXT_`},null,8,[`modelValue`]),c(`div`,null,`model: `+u(e.model),1)]),_:1},8,[`code-html`,`code-js`])}var R=C(I,[[`render`,L]]);function z(){return{codeHtml:`<a-rate
  v-model="modelArray"
  class="a_mb_3"
  :colors="colorsArray"
  :show-text="true"
  label="colors: Array"
></a-rate>
<a-rate
  v-model="modelObject"
  :colors="colorsObject"
  :max="10"
  :low-threshold="3"
  :high-threshold="8"
  :show-score="true"
  label="colors: Object"
></a-rate>`}}function B(){return{codeJs:`import {
  ref,
} from "vue";

import {
  ARate,
} from "aloha-vue";

export default {
  name: "PageRateColors",
  components: {
    ARate,
  },
  setup() {
    const modelArray = ref(2);
    const modelObject = ref(6);
    const colorsArray = ["var(--a_color_danger)", "var(--a_color_warning)", "var(--a_color_success)"];
    const colorsObject = {
      3: "var(--a_color_danger)",
      7: "var(--a_color_warning)",
      10: "var(--a_color_success)",
    };

    return {
      colorsArray,
      colorsObject,
      modelArray,
      modelObject,
    };
  },
};`}}var V={name:`PageRateColors`,components:{AlohaExample:b,ARate:x},setup(){let e=_(2),t=_(6),n=[`var(--a_color_danger)`,`var(--a_color_warning)`,`var(--a_color_success)`],r={3:`var(--a_color_danger)`,7:`var(--a_color_warning)`,10:`var(--a_color_success)`},{codeHtml:i}=z(),{codeJs:a}=B();return{codeHtml:i,codeJs:a,colorsArray:n,colorsObject:r,modelArray:e,modelObject:t}}};function H(e,t,n,r,i,a){let o=l(`a-rate`),c=l(`aloha-example`);return f(),s(c,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_RATE_GROUP_COLORS_HEADER_`,description:`_A_RATE_GROUP_COLORS_DESCRIPTION_`,props:[`colors`,`low-threshold`,`high-threshold`]},{default:v(()=>[g(o,{class:`a_mb_3`,modelValue:e.modelArray,"onUpdate:modelValue":t[0]||=t=>e.modelArray=t,colors:e.colorsArray,"show-text":!0,label:`colors: Array`},null,8,[`modelValue`,`colors`]),g(o,{modelValue:e.modelObject,"onUpdate:modelValue":t[1]||=t=>e.modelObject=t,colors:e.colorsObject,max:10,"low-threshold":3,"high-threshold":8,"show-score":!0,label:`colors: Object`},null,8,[`modelValue`,`colors`])]),_:1},8,[`code-html`,`code-js`])}var U=C(V,[[`render`,H]]);function W(){return{codeHtml:`<a-rate
  v-model="model"
  :style="styleRate"
  :show-score="true"
  label="Your rating"
></a-rate>`}}function G(){return{codeJs:`import {
  ref,
} from "vue";

import {
  ARate,
} from "aloha-vue";

export default {
  name: "PageRateCss",
  components: {
    ARate,
  },
  setup() {
    const model = ref(4);
    const styleRate = {
      "--a_rate_fill_color": "var(--a_color_primary)",
      "--a_rate_icon_size": "2rem",
      "--a_rate_gap": ".5rem",
      "--a_rate_text_font_size": "1.25rem",
    };

    return {
      model,
      styleRate,
    };
  },
};`}}var K={name:`PageRateCss`,components:{AlohaExample:b,ARate:x},setup(){let e=_(4),t={"--a_rate_fill_color":`var(--a_color_primary)`,"--a_rate_icon_size":`2rem`,"--a_rate_gap":`.5rem`,"--a_rate_text_font_size":`1.25rem`},{codeHtml:n}=W(),{codeJs:r}=G();return{codeHtml:n,codeJs:r,model:e,styleRate:t}}};function q(e,t,n,r,a,o){let c=l(`a-rate`),u=l(`aloha-example`);return f(),s(u,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_RATE_GROUP_CSS_HEADER_`,description:`_A_RATE_GROUP_CSS_DESCRIPTION_`,props:[`style`]},{default:v(()=>[g(c,{modelValue:e.model,"onUpdate:modelValue":t[0]||=t=>e.model=t,style:i(e.styleRate),"show-score":!0,label:`_A_RATE_EXAMPLE_LABEL_`},null,8,[`modelValue`,`style`])]),_:1},8,[`code-html`,`code-js`])}var J=C(K,[[`render`,q]]);function Y(){return{codeHtml:`<a-rate
  v-model="model"
  class="a_mb_3"
  :disabled="true"
  label="disabled"
></a-rate>
<a-rate
  v-model="modelDecimal"
  class="a_mb_3"
  :readonly="true"
  :show-score="true"
  label="readonly"
></a-rate>
<a-rate
  v-model="modelDecimal"
  :readonly="true"
  :show-text="true"
  size="small"
  label="readonly, size: small"
></a-rate>`}}function X(){return{codeJs:`import {
  ref,
} from "vue";

import {
  ARate,
} from "aloha-vue";

export default {
  name: "PageRateDisabled",
  components: {
    ARate,
  },
  setup() {
    const model = ref(3);
    const modelDecimal = ref(3.7);

    return {
      model,
      modelDecimal,
    };
  },
};`}}var Z={name:`PageRateDisabled`,components:{AlohaExample:b,ARate:x},setup(){let e=_(3),t=_(3.7),{codeHtml:n}=Y(),{codeJs:r}=X();return{codeHtml:n,codeJs:r,model:e,modelDecimal:t}}};function Q(e,t,n,r,i,a){let o=l(`a-rate`),c=l(`aloha-example`);return f(),s(c,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_RATE_GROUP_DISABLED_HEADER_`,description:`_A_RATE_GROUP_DISABLED_DESCRIPTION_`,props:[`disabled`,`readonly`]},{default:v(()=>[g(o,{class:`a_mb_3`,modelValue:e.model,"onUpdate:modelValue":t[0]||=t=>e.model=t,disabled:!0,label:`disabled`},null,8,[`modelValue`]),g(o,{class:`a_mb_3`,modelValue:e.modelDecimal,"onUpdate:modelValue":t[1]||=t=>e.modelDecimal=t,readonly:!0,"show-score":!0,label:`readonly`},null,8,[`modelValue`]),g(o,{modelValue:e.modelDecimal,"onUpdate:modelValue":t[2]||=t=>e.modelDecimal=t,readonly:!0,"show-text":!0,size:`small`,label:`readonly, size: small`},null,8,[`modelValue`])]),_:1},8,[`code-html`,`code-js`])}var ne=C(Z,[[`render`,Q]]);function re(){return{codeHtml:`<a-rate
  v-model="model"
  :required="true"
  :errors="model ? undefined : 'Please rate the service'"
  label="Service"
></a-rate>`}}function ie(){return{codeJs:`import {
  ref,
} from "vue";

import {
  ARate,
} from "aloha-vue";

export default {
  name: "PageRateErrors",
  components: {
    ARate,
  },
  setup() {
    const model = ref(0);

    return {
      model,
    };
  },
};`}}var ae={name:`PageRateErrors`,components:{AlohaExample:b,ARate:x},setup(){let e=_(0),{codeHtml:t}=re(),{codeJs:n}=ie();return{codeHtml:t,codeJs:n,model:e}}};function oe(e,t,n,r,i,a){let o=l(`a-rate`),c=l(`aloha-example`);return f(),s(c,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_RATE_GROUP_ERRORS_HEADER_`,description:`_A_RATE_GROUP_ERRORS_DESCRIPTION_`,props:[`errors`,`required`]},{default:v(()=>[g(o,{modelValue:e.model,"onUpdate:modelValue":t[0]||=t=>e.model=t,required:!0,errors:e.model?void 0:`_A_RATE_EXAMPLE_ERROR_`,label:`_A_RATE_EXAMPLE_LABEL_SERVICE_`},null,8,[`modelValue`,`errors`])]),_:1},8,[`code-html`,`code-js`])}var se=C(ae,[[`render`,oe]]);function ce(){return{codeHtml:`<a-form
  v-model="model"
  :data="data"
></a-form>
<div>model: {{ model }}</div>`}}function le(){return{codeJs:`import {
  ref,
} from "vue";

import {
  AForm,
} from "aloha-vue";

export default {
  name: "PageRateForm",
  components: {
    AForm,
  },
  setup() {
    const model = ref({
      service: 4,
      food: 0,
    });
    const data = [
      {
        id: "service",
        type: "rate",
        label: "_A_RATE_EXAMPLE_LABEL_SERVICE_",
        showText: true,
        required: true,
      },
      {
        id: "food",
        type: "rate",
        label: "_A_RATE_EXAMPLE_LABEL_FOOD_",
        allowHalf: true,
        clearable: true,
        showScore: true,
      },
    ];

    return {
      data,
      model,
    };
  },
};`}}var ue={name:`PageRateForm`,components:{AlohaExample:b,AForm:S},setup(){let e=_({service:4,food:0}),t=[{id:`service`,type:`rate`,label:`_A_RATE_EXAMPLE_LABEL_SERVICE_`,showText:!0,required:!0},{id:`food`,type:`rate`,label:`_A_RATE_EXAMPLE_LABEL_FOOD_`,allowHalf:!0,clearable:!0,showScore:!0}],{codeHtml:n}=ce(),{codeJs:r}=le();return{codeHtml:n,codeJs:r,data:t,model:e}}};function de(e,t,n,r,i,a){let o=l(`a-form`),d=l(`aloha-example`);return f(),s(d,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_RATE_GROUP_FORM_HEADER_`,description:`_A_RATE_GROUP_FORM_DESCRIPTION_`,props:[`type`]},{default:v(()=>[g(o,{modelValue:e.model,"onUpdate:modelValue":t[0]||=t=>e.model=t,data:e.data},null,8,[`modelValue`,`data`]),c(`div`,null,`model: `+u(e.model),1)]),_:1},8,[`code-html`,`code-js`])}var fe=C(ue,[[`render`,de]]);function pe(){return{codeHtml:`<a-rate
  v-model="model"
  label="Service"
  label-description="How satisfied are you with our service?"
  help-text="Click the same icon again to remove the rating"
  :clearable="true"
></a-rate>`}}function me(){return{codeJs:`import {
  ref,
} from "vue";

import {
  ARate,
} from "aloha-vue";

export default {
  name: "PageRateHelpText",
  components: {
    ARate,
  },
  setup() {
    const model = ref(0);

    return {
      model,
    };
  },
};`}}var he={name:`PageRateHelpText`,components:{AlohaExample:b,ARate:x},setup(){let e=_(0),{codeHtml:t}=pe(),{codeJs:n}=me();return{codeHtml:t,codeJs:n,model:e}}};function ge(e,t,n,r,i,a){let o=l(`a-rate`),c=l(`aloha-example`);return f(),s(c,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_RATE_GROUP_HELP_TEXT_HEADER_`,description:`_A_RATE_GROUP_HELP_TEXT_DESCRIPTION_`,props:[`help-text`,`label-description`]},{default:v(()=>[g(o,{modelValue:e.model,"onUpdate:modelValue":t[0]||=t=>e.model=t,label:`_A_RATE_EXAMPLE_LABEL_SERVICE_`,"label-description":`_A_RATE_EXAMPLE_LABEL_DESCRIPTION_`,"help-text":`_A_RATE_EXAMPLE_HELP_TEXT_`,clearable:!0},null,8,[`modelValue`])]),_:1},8,[`code-html`,`code-js`])}var _e=C(he,[[`render`,ge]]);function ve(){return{codeHtml:`<a-rate
  v-model="modelHeart"
  class="a_mb_3"
  :icons="HeartFill"
  :void-icon="Heart"
  colors="var(--a_color_danger)"
  label="Food"
></a-rate>
<a-rate
  v-model="modelEmoji"
  :icons="iconsEmoji"
  :void-icon="EmojiNeutral"
  :colors="colorsEmoji"
  :show-text="true"
  label="Service"
></a-rate>`}}function ye(){return{codeJs:`import {
  ref,
} from "vue";

import {
  ARate,
} from "aloha-vue";

import EmojiFrownFill from "aloha-svg/dist/js/bootstrap/EmojiFrownFill";
import EmojiNeutral from "aloha-svg/dist/js/bootstrap/EmojiNeutral";
import EmojiNeutralFill from "aloha-svg/dist/js/bootstrap/EmojiNeutralFill";
import EmojiSmileFill from "aloha-svg/dist/js/bootstrap/EmojiSmileFill";
import Heart from "aloha-svg/dist/js/bootstrap/Heart";
import HeartFill from "aloha-svg/dist/js/bootstrap/HeartFill";

export default {
  name: "PageRateIcons",
  components: {
    ARate,
  },
  setup() {
    const modelHeart = ref(3);
    const modelEmoji = ref(4);
    const iconsEmoji = [EmojiFrownFill, EmojiNeutralFill, EmojiSmileFill];
    const colorsEmoji = ["var(--a_color_danger)", "var(--a_color_warning)", "var(--a_color_success)"];

    return {
      colorsEmoji,
      EmojiNeutral,
      Heart,
      HeartFill,
      iconsEmoji,
      modelEmoji,
      modelHeart,
    };
  },
};`}}var be={name:`PageRateIcons`,components:{AlohaExample:b,ARate:x},setup(){let e=_(3),t=_(4),n=[p,d,h],r=[`var(--a_color_danger)`,`var(--a_color_warning)`,`var(--a_color_success)`],{codeHtml:i}=ve(),{codeJs:o}=ye();return{codeHtml:i,codeJs:o,colorsEmoji:r,EmojiNeutral:m,Heart:a,HeartFill:y,iconsEmoji:n,modelEmoji:t,modelHeart:e}}};function xe(e,t,n,r,i,a){let o=l(`a-rate`),c=l(`aloha-example`);return f(),s(c,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_RATE_GROUP_ICONS_HEADER_`,description:`_A_RATE_GROUP_ICONS_DESCRIPTION_`,props:[`icons`,`void-icon`]},{default:v(()=>[g(o,{class:`a_mb_3`,modelValue:e.modelHeart,"onUpdate:modelValue":t[0]||=t=>e.modelHeart=t,icons:e.HeartFill,"void-icon":e.Heart,colors:`var(--a_color_danger)`,label:`_A_RATE_EXAMPLE_LABEL_FOOD_`},null,8,[`modelValue`,`icons`,`void-icon`]),g(o,{modelValue:e.modelEmoji,"onUpdate:modelValue":t[1]||=t=>e.modelEmoji=t,icons:e.iconsEmoji,"void-icon":e.EmojiNeutral,colors:e.colorsEmoji,"show-text":!0,label:`_A_RATE_EXAMPLE_LABEL_SERVICE_`},null,8,[`modelValue`,`icons`,`void-icon`,`colors`])]),_:1},8,[`code-html`,`code-js`])}var Se=C(be,[[`render`,xe]]);function Ce(){return{codeHtml:`<a-rate
  v-model="model"
  :max="10"
  :show-score="true"
  score-template="{{value}} / {{max}}"
  label="Your rating"
></a-rate>`}}function we(){return{codeJs:`import {
  ref,
} from "vue";

import {
  ARate,
} from "aloha-vue";

export default {
  name: "PageRateMax",
  components: {
    ARate,
  },
  setup() {
    const model = ref(7);

    return {
      model,
    };
  },
};`}}var Te={name:`PageRateMax`,components:{AlohaExample:b,ARate:x},setup(){let e=_(7),{codeHtml:t}=Ce(),{codeJs:n}=we();return{codeHtml:t,codeJs:n,model:e}}};function Ee(e,t,n,r,i,a){let o=l(`a-rate`),c=l(`aloha-example`);return f(),s(c,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_RATE_GROUP_MAX_HEADER_`,description:`_A_RATE_GROUP_MAX_DESCRIPTION_`,props:[`max`]},{default:v(()=>[g(o,{modelValue:e.model,"onUpdate:modelValue":t[0]||=t=>e.model=t,max:10,"show-score":!0,"score-template":`{{value}} / {{max}}`,label:`_A_RATE_EXAMPLE_LABEL_`},null,8,[`modelValue`])]),_:1},8,[`code-html`,`code-js`])}var De=C(Te,[[`render`,Ee]]);function Oe(){return{codeHtml:`<a-rate
  v-model="model"
  class="a_mb_3"
  :show-score="true"
  label="show-score"
></a-rate>
<a-rate
  v-model="model"
  :show-score="true"
  score-template="{{value}} points"
  label="score-template"
></a-rate>`}}function ke(){return{codeJs:`import {
  ref,
} from "vue";

import {
  ARate,
} from "aloha-vue";

export default {
  name: "PageRateScore",
  components: {
    ARate,
  },
  setup() {
    const model = ref(4);

    return {
      model,
    };
  },
};`}}var Ae={name:`PageRateScore`,components:{AlohaExample:b,ARate:x},setup(){let e=_(4),{codeHtml:t}=Oe(),{codeJs:n}=ke();return{codeHtml:t,codeJs:n,model:e}}};function je(e,t,n,r,i,a){let o=l(`a-rate`),c=l(`aloha-example`);return f(),s(c,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_RATE_GROUP_SCORE_HEADER_`,description:`_A_RATE_GROUP_SCORE_DESCRIPTION_`,props:[`show-score`,`score-template`]},{default:v(()=>[g(o,{class:`a_mb_3`,modelValue:e.model,"onUpdate:modelValue":t[0]||=t=>e.model=t,"show-score":!0,label:`show-score`},null,8,[`modelValue`]),g(o,{modelValue:e.model,"onUpdate:modelValue":t[1]||=t=>e.model=t,"show-score":!0,"score-template":`_A_RATE_EXAMPLE_SCORE_{{value}}_`,label:`score-template`},null,8,[`modelValue`])]),_:1},8,[`code-html`,`code-js`])}var Me=C(Ae,[[`render`,je]]);function Ne(){return{codeHtml:`<a-rate
  v-model="model"
  class="a_mb_3"
  size="small"
  label="size: small"
></a-rate>
<a-rate
  v-model="model"
  class="a_mb_3"
  label="size: default"
></a-rate>
<a-rate
  v-model="model"
  size="large"
  label="size: large"
></a-rate>`}}function Pe(){return{codeJs:`import {
  ref,
} from "vue";

import {
  ARate,
} from "aloha-vue";

export default {
  name: "PageRateSize",
  components: {
    ARate,
  },
  setup() {
    const model = ref(4);

    return {
      model,
    };
  },
};`}}var $={name:`PageRateSize`,components:{AlohaExample:b,ARate:x},setup(){let e=_(4),{codeHtml:t}=Ne(),{codeJs:n}=Pe();return{codeHtml:t,codeJs:n,model:e}}};function Fe(e,t,n,r,i,a){let o=l(`a-rate`),c=l(`aloha-example`);return f(),s(c,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_RATE_GROUP_SIZE_HEADER_`,description:`_A_RATE_GROUP_SIZE_DESCRIPTION_`,props:[`size`]},{default:v(()=>[g(o,{class:`a_mb_3`,modelValue:e.model,"onUpdate:modelValue":t[0]||=t=>e.model=t,size:`small`,label:`size: small`},null,8,[`modelValue`]),g(o,{class:`a_mb_3`,modelValue:e.model,"onUpdate:modelValue":t[1]||=t=>e.model=t,label:`size: default`},null,8,[`modelValue`]),g(o,{modelValue:e.model,"onUpdate:modelValue":t[2]||=t=>e.model=t,size:`large`,label:`size: large`},null,8,[`modelValue`])]),_:1},8,[`code-html`,`code-js`])}var Ie=C($,[[`render`,Fe]]);function Le(){return{codeHtml:`<a-rate
  v-model="modelDefault"
  class="a_mb_3"
  :show-text="true"
  label="Your rating"
></a-rate>
<a-rate
  v-model="modelCustom"
  :show-text="true"
  :texts="texts"
  label="Service"
></a-rate>`}}function Re(){return{codeJs:`import {
  ref,
} from "vue";

import {
  ARate,
} from "aloha-vue";

export default {
  name: "PageRateText",
  components: {
    ARate,
  },
  setup() {
    const modelDefault = ref(3);
    const modelCustom = ref(5);
    const texts = [
      "_A_RATE_EXAMPLE_TEXT_1_",
      "_A_RATE_EXAMPLE_TEXT_2_",
      "_A_RATE_EXAMPLE_TEXT_3_",
      "_A_RATE_EXAMPLE_TEXT_4_",
      "_A_RATE_EXAMPLE_TEXT_5_",
    ];

    return {
      modelCustom,
      modelDefault,
      texts,
    };
  },
};`}}var ze={name:`PageRateText`,components:{AlohaExample:b,ARate:x},setup(){let e=_(3),t=_(5),n=[`_A_RATE_EXAMPLE_TEXT_1_`,`_A_RATE_EXAMPLE_TEXT_2_`,`_A_RATE_EXAMPLE_TEXT_3_`,`_A_RATE_EXAMPLE_TEXT_4_`,`_A_RATE_EXAMPLE_TEXT_5_`],{codeHtml:r}=Le(),{codeJs:i}=Re();return{codeHtml:r,codeJs:i,modelCustom:t,modelDefault:e,texts:n}}};function Be(e,t,n,r,i,a){let o=l(`a-rate`),c=l(`aloha-example`);return f(),s(c,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_RATE_GROUP_TEXT_HEADER_`,description:`_A_RATE_GROUP_TEXT_DESCRIPTION_`,props:[`show-text`,`texts`]},{default:v(()=>[g(o,{class:`a_mb_3`,modelValue:e.modelDefault,"onUpdate:modelValue":t[0]||=t=>e.modelDefault=t,"show-text":!0,label:`_A_RATE_EXAMPLE_LABEL_`},null,8,[`modelValue`]),g(o,{modelValue:e.modelCustom,"onUpdate:modelValue":t[1]||=t=>e.modelCustom=t,"show-text":!0,texts:e.texts,label:`_A_RATE_EXAMPLE_LABEL_SERVICE_`},null,8,[`modelValue`,`texts`])]),_:1},8,[`code-html`,`code-js`])}var Ve=C(ze,[[`render`,Be]]);function He(){return{dataEvents:[{name:`update:model-value`,description:`_A_UI_EVENTS_UPDATE_MODEL_VALUE_DESCRIPTION_`,type:`Function`},{name:`focus`,description:`_A_UI_EVENTS_FOCUS_DESCRIPTION_`,type:`Function`},{name:`blur`,description:`_A_UI_EVENTS_BLUR_DESCRIPTION_`,type:`Function`}]}}function Ue(){let e=o(()=>w({placeholder:`_A_RATE_COMPONENT_NAME_`}));return{pageTitle:o(()=>`ARate${e.value?` (${e.value})`:``}`)}}function We(){return{dataProps:[{name:`hide-help-text-without-translation`,description:`_DOCS_TRANSLATION_HIDE_HELP_PROP_`,type:`Boolean`,default:!1,required:!1},{name:`hide-label-description-without-translation`,description:`_DOCS_TRANSLATION_HIDE_DESCRIPTION_PROP_`,type:`Boolean`,default:!1,required:!1},{name:`allow-half`,description:`_A_RATE_PROPS_ALLOW_HALF_DESCRIPTION_`,type:`Boolean`,default:!1,required:!1},{name:`always-translate`,description:`_A_TRANSLATION_PROPS_ALWAYS_TRANSLATE_DESCRIPTION_`,type:`Boolean`,default:void 0,required:!1},{name:`change`,description:`_A_UI_PROPS_CHANGE_DESCRIPTION_`,type:`Function`,default:`() => {}`,required:!1},{name:`clearable`,description:`_A_RATE_PROPS_CLEARABLE_DESCRIPTION_`,type:`Boolean`,default:!1,required:!1},{name:`colors`,description:`_A_RATE_PROPS_COLORS_DESCRIPTION_`,type:`String / Array / Object`,default:void 0,required:!1},{name:`dependencies`,description:`_A_UI_PROPS_DEPENDENCIES_DESCRIPTION_`,type:`Array / Object`,default:void 0,required:!1},{name:`disabled`,description:`_A_UI_PROPS_DISABLED_DESCRIPTION_`,type:`Boolean`,default:void 0,required:!1},{name:`errors`,description:`_A_UI_PROPS_ERRORS_DESCRIPTION_`,type:`String / Array`,default:void 0,required:!1},{name:`exclude-render-attributes`,description:`_A_UI_PROPS_EXCLUDE_RENDER_ATTRIBUTES_DESCRIPTION_`,type:`Array`,default:`[]`,required:!1},{name:`extra`,description:`_A_TRANSLATION_PROPS_EXTRA_DESCRIPTION_`,type:`Object`,default:void 0,required:!1},{name:`help-text`,description:`_A_UI_PROPS_HELP_TEXT_DESCRIPTION_`,type:`String`,default:void 0,required:!1},{name:`high-threshold`,description:`_A_RATE_PROPS_HIGH_THRESHOLD_DESCRIPTION_`,type:`Number`,default:4,required:!1},{name:`html-id`,description:`_A_UI_PROPS_HTML_ID_DESCRIPTION_`,type:`String`,default:void 0,required:!1},{name:`icons`,description:`_A_RATE_PROPS_ICONS_DESCRIPTION_`,type:`String / Array / Object`,default:`StarFill`,required:!1},{name:`id`,description:`_A_UI_PROPS_ID_DESCRIPTION_`,type:`String / Number`,default:`uniqueId("a_rate_")`,required:!1},{name:`id-prefix`,description:`_A_UI_PROPS_ID_PREFIX_DESCRIPTION_`,type:`String`,default:void 0,required:!1},{name:`is-hide`,description:`_A_UI_PROPS_IS_HIDE_DESCRIPTION_`,type:`Boolean`,default:void 0,required:!1},{name:`is-render`,description:`_A_UI_PROPS_IS_RENDER_DESCRIPTION_`,type:`Boolean`,default:!0,required:!1},{name:`label`,description:`_A_UI_PROPS_LABEL_DESCRIPTION_`,type:`String / Number`,default:void 0,required:!1},{name:`label-class`,description:`_A_UI_PROPS_LABEL_CLASS_DESCRIPTION_`,type:`String / Object`,default:void 0,required:!1},{name:`label-description`,description:`_A_UI_PROPS_LABEL_DESCRIPTION_DESCRIPTION_`,type:`String`,default:void 0,required:!1},{name:`label-screen-reader`,description:`_A_UI_PROPS_LABEL_SCREEN_READER_DESCRIPTION_`,type:`String / Number`,default:void 0,required:!1},{name:`low-threshold`,description:`_A_RATE_PROPS_LOW_THRESHOLD_DESCRIPTION_`,type:`Number`,default:2,required:!1},{name:`max`,description:`_A_RATE_PROPS_MAX_DESCRIPTION_`,type:`Number`,default:5,required:!1},{name:`model-dependencies`,description:`_A_UI_PROPS_MODEL_DEPENDENCIES_DESCRIPTION_`,type:`Object`,default:`{}`,required:!1},{name:`model-undefined`,description:`_A_UI_PROPS_MODEL_UNDEFINED_DESCRIPTION_`,type:`String / Number / Object / Array / Boolean`,default:0,required:!1},{name:`model-value`,description:`_A_UI_PROPS_MODEL_VALUE_DESCRIPTION_`,type:`Number / String`,default:void 0,required:!1},{name:`readonly`,description:`_A_UI_PROPS_READONLY_DESCRIPTION_`,type:`Boolean`,default:void 0,required:!1},{name:`readonly-default`,description:`_A_UI_PROPS_READONLY_DEFAULT_DESCRIPTION_`,type:`String`,default:`""`,required:!1},{name:`required`,description:`_A_UI_PROPS_REQUIRED_DESCRIPTION_`,type:`Boolean`,default:!1,required:!1},{name:`score-template`,description:`_A_RATE_PROPS_SCORE_TEMPLATE_DESCRIPTION_`,type:`String`,default:`"_A_RATE_SCORE_{{value}}_{{max}}_"`,required:!1},{name:`show-score`,description:`_A_RATE_PROPS_SHOW_SCORE_DESCRIPTION_`,type:`Boolean`,default:!1,required:!1},{name:`show-text`,description:`_A_RATE_PROPS_SHOW_TEXT_DESCRIPTION_`,type:`Boolean`,default:!1,required:!1},{name:`size`,description:`_A_RATE_PROPS_SIZE_DESCRIPTION_`,type:`String`,default:void 0,required:!1},{name:`texts`,description:`_A_RATE_PROPS_TEXTS_DESCRIPTION_`,type:`Array`,default:`["_A_RATE_TEXT_1_", …, "_A_RATE_TEXT_5_"]`,required:!1},{name:`type`,description:`_A_RATE_PROPS_TYPE_DESCRIPTION_`,type:`String`,default:`"rate"`,required:!1},{name:`void-icon`,description:`_A_RATE_PROPS_VOID_ICON_DESCRIPTION_`,type:`String`,default:`Star`,required:!1},{name:`color`,description:`_A_RATE_PROPS_DEPRECATED_COLOR_DESCRIPTION_`,type:`String`,default:void 0,required:!1},{name:`half-icon`,description:`_A_RATE_PROPS_DEPRECATED_HALF_ICON_DESCRIPTION_`,type:`Boolean`,default:void 0,required:!1},{name:`hovered-color`,description:`_A_RATE_PROPS_DEPRECATED_HOVERED_COLOR_DESCRIPTION_`,type:`String`,default:void 0,required:!1},{name:`icon`,description:`_A_RATE_PROPS_DEPRECATED_ICON_DESCRIPTION_`,type:`String`,default:void 0,required:!1},{name:`icon-fill`,description:`_A_RATE_PROPS_DEPRECATED_ICON_FILL_DESCRIPTION_`,type:`String`,default:void 0,required:!1},{name:`rating`,description:`_A_RATE_PROPS_DEPRECATED_RATING_DESCRIPTION_`,type:`Number`,default:void 0,required:!1},{name:`text`,description:`_A_RATE_PROPS_DEPRECATED_TEXT_DESCRIPTION_`,type:`String`,default:void 0,required:!1}]}}function Ge(){return{dataTranslate:[`_A_RATE_ARIA_LABEL_`,`_A_RATE_NO_VALUE_`,`_A_RATE_SCORE_{{value}}_{{max}}_`,`_A_RATE_TEXT_1_`,`_A_RATE_TEXT_2_`,`_A_RATE_TEXT_3_`,`_A_RATE_TEXT_4_`,`_A_RATE_TEXT_5_`,`_A_RATE_VALUE_{{value}}_{{max}}_`]}}var Ke={name:`PageRate`,components:{AlohaTranslationVisibilityExample:r,AlohaPage:e,AlohaTableProps:t,AlohaTableTranslate:n,ATranslation:T,PageRateBasic:N,PageRateMax:De,PageRateAllowHalf:A,PageRateSize:Ie,PageRateColors:U,PageRateIcons:Se,PageRateText:Ve,PageRateScore:Me,PageRateClearable:R,PageRateDisabled:ne,PageRateHelpText:_e,PageRateErrors:se,PageRateForm:fe,PageRateCss:J},setup(){let{pageTitle:e}=Ue(),{dataProps:t}=We(),{dataEvents:n}=He(),{dataTranslate:r}=Ge();return{dataEvents:n,dataProps:t,dataTranslate:r,pageTitle:e}}};function qe(e,t,n,r,i,a){let o=l(`a-translation`),c=l(`aloha-translation-visibility-example`),u=l(`page-rate-basic`),d=l(`page-rate-max`),p=l(`page-rate-allow-half`),m=l(`page-rate-size`),h=l(`page-rate-colors`),_=l(`page-rate-icons`),y=l(`page-rate-text`),b=l(`page-rate-score`),x=l(`page-rate-clearable`),S=l(`page-rate-disabled`),C=l(`page-rate-help-text`),w=l(`page-rate-errors`),T=l(`page-rate-form`),E=l(`page-rate-css`),D=l(`aloha-table-props`),O=l(`aloha-table-translate`),k=l(`aloha-table-css-vars`),A=l(`aloha-page`);return f(),s(A,{"page-title":e.pageTitle},{body:v(()=>[g(o,{tag:`p`,html:`_A_RATE_COMPONENT_DESCRIPTION_`}),g(o,{class:`a_mb_4`,tag:`div`,html:`_A_RATE_ACCESSIBILITY_DESCRIPTION_`}),g(c,{"component-name":`ARate`,"is-field":!0}),g(u),g(d),g(p),g(m),g(h),g(_),g(y),g(b),g(x),g(S),g(C),g(w),g(T),g(E),g(D,{data:e.dataProps},null,8,[`data`]),g(D,{"table-label":`Events`,data:e.dataEvents,columns:[`name`,`type`,`description`]},null,8,[`data`]),g(O,{data:e.dataTranslate},null,8,[`data`]),g(k,{files:`components/ui/ARate`})]),_:1},8,[`page-title`])}var Je=C(Ke,[[`render`,qe]]);export{Je as default};