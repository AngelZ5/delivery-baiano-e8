// src/rotas/auth.js - cadastro, login e "quem sou eu"
import { Router } from "express";
import * as controller from "../controllers/authController.js";
import { autenticar } from "../middlewares/autenticar.js";
import { validarCadastro, validarLogin } from "../middlewares/validar.js";
import rotasAuth from "./rotas/auth.js";
import {
  ErroValidacao,
  ErroNaoEncontrado,
  ErroNaoAutenticado,
} from "./erros.js";
const rotas = Router();
rotas.post("/auth/cadastro", controller.cadastro);
rotas.post("/auth/login", controller.login);
rotas.get("/auth/eu", autenticar, controller.eu); // só com token
rotas.post("/auth/cadastro", validarCadastro, controller.cadastro);
rotas.post("/auth/login", validarLogin, controller.login);
app.use(rotasAuth);
export default rotas;
