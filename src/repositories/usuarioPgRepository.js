// src/repositories/usuarioPgRepository.js
import pool from "../db.js";

// 1. Tradutor: converte os nomes das colunas do PostgreSQL (snake_case)
// para o padrão do JavaScript (camelCase) que o authService já usa
function paraUsuario(linha) {
  if (!linha) {
    return undefined;
  }
  return {
    id: linha.id,
    nome: linha.nome,
    email: linha.email,
    telefone: linha.telefone,
    senhaHash: linha.senha_hash,
    perfil: linha.perfil,
    consentimento: linha.consentimento,
    criadoEm: linha.criado_em,
    removidoEm: linha.removido_em,
  };
}

// 2. Busca o usuário pelo e-mail (retorna o objeto traduzido ou undefined)
export async function buscarPorEmail(email) {
  const { rows } = await pool.query(
    "SELECT * FROM usuarios WHERE email = $1",
    [email]
  );
  return paraUsuario(rows[0]);
}

// 3. Busca o usuário pelo ID (usado no login /auth/eu e na exclusão de conta)
export async function buscarPorId(id) {
  if (!Number.isInteger(Number(id))) {
    return undefined;
  }
  const { rows } = await pool.query(
    "SELECT * FROM usuarios WHERE id = $1",
    [id]
  );
  return paraUsuario(rows[0]);
}

// 4. Grava um novo usuário e já devolve o registro com o id gerado pelo banco (RETURNING *)
export async function salvar(dados) {
  const { rows } = await pool.query(
    `INSERT INTO usuarios (nome, email, telefone, senha_hash, perfil, consentimento)
     VALUES ($1, $2, $3, $4, $5, $6) RETURNING *`,
    [
      dados.nome,
      dados.email,
      dados.telefone,
      dados.senhaHash,
      dados.perfil,
      dados.consentimento,
    ]
  );
  return paraUsuario(rows[0]);
}

// 5. LGPD: apaga os dados pessoais, mas mantém o id para não quebrar os pedidos antigos
export async function anonimizar(id) {
  await pool.query(
    `UPDATE usuarios
     SET nome = 'Cliente removido',
         email = NULL,
         telefone = NULL,
         senha_hash = NULL,
         consentimento = NULL,
         removido_em = now()
     WHERE id = $1`,
    [id]
  );
}