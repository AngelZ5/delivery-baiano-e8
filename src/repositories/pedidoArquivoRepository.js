// src/repositories/pedidoArquivoRepository.js - guarda os pedidos em data/pedidos.json
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const PASTA = path.join(import.meta.dirname, "..", "..", "data");
const ARQUIVO = path.join(PASTA, "pedidos.json");

// Todos os pedidos gravados; se o arquivo ainda não existe, lista vazia
export async function listar() {
  try {
    const texto = await readFile(ARQUIVO, "utf-8");
    return JSON.parse(texto);
  } catch (erro) {
    if (erro.code === "ENOENT") {
      return [];
    }
    throw erro;
  }
}

// O pedido com esse id, ou undefined
export async function buscarPorId(id) {
  const pedidos = await listar();
  return pedidos.find((pedido) => pedido.id === id);
}

// Dá o próximo id, grava a lista inteira e devolve o pedido com o id
export async function salvar(dados) {
  const pedidos = await listar();
  const maiorId = pedidos.reduce(
    (maior, pedido) => Math.max(maior, pedido.id),
    0,
  );
  const novo = {
    id: maiorId + 1,
    criadoEm: new Date().toISOString(),
    status: "recebido",
    ...dados,
  };

  pedidos.push(novo);
  await mkdir(PASTA, { recursive: true });
  await writeFile(ARQUIVO, JSON.stringify(pedidos, null, 2), "utf-8");
  return novo;
}
// @AngelZ5 Criei a função para atualizar o status do pedido
export async function atualizarStatus(id, status) {
  const pedidos = await listar();
  const pedido = pedidos.find((p) => p.id === id);
  if (!pedido) {
    return undefined;
  }
  pedido.status = status;
  await writeFile(ARQUIVO, JSON.stringify(pedidos, null, 2), "utf-8");
  return pedido;
}
// LGPD: tira o nome do cliente dos pedidos da conta. Valores, itens e bairro
// ficam, porque a contadora precisa deles. Devolve quantos pedidos mudaram
export async function anonimizarCliente(usuarioId) {
  const pedidos = await listar();
  const daConta = pedidos.filter((pedido) => pedido.usuarioId === usuarioId);
  for (const pedido of daConta) {
    pedido.cliente = "Cliente removido";
  }
  if (daConta.length > 0) {
    await writeFile(ARQUIVO, JSON.stringify(pedidos, null, 2), "utf-8");
  }
  return daConta.length;
}