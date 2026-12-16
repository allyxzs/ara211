import assert from "node:assert/strict";
import test from "node:test";
import { analiseDemo, entradaDemo } from "../src/demo.ts";
import { graficoSvg } from "../src/grafico.ts";
import { analisar, mascarar, relatorio } from "../src/perfil.ts";

test("demo completa tira nota máxima e cobre as palavras-chave", () => {
  const a = analiseDemo();
  assert.equal(a.nota, 100);
  assert.equal(a.cobertura_palavras, 100);
  assert.equal(a.iniciais, "MD");
  assert.equal(a.secoes.length, 9);
  assert.equal(a.secoes.reduce((s, x) => s + x.maximo, 0), 100);
});

test("perfil vazio de seções pontua baixo e gera alertas", () => {
  const a = analisar({ nome: "Ana", titulo: "Designer", resumo: "" });
  assert.ok(a.nota < 40, `nota ${a.nota}`);
  assert.ok(a.alertas.some((x) => x.includes("sem foto")));
  assert.ok(a.sugestoes.length >= 3);
});

test("sem nome nem título é erro", () => {
  assert.throws(() => analisar({ nome: "", titulo: "", resumo: "x" }), /nome ou título/);
});

test("palavra-chave faltando aparece e derruba a cobertura", () => {
  const entrada = entradaDemo();
  entrada.palavras_chave = ["dados", "kubernetes"];
  const a = analisar(entrada);
  assert.equal(a.cobertura_palavras, 50);
  assert.deepEqual(a.palavras_faltando, ["kubernetes"]);
});

test("link sem https e habilidades demais geram alerta", () => {
  const a = analisar({
    nome: "Ana Souza",
    titulo: "Designer de produto sênior",
    resumo: "x".repeat(200),
    habilidades: Array.from({ length: 20 }, (_, i) => `h${i}`),
    links: ["http://exemplo.invalid"],
    foto: { tem_foto: true },
  });
  assert.ok(a.alertas.some((x) => x.includes("https")));
  assert.ok(a.alertas.some((x) => x.includes("habilidades")));
});

test("bio curta e média nascem dos dados, sem inventar", () => {
  const a = analiseDemo();
  assert.ok(a.bio_curta.includes("Analista de dados"));
  assert.ok(a.bio_curta.length <= 160);
  assert.ok(a.bio_media.includes("Marina Duarte"));
  assert.ok(a.bio_media.includes("Python"));
});

test("segredo é mascarado", () => {
  assert.equal(mascarar("token=abc123 fim"), "token=••• fim");
  const a = analisar({
    nome: "Ana Souza",
    titulo: "Designer token=abc123segredo",
    resumo: "senha: minhassenha " + "x".repeat(180),
  });
  const saida = relatorio(a) + a.bio_media;
  assert.ok(!saida.includes("abc123segredo"));
  assert.ok(!saida.includes("minhassenha"));
});

test("gráfico e relatório determinísticos", () => {
  assert.equal(graficoSvg(analiseDemo()), graficoSvg(analiseDemo()));
  assert.equal(relatorio(analiseDemo()), relatorio(analiseDemo()));
  assert.ok(graficoSvg(analiseDemo()).includes("experiências"));
});
