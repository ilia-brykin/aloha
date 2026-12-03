export default function CodeAPI() {
  const codeTranslations = `// 2.x
import { AI18nPlugin, i18nDE, i18nEN } from "aloha-vue";

app.use(AI18nPlugin, {
  de: { ...i18nDE, ...myDe },
  en: { ...i18nEN, ...myEn },
}, "de");

// 3.x: one file per language, only the imported languages are in the bundle
import { AI18nPlugin } from "aloha-vue";
import de from "aloha-vue/i18n/de";
import en from "aloha-vue/i18n/en";

app.use(AI18nPlugin, {
  de: { ...de, ...myDe },
  en: { ...en, ...myEn },
}, "de");

// 3.x: lazy, a separate file per language is loaded when it is needed
import { AI18nPlugin, loadI18n, setLanguage } from "aloha-vue";

app.use(AI18nPlugin, {}, "de");
loadI18n("de", { i18n: { de: () => import("./i18n/de.json") } })
  .then(() => app.mount("#app"));

// switch the language later
await loadI18n("en", { i18n: { en: () => import("./i18n/en.json") } });
setLanguage("en");

// 3.x: all languages like i18nAll in 2.x (all languages are in the bundle)
import i18nAll from "aloha-vue/i18n/all";`;

  const codeConfigBefore = `// 2.x: SCSS variables
@use "aloha-vue/scss/utils/color_utils" with (
  $a_primary: #0775b0,
  $a_border_radius: .5rem,
);`;

  const codeConfigAfter = `/* 3.x: CSS custom properties, no rebuild needed */
:root {
  --a_primary_h: 201;
  --a_primary_s: 92%;
  --a_primary_l: 36%;
  --a_radius: .5rem;
}`;

  const codeRgb = `/* 2.x */
background-color: rgba(var(--a_color_primary_rgb), .5);

/* 3.x */
background-color: hsl(var(--a_primary_h) var(--a_primary_s) var(--a_primary_l) / .5);`;

  const codeBtnClose = `import {
  AButton,
  AIconClose,
} from "aloha-vue";

h(AButton, {
  class: "a_btn_close",
  iconLeft: AIconClose,
  textScreenReader: "_CLOSE_",
});`;

  const codeLabelPosition = `<!-- 2.x -->
<a-input label="Name" :is-label-float="true"></a-input>
<a-input label="Name" :is-label-float="false"></a-input>

<!-- 3.x -->
<a-input label="Name" label-position="float"></a-input>
<a-input label="Name" label-position="top"></a-input>
<!-- new: the label stays inside the field, small above the value -->
<a-input label="Name" label-position="inset"></a-input>

// default for all form elements ("float" if not set)
app.use(AFormPlugin, {
  labelPosition: "inset",
});

// 2.x look of AInputNumber, AInputCurrency and ADatepicker (label above the field)
app.use(AComponentsPlugin, {
  AInputNumber: { props: { labelPosition: "top" } },
  AInputCurrency: { props: { labelPosition: "top" } },
  ADatepicker: { props: { labelPosition: "top" } },
});`;

  const codePropsDefault = `// 2.x
app.use(AModalPlugin, {
  propsDefault: {
    closeButtonClass: "a_btn a_btn_link",
  },
});
app.use(ASelectPlugin, {
  propsDefault: {
    keyId: "id",
  },
});
app.use(ARouterLinkConfigPlugin, {
  propsDefault: {
    routes: router.getRoutes(),
  },
  excludedPathRoutes: ["/:catchAll(.*)"],
});
app.use(AAlertPlugin, {
  icons: {
    info: CheckLg,
  },
});
app.use(ATablePlugin, {
  propsDefault: {
    isStriped: true,
  },
});

// 3.x
app.use(AComponentsPlugin, {
  // also for AModalForm and AModalWizard
  AModal: {
    props: {
      closeButtonClass: "a_btn a_btn_link",
    },
  },
  // also for ASelectIcon and ASelectStyle
  ASelect: {
    props: {
      keyId: "id",
    },
  },
  ARouterLinkConfig: {
    routes: router.getRoutes(),
    excludedPathRoutes: ["/:catchAll(.*)"],
  },
  AAlert: {
    icons: {
      info: CheckLg,
    },
  },
  ATable: {
    props: {
      isStriped: true,
    },
  },
});`;

  return {
    codeBtnClose,
    codeLabelPosition,
    codePropsDefault,
    codeConfigAfter,
    codeConfigBefore,
    codeRgb,
    codeTranslations,
  };
}
