# ARA 211 · Perfil Profissional

![Demonstração do ARA 211 em ação](assets/demo.gif)

<img src="assets/logo.svg" alt="Logo do ARA 211" width="96">

**Bio, foto e posicionamento em redes de trabalho — sem login em rede nenhuma.**

O ARA 211 analisa o seu perfil profissional localmente: completude ponderada
em 9 seções, cobertura das palavras-chave da sua área, alertas de foto,
links e habilidades, e bios curta/média geradas dos seus próprios dados
(sem inventar conquista). Roda só em `127.0.0.1:2110`, TypeScript no Node
22+ com zero dependências. Segredos na entrada são mascarados.

## O que ele faz

- **Medidor de completude** (0–100): nome, título, resumo, foto, localização,
  habilidades, experiências, links e formação — cada seção com dica prática.
- **Cobertura de palavras-chave**: o que recrutadores buscam está no seu
  título, resumo, habilidades e experiências?
- **Alertas honestos**: sem foto, link sem https, habilidades demais,
  resumo longo demais, palavra-chave ausente.
- **Bio curta e média** montadas do título, localização, especialidades e
  experiência — prontas para colar e ajustar.

## Exemplo (saída real da demo)

```text
$ ./bin/ara211 demo
Perfil de Marina Duarte (fictícia) — completude 100/100
Título: Analista de dados | automação e dashboards para varejo
Localização: Campinas, SP · híbrido
Cobertura de palavras-chave: 100%

  nome           ██████████ 5/5
  título         ██████████ 15/15
  resumo         ██████████ 20/20
  foto           ██████████ 10/10
  localização    ██████████ 5/5
  habilidades    ██████████ 15/15
  experiências   ██████████ 20/20
  links          ██████████ 5/5
  formação       ██████████ 5/5

Bio curta: Analista de dados | automação e dashboards para varejo · Campinas, SP · híbrido · Python, SQL, dashboards
```

![Página do ARA 211: grafite com ciano, cartão herói e medidor](assets/print.png)

![Gráfico de completude por seção gerado pelo próprio código](assets/grafico.svg)

## Como rodar

Requer Node 22.18+ (type stripping nativo). Sem dependências.

```sh
./bin/ara211 demo                        # perfil fictício analisado
./bin/ara211 analisar exemplo/perfil.json
./bin/ara211 grafico assets/grafico.svg
./bin/ara211 serve                       # http://127.0.0.1:2110
make check                               # testes + gráfico byte a byte
```

Entrada: `{"nome": "...", "titulo": "...", "resumo": "...",
"localizacao": "...", "palavras_chave": ["..."], "habilidades": ["..."],
"experiencias": [{"cargo": "...", "empresa": "...", "descricao": "..."}],
"formacao": ["..."], "links": ["https://..."],
"foto": {"tem_foto": true, "descricao": "..."}}`.

## API local

| Rota | Descrição |
| --- | --- |
| `GET /api/health` | `{"ok":true,"agente":"ara211","porta":2110}` |
| `GET /api/demo` | análise do perfil fictício em JSON |
| `POST /api/analisar` | analisa o JSON enviado no corpo |

## Testes

`node --test tests/*.test.ts` — núcleo, cobertura, alertas, bios,
mascaramento, determinismo e servidor (health/demo/POST/página).

## Privacidade

Nenhuma rede profissional é acessada: você cola os dados ou aponta um
arquivo local, e tudo fica na sua máquina. O posicionamento é seu; a
análise também.

## Licença

MIT © 2026 allyxzs — veja [LICENSE](LICENSE).
