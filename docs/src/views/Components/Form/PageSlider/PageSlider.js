import AlohaPage from "../../../../global/components/AlohaPage/AlohaPage.vue";
import AlohaTranslationVisibilityExample from "../../../../global/components/AlohaTranslationVisibilityExample/AlohaTranslationVisibilityExample.vue";
import PageSliderBasic from "./PageSliderBasic/PageSliderBasic.vue";
import PageSliderChange from "./PageSliderChange/PageSliderChange.vue";
import PageSliderData from "./PageSliderData/PageSliderData.vue";
import PageSliderErrors from "./PageSliderErrors/PageSliderErrors.vue";
import PageSliderHelpText from "./PageSliderHelpText/PageSliderHelpText.vue";
import PageSliderLabelDescription from "./PageSliderLabelDescription/PageSliderLabelDescription.vue";
import PageSliderMinMax from "./PageSliderMinMax/PageSliderMinMax.vue";
import PageSliderRange from "./PageSliderRange/PageSliderRange.vue";
import PageSliderStops from "./PageSliderStops/PageSliderStops.vue";
import PageSliderVertical from "./PageSliderVertical/PageSliderVertical.vue";
import {
  ATranslation,
} from "aloha-vue";

import PageTitleAPI from "./compositionAPI/PageTitleAPI";

export default {
  name: "PageSlider",
  components: {
    AlohaTranslationVisibilityExample,
    AlohaPage,
    ATranslation,
    PageSliderBasic,
    PageSliderChange,
    PageSliderData,
    PageSliderErrors,
    PageSliderHelpText,
    PageSliderLabelDescription,
    PageSliderMinMax,
    PageSliderRange,
    PageSliderStops,
    PageSliderVertical,
  },
  setup() {
    const {
      pageTitle,
    } = PageTitleAPI();

    return {
      pageTitle,
    };
  },
};
