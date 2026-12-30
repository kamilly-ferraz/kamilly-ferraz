// Redesenha os quadradinhos da apresentação com o calendário público de contribuições do GitHub.
// Uso: node contribuicoes/atualiza.mjs
import fs from "node:fs";

const USUARIO = "kamilly-ferraz";
const SEMANAS = 35;
const DIA = 864e5;
const CORES = ["#33203F", "#7A3A66", "#B84D88", "#FF7EB6", "#FFD0E4"];
const pasta = new URL("./", import.meta.url);
const saida = new URL("../assets/", import.meta.url);

const resposta = await fetch(`https://github.com/users/${USUARIO}/contributions`, { signal: AbortSignal.timeout(30000) });
if (!resposta.ok) throw new Error(`GitHub respondeu ${resposta.status}`);
const html = await resposta.text();

const niveis = new Map();
for (const [celula] of html.matchAll(/<td[^>]*data-date=[^>]*>/g)) {
  const dia = celula.match(/data-date="(\d{4}-\d{2}-\d{2})"/)?.[1];
  const nivel = celula.match(/data-level="([0-4])"/)?.[1];
  if (dia && nivel) niveis.set(dia, Number(nivel));
}
// Se a página do GitHub mudar de formato, para aqui e mantém a imagem que já está publicada.
if (niveis.size < 300 || ![...niveis.values()].some(Boolean)) throw new Error(`Calendário incompleto: ${niveis.size} dias`);

const ultimo = new Date([...niveis.keys()].sort().at(-1));
const inicio = ultimo.getTime() - (ultimo.getUTCDay() + (SEMANAS - 1) * 7) * DIA;
const medidas = JSON.parse(fs.readFileSync(new URL("medidas.json", pasta), "utf8"));

for (const [tela, sufixo] of [["computador", ""], ["celular", "-celular"]]) {
  const { x0, cy, passo, cel, raio, meses } = medidas[tela];
  let desenho = "", mes = -1, ultimaLegenda = -9;
  for (let s = 0; s < SEMANAS; s++) {
    const x = x0 + s * passo;
    const domingo = new Date(inicio + s * 7 * DIA);
    const proximo = new Date(inicio + (s + 2) * 7 * DIA).getUTCMonth();
    if (domingo.getUTCMonth() !== mes) {
      mes = domingo.getUTCMonth();
      if (s - ultimaLegenda > 2 && (s > 0 || proximo === mes) && s < SEMANAS - 1) {
        desenho += `<g transform="translate(${x.toFixed(1)} ${(cy - 12).toFixed(1)})">${meses[mes]}</g>`;
        ultimaLegenda = s;
      }
    }
    let coluna = "";
    for (let d = 0; d < 7; d++) {
      const nivel = niveis.get(new Date(inicio + (s * 7 + d) * DIA).toISOString().slice(0, 10));
      if (nivel === undefined) continue;
      coluna += `<rect x="${x.toFixed(1)}" y="${(cy + d * passo).toFixed(1)}" width="${cel.toFixed(1)}" height="${cel.toFixed(1)}" rx="${raio}" fill="${CORES[nivel]}"/>`;
    }
    const espera = 0.4 + s * 0.09;
    desenho += `<g>${coluna}<animate attributeName="opacity" values=".12;.12;1" keyTimes="0;${(espera / (espera + 0.4)).toFixed(3)};1" dur="${(espera + 0.4).toFixed(2)}s" fill="freeze"/></g>`;
  }
  const modelo = fs.readFileSync(new URL(`modelo${sufixo}.svg`, pasta), "utf8");
  if (!modelo.includes("<!--QUADRADOS-->")) throw new Error("Modelo sem o lugar dos quadradinhos");
  fs.writeFileSync(new URL(`cartao${sufixo}.svg`, saida), modelo.replace("<!--QUADRADOS-->", () => desenho));
}
console.log(`Atualizado até ${ultimo.toISOString().slice(0, 10)}`);
