import assert from "node:assert/strict";
import { readdir, readFile } from "node:fs/promises";
import { join, relative } from "node:path";

// Checks the RAG sources in content/rag: both languages cover the same topics,
// front matter is complete, nothing private slipped in, and links resolve.
// Usage: node scripts/check-rag-corpus.mjs [--offline]
const root = new URL("../content/rag/", import.meta.url).pathname;
const languages = ["en", "pt-BR"];
const offline = process.argv.includes("--offline");

async function files(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  const nested = await Promise.all(
    entries.map((e) =>
      e.isDirectory() ? files(join(dir, e.name)) : [join(dir, e.name)],
    ),
  );
  return nested.flat().filter((f) => f.endsWith(".md"));
}

function frontMatter(text, file) {
  const match = text.match(/^---\n([\s\S]*?)\n---\n/);
  assert.ok(match, `${file}: missing front matter`);
  const data = Object.fromEntries(
    match[1].split("\n").map((line) => {
      const i = line.indexOf(":");
      return [line.slice(0, i).trim(), line.slice(i + 1).trim()];
    }),
  );
  for (const key of ["id", "title", "lang", "sources"]) {
    assert.ok(data[key], `${file}: front matter needs "${key}"`);
  }
  return { data, body: text.slice(match[0].length) };
}

const byLanguage = {};
const urls = new Set();
for (const lang of languages) {
  byLanguage[lang] = new Map();
  for (const file of await files(join(root, lang))) {
    const name = relative(join(root, lang), file);
    const text = await readFile(file, "utf8");
    const { data, body } = frontMatter(text, `${lang}/${name}`);
    assert.equal(data.lang, lang, `${lang}/${name}: wrong lang`);

    // Private data must never be indexed.
    assert.doesNotMatch(
      text,
      /\(?\d{2}\)?[\s.-]?9?\d{4}[\s.-]?\d{4}|\b\d{10,13}\b/,
      `${lang}/${name}: looks like a phone number`,
    );
    assert.doesNotMatch(
      text,
      /\b(rua|avenida|av\.|street|CEP|apto|apartment)\b/i,
      `${lang}/${name}: looks like an address`,
    );
    assert.doesNotMatch(
      text,
      /wa\.me|whatsapp\.com/i,
      `${lang}/${name}: WhatsApp links carry the phone number`,
    );

    byLanguage[lang].set(name, data.id);
    if (data.url) urls.add(data.url);
    for (const url of body.match(/https?:\/\/[^\s)]+/g) ?? []) urls.add(url);
  }
}

const [en, pt] = languages.map((lang) => byLanguage[lang]);
assert.deepEqual(
  [...en.keys()].sort(),
  [...pt.keys()].sort(),
  "Both languages need the same files",
);
for (const [name, id] of en) {
  assert.equal(pt.get(name), id, `${name}: ids differ between languages`);
}
const ids = [...en.values()];
assert.equal(new Set(ids).size, ids.length, "ids must be unique");
console.log(`PASS ${en.size} topics in both languages, no phone or address`);

if (!offline) {
  const broken = [];
  for (const url of urls) {
    // The live CV and site pages are checked against the deployed site.
    const response = await fetch(url.replace(/[.,]$/, ""), {
      method: "GET",
      redirect: "follow",
      signal: AbortSignal.timeout(15_000),
    }).catch((error) => ({ status: error.name }));
    if (response.status !== 200) broken.push(`${response.status} ${url}`);
  }
  if (broken.length) {
    console.log(`WARN ${broken.length}/${urls.size} links did not return 200:`);
    for (const line of broken) console.log(`  ${line}`);
  } else {
    console.log(`PASS all ${urls.size} links returned 200`);
  }
}
