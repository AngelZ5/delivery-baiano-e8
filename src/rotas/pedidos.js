// src/rotas/pedidos.js - o mapa, com quem pode cada rota (docs/matriz-permissoes.md)
import { Router } from "express";
import * as controller from "../controllers/pedidoController.js";
import { autenticar } from "../middlewares/autenticar.js";
import { autorizar } from "../middlewares/autorizar.js";
import { validarPedido } from "../middlewares/validar.js";
const rotas = Router();
const cozinhaOuAdmin = autorizar("cozinha", "admin");
rotas.post("/pedidos", autenticar, autorizar("cliente"), validarPedido, controller.criar);
rotas.get("/pedidos", autenticar, cozinhaOuAdmin, controller.fila);
rotas.get("/pedidos/meus", autenticar, autorizar("cliente"), controller.meus); // antes do id:
rotas.get("/pedidos/:id", autenticar, controller.buscar); // o service confere o dono
rotas.patch("/pedidos/:id/status", autenticar, cozinhaOuAdmin, controller.mudarStatus);
// O prato do cardápio vira um Produto, que sabe conferir o estoque
function produtoDoCardapio(id) {
    const dados = buscarProduto(Number(id));
    if (!dados) {
        throw new ErroValidacao(`prato ${id} não existe`);
    }
    return new Produto(dados.id, dados.nome, dados.preco, dados.estoque, dados.ativo);
}
// POST /pedidos: cria o pedido, valida e grava
rotas.post("/pedidos", async (req, res) => {
    const { cliente, bairro, hora, itens } = req.body ?? {};
    if (!cliente) {
        throw new ErroValidacao("informe o nome do cliente");
    }
    if (!Array.isArray(itens) || itens.length === 0) {
        throw new ErroValidacao("o pedido precisa de pelo menos um item");
    }
    const pedido = new Pedido(bairro, hora);
    for (const item of itens) {
        pedido.adicionarItem(produtoDoCardapio(item.id), item.qtd);
    }
    const gravado = await repositorio.salvar({ cliente, ...pedido.paraObjeto() });
    res.status(201).json(gravado);
});
// GET /pedidos/7: um pedido pelo número
rotas.get("/pedidos/:id", async (req, res) => {
    const pedido = await repositorio.buscarPorId(Number(req.params.id));
    if (!pedido) {
        throw new ErroNaoEncontrado(`pedido ${req.params.id} não existe`);
    }
    res.json(pedido);
});
export default rotas;