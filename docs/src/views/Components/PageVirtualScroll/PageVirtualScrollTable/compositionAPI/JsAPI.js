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
      { id: "id", label: "ID", keyLabel: "id" },
      { id: "name", label: "Name", keyLabel: "name" },
      { id: "city", label: "City", keyLabel: "city" },
    ];
    const CITIES = ["Köln", "Düsseldorf", "Berlin", "Hamburg", "München"];
    const data = Array.from({ length: 1000000 }, (_, index) => ({
      id: index + 1,
      name: \`Row \${ index + 1 }\`,
      city: CITIES[index % CITIES.length],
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
