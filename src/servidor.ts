import { createServer, type Server } from "node:http";
import { analiseDemo } from "./demo.ts";
import { pagina } from "./pagina.ts";
import { analisar, type EntradaPerfil } from "./perfil.ts";

export const PORTA = 2110;

function json(res: import("node:http").ServerResponse, codigo: number, valor: unknown): void {
  res.writeHead(codigo, { "Content-Type": "application/json; charset=utf-8" });
  res.end(JSON.stringify(valor));
}

export function criarServidor(): Server {
  return createServer((req, res) => {
    const caminho = (req.url ?? "/").split("?")[0];
    if (req.method === "GET" && caminho === "/") {
      res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
      res.end(pagina());
      return;
    }
    if (req.method === "GET" && caminho === "/api/health") {
      json(res, 200, { ok: true, agente: "ara211", porta: PORTA });
      return;
    }
    if (req.method === "GET" && caminho === "/api/demo") {
      json(res, 200, analiseDemo());
      return;
    }
    if (req.method === "POST" && caminho === "/api/analisar") {
      let corpo = "";
      req.on("data", (pedaco) => {
        corpo += pedaco;
        if (corpo.length > 1_000_000) req.destroy();
      });
      req.on("end", () => {
        try {
          const entrada = JSON.parse(corpo) as EntradaPerfil;
          json(res, 200, analisar(entrada));
        } catch (erro) {
          json(res, 400, { erro: erro instanceof Error ? erro.message : "entrada inválida" });
        }
      });
      return;
    }
    json(res, 404, { erro: "rota não encontrada" });
  });
}

export function serve(): void {
  criarServidor().listen(PORTA, "127.0.0.1", () => {
    console.log(`ARA 211 Perfil Profissional em http://127.0.0.1:${PORTA} (Ctrl+C para parar)`);
  });
}
