import assert from "node:assert/strict";
import test from "node:test";
import { criarServidor } from "../src/servidor.ts";

async function comServidor(fn: (base: string) => Promise<void>): Promise<void> {
  const servidor = criarServidor();
  await new Promise<void>((resolve) => servidor.listen(0, "127.0.0.1", resolve));
  const endereco = servidor.address();
  assert.ok(endereco && typeof endereco === "object");
  try {
    await fn(`http://127.0.0.1:${endereco.port}`);
  } finally {
    servidor.close();
  }
}

test("health, demo e página", async () => {
  await comServidor(async (base) => {
    const saude = await (await fetch(`${base}/api/health`)).json();
    assert.deepEqual(saude, { ok: true, agente: "ara211", porta: 2110 });

    const demo = await (await fetch(`${base}/api/demo`)).json();
    assert.equal(demo.nota, 100);
    assert.equal(demo.iniciais, "MD");

    const pagina = await (await fetch(`${base}/`)).text();
    assert.ok(pagina.includes("Completude do perfil"));
  });
});

test("POST analisar válido e inválido", async () => {
  await comServidor(async (base) => {
    const ok = await fetch(`${base}/api/analisar`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ nome: "Ana Souza", titulo: "Designer de produto", resumo: "x".repeat(200) }),
    });
    assert.equal(ok.status, 200);
    const analise = await ok.json();
    assert.ok(analise.nota > 0);

    const ruim = await fetch(`${base}/api/analisar`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: "{}",
    });
    assert.equal(ruim.status, 400);
  });
});
