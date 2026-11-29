// Build da Vercel: copia o site para /public e baixa as imagens exportadas do Figma.
// Temporário: as URLs do Figma expiram em 7 dias. Depois que as imagens forem
// commitadas em /assets, este passo só copia os arquivos.
import { readFile, writeFile, mkdir, cp, access } from "node:fs/promises";

const out = "public";
await mkdir(`${out}/assets`, { recursive: true });
await cp("index.html", `${out}/index.html`);

let local = false;
try { await access("assets/hero-portrait.png"); local = true; } catch {}
if (local) {
  await cp("assets", `${out}/assets`, { recursive: true });
  console.log("Imagens locais copiadas.");
} else {
  const lista = JSON.parse(await readFile("assets.json", "utf8"));
  const falhas = [];
  await Promise.all(Object.entries(lista).map(async ([nome, url]) => {
    for (let t = 1; t <= 3; t++) {
      try {
        const r = await fetch(url);
        if (!r.ok) throw new Error(`HTTP ${r.status}`);
        await writeFile(`${out}/assets/${nome}`, Buffer.from(await r.arrayBuffer()));
        console.log("ok", nome);
        return;
      } catch (e) { if (t === 3) falhas.push(`${nome}: ${e.message}`); }
    }
  }));
  if (falhas.length) { console.error("Falharam:\n" + falhas.join("\n")); process.exit(1); }
}
