import type { AnalisePerfil } from "./perfil.ts";

function esc(s: string): string {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

// Gráfico SVG determinístico: barras de completude por seção, grafite + ciano.
export function graficoSvg(a: AnalisePerfil): string {
  const altura = 170 + a.secoes.length * 52;
  const partes: string[] = [];
  partes.push(`<svg xmlns="http://www.w3.org/2000/svg" width="960" height="${altura}" viewBox="0 0 960 ${altura}">`);
  partes.push(`<rect width="100%" height="100%" fill="#11151c"/>`);
  partes.push(`<circle cx="86" cy="70" r="38" fill="#0e2a33" stroke="#22d3ee" stroke-width="3"/>`);
  partes.push(`<text x="86" y="84" text-anchor="middle" font-family="sans-serif" font-size="30" font-weight="bold" fill="#22d3ee">${esc(a.iniciais)}</text>`);
  partes.push(`<text x="148" y="62" font-family="sans-serif" font-size="27" font-weight="bold" fill="#e8f6f9">${esc(a.nome)}</text>`);
  partes.push(`<text x="148" y="94" font-family="sans-serif" font-size="16" fill="#93a7b8">${esc(a.titulo)}</text>`);
  partes.push(`<text x="880" y="84" text-anchor="end" font-family="sans-serif" font-size="52" font-weight="bold" fill="#22d3ee">${a.nota}</text>`);
  a.secoes.forEach((s, i) => {
    const y = 156 + i * 52;
    const fracao = s.maximo ? s.pontos / s.maximo : 0;
    const cor = fracao >= 1 ? "#22d3ee" : fracao >= 0.5 ? "#0e7490" : "#475569";
    partes.push(`<text x="48" y="${y + 6}" font-family="sans-serif" font-size="17" fill="#e8f6f9">${esc(s.nome)}</text>`);
    partes.push(`<rect x="240" y="${y - 10}" width="540" height="18" rx="9" fill="#1e293b"/>`);
    partes.push(`<rect x="240" y="${y - 10}" width="${Math.round(540 * fracao)}" height="18" rx="9" fill="${cor}"/>`);
    partes.push(`<text x="800" y="${y + 6}" font-family="sans-serif" font-size="16" fill="#93a7b8">${s.pontos}/${s.maximo}</text>`);
  });
  partes.push("</svg>");
  return partes.join("\n") + "\n";
}
