// src/services/relatorioService.js - os pedidos viram uma planilha CSV
// Quem usa: a rota da admin (GET /relatorios/pedidos.csv) e o script exportarCsv.js
import * as repositorio from "../repositories/pedidoArquivoRepository.js";
// Texto com ; ou aspas vai entre aspas, e a aspa de dentro dobra
function campo(valor) {
  const texto = String(valor ?? "");
  if (texto.includes(";") || texto.includes('"') || texto.includes("\n")) {
    return `"${texto.replaceAll('"', '""')}"`;
  }
  return texto;
}
// 2026-11-18T11:40:00.000Z vira 18/11/2026 08:40
function dataBr(iso) {
  if (!iso) return "";
  const d = new Date(iso);
  const dia = d.toLocaleDateString("pt-BR");
  const hora = d.toLocaleTimeString("pt-BR", {
    hour: "2-digit",
    minute: "2-digit",
  });
  return `${dia} ${hora}`;
}
// 4600 vira 46,00 (vírgula: o Excel em português lê como número)
function reaisCsv(centavos) {
  return (centavos / 100).toFixed(2).replace(".", ",");
}
// A lista de pedidos vira o texto da planilha
export function gerarCsv(pedidos) {
  const linhas = ["id;data;cliente;bairro;total;status"];
  for (const p of pedidos) {
    const colunas = [
      p.id,
      dataBr(p.criadoEm),
      p.cliente,
      p.bairro,
      reaisCsv(p.total),
      p.status ?? "recebido",
    ];
    linhas.push(colunas.map(campo).join(";"));
  }
  return "" + linhas.join("\n") + "\n"; // o faz o Excel ler os acentos
}
// Todos os pedidos gravados, já em CSV
export async function pedidosCsv() {
  return gerarCsv(await repositorio.listar());
}
