import { analisar, type AnalisePerfil, type EntradaPerfil } from "./perfil.ts";

// Demo determinística: perfil fictício completo, referência fixa.
export function entradaDemo(): EntradaPerfil {
  return {
    nome: "Marina Duarte (fictícia)",
    titulo: "Analista de dados | automação e dashboards para varejo",
    resumo:
      "Transformo planilhas manuais em rotinas automáticas: na distribuidora onde trabalho, " +
      "cortei 12 horas semanais de relatório manual com Python e dashboards. " +
      "Procuro projetos de dados para varejo e operações.",
    localizacao: "Campinas, SP · híbrido",
    palavras_chave: ["dados", "automação", "dashboard", "python", "varejo"],
    habilidades: ["Python", "SQL", "dashboards", "automação de relatórios", "Excel avançado", "comunicação com áreas"],
    experiencias: [
      { cargo: "Analista de dados", empresa: "Distribuidora fictícia", anos: 3, descricao: "Automatizou relatórios semanais e criou dashboards de vendas usados por 4 gerências." },
      { cargo: "Auxiliar administrativa", empresa: "Padaria fictícia", anos: 2, descricao: "Organizou o controle de estoque e o fluxo de encomendas da loja." },
    ],
    formacao: ["Análise de dados (curso técnico, 2022)"],
    links: ["https://exemplo.invalid/marina", "https://exemplo.invalid/projetos"],
    foto: { tem_foto: true, descricao: "rosto visível, fundo claro, luz natural" },
  };
}

export function analiseDemo(): AnalisePerfil {
  return analisar(entradaDemo());
}
