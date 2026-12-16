// ARA 211 — Perfil Profissional.
// Núcleo local e determinístico: completude ponderada do perfil, cobertura
// de palavras-chave, checagem de links/foto e bios geradas dos próprios
// dados. Nada sai da máquina; segredos na entrada são mascarados.

export interface Experiencia {
  cargo: string;
  empresa: string;
  anos?: number;
  descricao?: string;
}

export interface EntradaPerfil {
  nome: string;
  titulo: string;
  resumo: string;
  localizacao?: string;
  palavras_chave?: string[];
  habilidades?: string[];
  experiencias?: Experiencia[];
  formacao?: string[];
  links?: string[];
  foto?: { tem_foto: boolean; descricao?: string };
}

export interface Secao {
  nome: string;
  pontos: number;
  maximo: number;
  dica: string;
}

export interface AnalisePerfil {
  nome: string;
  titulo: string;
  localizacao: string;
  iniciais: string;
  nota: number;
  secoes: Secao[];
  cobertura_palavras: number;
  palavras_presentes: string[];
  palavras_faltando: string[];
  habilidades: string[];
  bio_curta: string;
  bio_media: string;
  alertas: string[];
  sugestoes: string[];
}

const RE_SEGREDO = /\b(token|senha|secret|api[_-]?key|password)(\s*[:=]\s*)\S+/gi;

export function mascarar(s: string): string {
  return s.replace(RE_SEGREDO, "$1$2•••");
}

function limpo(s: string | undefined): string {
  return mascarar((s ?? "").trim());
}

function semAcento(s: string): string {
  return s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
}

export function analisar(entrada: EntradaPerfil): AnalisePerfil {
  const nome = limpo(entrada.nome);
  const titulo = limpo(entrada.titulo);
  const resumo = limpo(entrada.resumo);
  const localizacao = limpo(entrada.localizacao);
  const habilidades = (entrada.habilidades ?? []).map(limpo).filter(Boolean);
  const experiencias = entrada.experiencias ?? [];
  const formacao = (entrada.formacao ?? []).map(limpo).filter(Boolean);
  const links = (entrada.links ?? []).map(limpo).filter(Boolean);
  const palavras = (entrada.palavras_chave ?? []).map(limpo).filter(Boolean);
  const foto = entrada.foto ?? { tem_foto: false };

  if (!nome && !titulo) {
    throw new Error("informe ao menos nome ou título do perfil");
  }

  const textoBuscavel = semAcento(
    [titulo, resumo, habilidades.join(" "), experiencias.map((e) => `${e.cargo} ${e.descricao ?? ""}`).join(" ")].join(" "),
  );
  const presentes = palavras.filter((p) => textoBuscavel.includes(semAcento(p)));
  const faltando = palavras.filter((p) => !textoBuscavel.includes(semAcento(p)));
  const cobertura = palavras.length ? Math.round((presentes.length * 100) / palavras.length) : 100;

  const secoes: Secao[] = [];
  const add = (nomeSecao: string, pontos: number, maximo: number, dica: string) =>
    secoes.push({ nome: nomeSecao, pontos: Math.max(0, Math.min(maximo, Math.round(pontos))), maximo, dica });

  add("nome", nome.split(/\s+/).length >= 2 ? 5 : nome ? 3 : 0, 5,
    "nome e sobrenome ajudam quem procura você");
  add("título", titulo.length >= 25 ? 15 : titulo.length >= 10 ? 10 : titulo ? 5 : 0, 15,
    "título = cargo + especialidade + valor (ex.: 'Analista de dados | automação para varejo')");
  const lenResumo = resumo.length;
  add("resumo", lenResumo >= 160 && lenResumo <= 700 ? 20 : lenResumo >= 60 ? 13 : lenResumo ? 6 : 0, 20,
    "resumo ideal: 160–700 caracteres com resultado concreto e o que você procura");
  add("foto", foto.tem_foto ? (foto.descricao ? 10 : 8) : 0, 10,
    "foto com rosto visível, fundo limpo e luz de frente; nada de logo no lugar do rosto");
  add("localização", localizacao ? 5 : 0, 5, "cidade/UF (ou 'remoto') filtra oportunidade certa");
  add("habilidades", habilidades.length >= 5 && habilidades.length <= 15 ? 15
    : habilidades.length >= 3 ? 10 : habilidades.length ? 5 : 0, 15,
    "5–15 habilidades específicas valem mais que 40 genéricas");
  const expComDescricao = experiencias.filter((e) => (e.descricao ?? "").trim().length >= 30).length;
  add("experiências", experiencias.length === 0 ? 0
    : 10 + (expComDescricao / experiencias.length) * 10, 20,
    "cada experiência com 1 resultado mensurável, não só a lista de tarefas");
  const linksValidos = links.filter((l) => /^https:\/\/[^\s]+\.[^\s]+/.test(l)).length;
  add("links", links.length === 0 ? 0 : (linksValidos / links.length) * 5, 5,
    "links https de portfólio/projetos; confira se abrem sem login");
  add("formação", formacao.length ? 5 : 0, 5, "curso, certificação ou formação em andamento já conta");

  const nota = secoes.reduce((soma, s) => soma + s.pontos, 0);

  const alertas: string[] = [];
  if (!foto.tem_foto) alertas.push("perfil sem foto passa despercebido na busca");
  if (links.some((l) => !/^https:\/\//.test(l))) alertas.push("há link sem https — corrija antes de divulgar");
  if (habilidades.length > 15) alertas.push(`${habilidades.length} habilidades: corte para as 15 que sustentam seu posicionamento`);
  if (faltando.length) alertas.push(`palavras-chave ausentes do perfil: ${faltando.join(", ")}`);
  if (lenResumo > 700) alertas.push("resumo longo demais: quem lê decide nos primeiros 3 segundos");

  const sugestoes = secoes
    .filter((s) => s.pontos < s.maximo)
    .sort((a, b) => b.maximo - b.pontos - (a.maximo - a.pontos))
    .slice(0, 4)
    .map((s) => `${s.nome}: ${s.dica}`);
  if (!sugestoes.length) sugestoes.push("perfil completo — revise a cada conquista nova, não a cada semana");

  const topHabilidades = habilidades.slice(0, 3).join(", ");
  const bioCurta = [titulo, localizacao, topHabilidades].filter(Boolean).join(" · ").slice(0, 160);
  const primeiraExp = experiencias[0];
  const bioMedia = [
    titulo ? `${nome ? nome + " — " : ""}${titulo}.` : nome + ".",
    resumo ? resumo.split(/(?<=[.!?])\s/)[0] : "",
    primeiraExp ? `Atualmente/antes: ${limpo(primeiraExp.cargo)} em ${limpo(primeiraExp.empresa)}.` : "",
    topHabilidades ? `Especialidades: ${topHabilidades}.` : "",
  ].filter(Boolean).join(" ");

  const iniciais = nome.split(/\s+/).filter(Boolean).slice(0, 2).map((p) => p[0]!.toUpperCase()).join("") || "?";

  return {
    nome, titulo, localizacao, iniciais, nota, secoes,
    cobertura_palavras: cobertura,
    palavras_presentes: presentes,
    palavras_faltando: faltando,
    habilidades,
    bio_curta: bioCurta,
    bio_media: bioMedia,
    alertas, sugestoes,
  };
}

export function relatorio(a: AnalisePerfil): string {
  const linhas: string[] = [];
  linhas.push(`Perfil de ${a.nome || "(sem nome)"} — completude ${a.nota}/100`);
  if (a.titulo) linhas.push(`Título: ${a.titulo}`);
  if (a.localizacao) linhas.push(`Localização: ${a.localizacao}`);
  linhas.push(`Cobertura de palavras-chave: ${a.cobertura_palavras}%`);
  linhas.push("");
  for (const s of a.secoes) {
    const barra = "█".repeat(Math.round((s.pontos / s.maximo) * 10)).padEnd(10, "░");
    linhas.push(`  ${s.nome.padEnd(14)} ${barra} ${s.pontos}/${s.maximo}`);
  }
  linhas.push("", `Bio curta: ${a.bio_curta}`, `Bio média: ${a.bio_media}`);
  if (a.alertas.length) {
    linhas.push("", "Alertas:");
    for (const alerta of a.alertas) linhas.push(`  - ${alerta}`);
  }
  linhas.push("", "Próximos passos:");
  a.sugestoes.forEach((s, i) => linhas.push(`  ${i + 1}. ${s}`));
  return linhas.join("\n") + "\n";
}
