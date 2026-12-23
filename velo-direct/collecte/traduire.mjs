// Traduit en français les titres anglais de news.json, avec le moteur et le modèle
// de traduction de Firefox (Mozilla), sans clé ni service payant.
import fs from "node:fs";
import path from "node:path";
import zlib from "node:zlib";
import { createHash } from "node:crypto";
import { fileURLToPath } from "node:url";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const NEWS = path.join(process.env.OUT_DIR || ".", "news.json");
const BASE = "https://storage.googleapis.com/moz-fx-translations-data--303e-prod-translations-data/models/en-fr/retrain_hr_NLIxDbE1TBGyOTI-zwZagw/exported/";
const FILES = {
  model: ["model.enfr.intgemm.alphas.bin", "6322e296d4fecfe395a8d5723da4ec37ecbe6d7613bb1dfcf4b28e2a47498b68"],
  lex: ["lex.50.50.enfr.s2t.bin"],
  vocab: ["vocab.enfr.spm"],
};

// Avant traduction : formules que le modèle comprend mal.
const AVANT = [
  [/\briders\b/g, "cyclists"], [/\brider\b/g, "cyclist"], [/\bRiders\b/g, "Cyclists"],
  [/\bwheelsets?\b/gi, "wheels"], [/\bgroupsets?\b/gi, "drivetrain"],
  [/\bsolos to\b/g, "rides alone to"], [/\bpowers (through|to)\b/g, "rides $1"],
  [/\b(crash) with\b/g, "collision with"], [/\bKoM\b/gi, "climbing record"], [/\broad race\b/gi, "road cycling race"],
  [/^World Cup ([A-Z][\w-]+):/, "$1 World Cup:"], [/\bpro race\b/g, "professional cycling race"],
  [/\bhas (\w+) stolen from (?!his|her|their)(\w+)/g, "had $1 stolen from their $2"],
  [/\b[Kk]it design\b/g, "jersey design"], [/\bnail-biting\b/g, "thrilling"],
];
// Après : vocabulaire cycliste et typographie française.
const APRES = [
  [/cyclisme (en|sur|de) gravier/gi, "gravel"], [/\bgravier\b/g, "gravel"], [/\bGravier\b/g, "Gravel"],
  [/record de (hausse|montée|escalade)/g, "record de l'ascension"],
  [/\bpilotes\b/g, "coureurs"], [/\bpilote\b/g, "coureur"],
  [/[«“"]\s*([^«»“”"]+?)\s*[»”"]/g, "« $1 »"], [/ - /g, " – "],
  [/\s*([:;?!])(?=\s|$)/g, "\u00a0$1"], [/« /g, "«\u00a0"], [/ »/g, "\u00a0»"],
];
const apply = (rules, s) => rules.reduce((t, [a, b]) => t.replace(a, b), s);

async function file([name, sha]) {
  const local = path.join(HERE, "modele", name);
  if (!fs.existsSync(local)) {
    const r = await fetch(`${BASE}${name}.gz`);
    if (!r.ok) throw new Error(`${name} : ${r.status}`);
    const data = zlib.gunzipSync(Buffer.from(await r.arrayBuffer()));
    if (sha && createHash("sha256").update(data).digest("hex") !== sha) throw new Error(`${name} : somme de contrôle incorrecte`);
    fs.mkdirSync(path.dirname(local), { recursive: true });
    fs.writeFileSync(local, data);
  }
  return new Uint8Array(fs.readFileSync(local)).buffer;
}

const news = JSON.parse(fs.readFileSync(NEWS, "utf8"));
const todo = news.items.filter(i => i.lang === "en" && !i.orig);
if (todo.length) {
  const [model, shortlist, vocab] = await Promise.all([file(FILES.model), file(FILES.lex), file(FILES.vocab)]);
  // Le paquet déclare à tort son worker comme module ES.
  fs.writeFileSync(path.join(HERE, "node_modules/@browsermt/bergamot-translator/worker/package.json"), '{"type":"commonjs"}');
  const { BatchTranslator, TranslatorBacking } = await import("@browsermt/bergamot-translator");
  class Local extends TranslatorBacking {
    async loadModelRegistery() { return [{ from: "en", to: "fr", files: {} }]; }
    async loadTranslationModel() { return { model, shortlist, vocabs: [vocab], qualityModel: null, config: { "gemm-precision": "int8shiftAlphaAll" } }; }
  }
  const options = { batchSize: 8, workers: 1 };
  const engine = new BatchTranslator(options, new Local(options));
  const fr = async text => apply(APRES, (await engine.translate({ from: "en", to: "fr", text: apply(AVANT, text), html: false })).target.text.trim());
  await Promise.all(todo.map(async i => {
    // « Produit X review: avis » -> « Test Produit X : avis »
    const test = i.title.match(/^(.{3,80}?) review\s*[:–-]\s*(.+)$/i);
    const title = test ? `Test ${test[1]}\u00a0: ${await fr(test[2])}` : await fr(i.title);
    if (title) { i.orig = i.title; i.title = title[0].toUpperCase() + title.slice(1); }
  }));
  fs.writeFileSync(NEWS, JSON.stringify(news));
}
console.log(`${todo.length} titres traduits`);
process.exit(0);
