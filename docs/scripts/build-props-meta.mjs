/*
 * Generates src/global/propsMeta.json for the props tables of the docs:
 * per component and prop (kebab-case): plugin (default over AComponentsPlugin) and values (allowed values).
 */
import fs from "fs";
import path from "path";
import {
  fileURLToPath,
} from "url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const SRC = path.join(ROOT, "src");
const OUT = path.join(ROOT, "docs/src/global/propsMeta.json");

const kebab = s => s.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();

function walk(dir, files = []) {
  for (const f of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, f.name);
    if (f.isDirectory()) {
      if (f.name === "node_modules" || f.name === "__tests__") {
        continue;
      }
      walk(p, files);
    } else if (f.name.endsWith(".js")) {
      files.push(p);
    }
  }
  return files;
}

const placementsText = fs.readFileSync(path.join(SRC, "const/placements.js"), "utf8");
const PLACEMENTS = "auto, top, right, bottom, left (+ -start, -end)";
void placementsText;

function getValues(block) {
  const m = block.match(/validator:[^\n]*/);
  if (!m) {
    return undefined;
  }
  const line = m[0];
  const arr = line.match(/\[([^\]]*)\]\s*\.(?:indexOf|includes)/);
  if (arr) {
    const items = [...arr[1].matchAll(/"([^"]*)"|'([^']*)'/g)].map(x => x[1] ?? x[2]);
    if (items.length) {
      return items.join(", ");
    }
  }
  if (/\b(APlacements|placements)\b/.test(line)) {
    return PLACEMENTS;
  }
  const range = line.match(/(\w+) >= (-?\d+) && \1 <= (\d+)/);
  if (range) {
    return `${ range[2] }–${ range[3] }`;
  }
  const ge = line.match(/(\w+) >= (-?\d+)/);
  if (ge && !/&&/.test(line.replace(/isInteger\([^)]*\) && /, ""))) {
    return `≥ ${ ge[2] }`;
  }
  const gt = line.match(/(\w+) > (\d+)/);
  if (gt && !/&&/.test(line.replace(/isInteger\([^)]*\) && /, ""))) {
    return `> ${ gt[2] }`;
  }
  if (/isInteger\(value\) && value >= (\d+)/.test(line)) {
    return `≥ ${ line.match(/value >= (\d+)/)[1] }`;
  }
  if (/isInteger\(value\) && value > (\d+)/.test(line)) {
    return `> ${ line.match(/value > (\d+)/)[1] }`;
  }
  return undefined;
}

const meta = {};
const files = walk(SRC);

// plugin defaults: getPropDefault({ componentName: "Component", propName: "prop", ... })
for (const file of files) {
  const text = fs.readFileSync(file, "utf8");
  for (const m of text.matchAll(/getPropDefault\(\{\s*componentName:\s*"([A-Za-z0-9]+)",\s*propName:\s*"([A-Za-z0-9]+)"/g)) {
    meta[m[1]] ||= {};
    meta[m[1]][kebab(m[2])] ||= {};
    meta[m[1]][kebab(m[2])].plugin = true;
  }
}

// allowed values from validators of the component props
for (const file of files) {
  const name = path.basename(file, ".js");
  if (!/^A[A-Z]/.test(name) || path.basename(path.dirname(file)) !== name) {
    continue;
  }
  const lines = fs.readFileSync(file, "utf8").replace(/\r/g, "").split("\n");
  const start = lines.findIndex(l => /^ {2}props: \{/.test(l));
  if (start < 0) {
    continue;
  }
  let key;
  let block = [];
  const flush = () => {
    if (key) {
      const values = getValues(block.join("\n"));
      if (values) {
        meta[name] ||= {};
        meta[name][kebab(key)] ||= {};
        meta[name][kebab(key)].values = values;
      }
    }
  };
  for (let i = start + 1; i < lines.length; i++) {
    if (/^ {2}\},?$/.test(lines[i])) {
      break;
    }
    const m = lines[i].match(/^ {4}(\w+): [{[A-Z]/);
    if (m) {
      flush();
      key = m[1];
      block = [];
    }
    block.push(lines[i]);
  }
  flush();
}

const sorted = {};
for (const c of Object.keys(meta).sort()) {
  sorted[c] = {};
  for (const p of Object.keys(meta[c]).sort()) {
    sorted[c][p] = meta[c][p];
  }
}
fs.writeFileSync(OUT, JSON.stringify(sorted, null, 2) + "\n");
const count = Object.values(sorted).reduce((a, c) => a + Object.keys(c).length, 0);
console.log(`props meta: ${ Object.keys(sorted).length } components, ${ count } props`);
