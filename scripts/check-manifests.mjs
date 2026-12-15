#!/usr/bin/env node
import { execFileSync } from "node:child_process";
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";

const root = process.cwd();
const errors = [];

const versioned = [
  "plugin.json",
  ".claude-plugin/plugin.json",
  ".cursor-plugin/plugin.json",
  ".grok-plugin/plugin.json",
  ".codex-plugin/plugin.json",
];
const required = new Set(versioned.slice(0, 4));

function readJson(path) {
  try {
    return JSON.parse(readFileSync(join(root, path), "utf8"));
  } catch (e) {
    errors.push(`${path}: not valid JSON (${e.message})`);
    return null;
  }
}

const tracked = execFileSync("git", ["ls-files", "--cached", "--others", "--exclude-standard", "*.json"], { cwd: root, encoding: "utf8" })
  .split("\n")
  .filter(Boolean);
for (const path of tracked) readJson(path);

console.log("Manifest versions:");
const versions = new Map();
for (const path of versioned) {
  if (!existsSync(join(root, path))) {
    if (required.has(path)) errors.push(`${path}: missing`);
    continue;
  }
  const data = readJson(path);
  if (!data) continue;
  const v = data.version;
  if (typeof v !== "string" || v === "") {
    errors.push(`${path}: no "version" string`);
    continue;
  }
  versions.set(path, v);
  console.log(`  ${v.padEnd(10)} ${path}`);
}
const distinct = new Set(versions.values());
if (distinct.size > 1) {
  errors.push(`plugin versions differ: ${[...versions].map(([p, v]) => `${p}=${v}`).join(", ")}`);
}

if (existsSync(join(root, "server.json"))) {
  const server = readJson("server.json");
  if (server) console.log(`  ${String(server.version).padEnd(10)} server.json (MCP Registry entry, own version, not compared)`);
}

console.log("Skills:");
const skillsDir = join(root, "skills");
const skills = existsSync(skillsDir)
  ? readdirSync(skillsDir).filter((d) => statSync(join(skillsDir, d)).isDirectory())
  : [];
for (const dir of skills) {
  const file = join("skills", dir, "SKILL.md");
  if (!existsSync(join(root, file))) {
    errors.push(`${file}: missing`);
    continue;
  }
  const text = readFileSync(join(root, file), "utf8");
  const front = text.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  const name = front?.[1].match(/^name:\s*["']?([^"'\r\n]+?)["']?\s*$/m)?.[1];
  if (!front) errors.push(`${file}: no frontmatter`);
  else if (name !== dir) errors.push(`${file}: name "${name ?? ""}" does not match folder "${dir}"`);
  else console.log(`  ok ${dir}`);
}

if (errors.length) {
  console.error("\nFAILED:");
  for (const e of errors) console.error(`  - ${e}`);
  process.exit(1);
}
console.log(`\nOK: ${versions.size} manifests at ${[...distinct][0]}, ${tracked.length} JSON files valid, ${skills.length} skills match their folders.`);
