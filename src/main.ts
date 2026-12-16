import { readFileSync, writeFileSync } from "node:fs";
import { analiseDemo } from "./demo.ts";
import { graficoSvg } from "./grafico.ts";
import { analisar, relatorio, type EntradaPerfil } from "./perfil.ts";
import { PORTA, serve } from "./servidor.ts";

const VERSAO = "1.0.0";
const [comando, argumento] = process.argv.slice(2);

function uso(): void {
  console.log(`ARA 211 — Perfil Profissional v${VERSAO}

Uso:
  ara211 demo                        perfil fictício analisado
  ara211 analisar <arquivo.json>     analisa o seu perfil
  ara211 grafico [saida.svg]         completude em SVG (padrão: assets/grafico.svg)
  ara211 serve                       página local em http://127.0.0.1:${PORTA}
  ara211 --version`);
}

switch (comando) {
  case "demo":
    process.stdout.write(relatorio(analiseDemo()));
    break;
  case "analisar": {
    if (!argumento) {
      console.error("uso: ara211 analisar <arquivo.json>");
      process.exit(1);
    }
    try {
      const entrada = JSON.parse(readFileSync(argumento, "utf-8")) as EntradaPerfil;
      process.stdout.write(relatorio(analisar(entrada)));
    } catch (erro) {
      console.error("entrada inválida:", erro instanceof Error ? erro.message : erro);
      process.exit(1);
    }
    break;
  }
  case "grafico": {
    const saida = argumento ?? "assets/grafico.svg";
    writeFileSync(saida, graficoSvg(analiseDemo()));
    console.log("gráfico escrito em", saida);
    break;
  }
  case "serve":
    serve();
    break;
  case "--version":
  case "-V":
    console.log("ara211", VERSAO);
    break;
  default:
    uso();
}
