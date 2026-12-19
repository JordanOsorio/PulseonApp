import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const raiz = join(dirname(fileURLToPath(import.meta.url)), "..", "src", "legal");
const manifest = JSON.parse(readFileSync(join(raiz, "manifest.json"), "utf8"));

function hash(nombre) {
  const texto = readFileSync(join(raiz, nombre), "utf8")
    .replace(/\r\n/g, "\n")
    .replace(/\r/g, "\n")
    .trim();
  return createHash("sha256").update(`${texto}\n`, "utf8").digest("hex");
}

const terminos = hash("terminos.md");
const privacidad = hash("privacidad.md");
if (terminos !== manifest.terminos || privacidad !== manifest.privacidad) {
  console.error("El texto legal no coincide con el manifiesto. No se publica una copia distinta.");
  process.exit(1);
}
if (!readFileSync(join(raiz, "privacidad.md"), "utf8").includes("contacto@fracto.cl")) {
  console.error("Falta el contacto de Fracto.");
  process.exit(1);
}
