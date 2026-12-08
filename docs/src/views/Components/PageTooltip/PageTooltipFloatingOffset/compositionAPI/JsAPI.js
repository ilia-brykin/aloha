export default function JsAPI() {
  const codeJs = `import { 
  ATooltip,
} from "aloha-vue";
    
export default {
  name: "PageTooltipFloatingOffset",
  components: {
    ATooltip,
  },
};`;

  return {
    codeJs,
  };
}
