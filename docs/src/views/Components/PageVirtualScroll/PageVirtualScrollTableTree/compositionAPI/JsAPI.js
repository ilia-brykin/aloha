export default function JsAPI() {
  const codeJs = `import {
  ATable,
} from "aloha-vue";

export default {
  components: {
    ATable,
  },
  setup() {
    const columns = [
      { id: "name", label: "Name", keyLabel: "name" },
      { id: "id", label: "ID", keyLabel: "id" },
    ];
    const data = Array.from({ length: 10000 }, (_, index) => ({
      id: \`\${ index + 1 }\`,
      name: \`Row \${ index + 1 }\`,
      children: Array.from({ length: 10 }, (__, childIndex) => ({
        id: \`\${ index + 1 }.\${ childIndex + 1 }\`,
        name: \`Child \${ index + 1 }.\${ childIndex + 1 }\`,
      })),
    }));

    return {
      columns,
      data,
    };
  },
};`;

  return {
    codeJs,
  };
}
