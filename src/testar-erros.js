// src/testar-erros.js - cada erro com o seu nome, e a resposta certa para cada um
// Rodar na pasta do repositório: node src/testar-erros.js
import Produto from "./models/Produto.js";
import Pedido from "./models/Pedido.js";
import { buscarPorId } from "./repositories/pedidoArquivoRepository.js";
import { ErroValidacao, ErroNaoEncontrado } from "./erros.js";

async function tentar(descricao, acao) {
  try {
    await acao();
    console.log(`${descricao}: ok`);
  } catch (erro) {
    if (erro instanceof ErroValidacao) {
      console.log(`${descricao}: recusado, ${erro.message}`);
    } else if (erro instanceof ErroNaoEncontrado) {
      console.log(`${descricao}: não encontrado, ${erro.message}`);
    } else {
      console.error(`${descricao}: erro inesperado`);
      throw erro;
    }
  }
}

const acaraje = new Produto(1, "Acarajé", 2500, 30);

await tentar("Pedido de Itapuã", () => {
  const pedido = new Pedido("Itapuã", 12);
  pedido.adicionarItem(acaraje, 3);
  pedido.total();
});

await tentar("Pedido abaixo do mínimo", () => {
  const pedido = new Pedido("Rio Vermelho", 12);
  pedido.adicionarItem(acaraje, 1);
  pedido.total();
});

await tentar("Preço negativo", () => new Produto(6, "Cocada", -700, 10));

await tentar("Pedido 99", async () => {
  const pedido = await buscarPorId(99);
  if (!pedido) throw new ErroNaoEncontrado("o pedido 99 não existe");
});
