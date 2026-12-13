// src/middlewares/auditar.js - quem fez o quê, quando e de onde (NF03)
// Grava depois que a resposta sai, para saber o status e quem estava logado.
// Nunca grava senha, token nem o corpo da requisição.
import { registrar } from "../repositories/auditoriaArquivoRepository.js";

const AUDITADAS = ["/auth", "/pedidos", "/relatorios"]; // o cardápio é público

export function auditar(req, res, next) {
  const caminho = req.originalUrl.split("?")[0];
  if (!AUDITADAS.some((inicio) => caminho.startsWith(inicio))) {
    return next();
  }

  res.on("finish", () => {
    const linha = {
      em: new Date().toISOString(),
      usuarioId: req.usuario?.id ?? null, // null: sem login, ou login que falhou
      perfil: req.usuario?.perfil ?? null,
      metodo: req.method,
      caminho,
      status: res.statusCode,
      ip: req.ip,
    };
    registrar(linha).catch((erro) => console.error("auditoria falhou:", erro.message));
  });

  next();
}