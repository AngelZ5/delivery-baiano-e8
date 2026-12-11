// src/controllers/relatorioController.js - entrega a planilha para a admin baixar
import * as servico from "../services/relatorioService.js";
// GET /relatorios/pedidos.csv
export async function pedidosCsv(req, res) {
  const csv = await servico.pedidosCsv();
  res.attachment("pedidos.csv"); // o navegador baixa o arquivo em vez de mostrar
  res.type("text/csv").send(csv);
}
