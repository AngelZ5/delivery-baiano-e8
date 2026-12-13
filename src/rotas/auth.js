// src/rotas/auth.js - cadastro, login e "quem sou eu"
import { Router } from "express";
import * as controller from "../controllers/authController.js";
import { autenticar } from "../middlewares/autenticar.js";
import { validarCadastro, validarLogin } from "../middlewares/validar.js";

const rotas = Router();

rotas.get("/auth/eu", autenticar, controller.eu); // só com token
rotas.delete("/auth/conta", autenticar, controller.excluirConta); // LGPD: o cliente apaga a própria conta
rotas.post("/auth/cadastro", validarCadastro, controller.cadastro);
rotas.post("/auth/login", validarLogin, controller.login);

export default rotas;
