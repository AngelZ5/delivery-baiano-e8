// src/testar-banco.js - confere se a API alcança o banco no Supabase
// Rodar na pasta do repositório: node src/testar-banco.js
import pool from "./db.js";
try {
  const { rows } = await pool.query(
    "SELECT now() AS agora, current_database() AS banco",
  );

  console.log(
    "conectou no banco",
    rows[0].banco,
    "às",
    rows[0].agora.toLocaleString("pt-BR"),
  );

  const tabelas = await pool.query(
    "SELECT table_name FROM information_schema.tables WHERE table_schema = 'public' ORDER BY 1",
  );
  console.log(
    "tabelas:",
    tabelas.rows.map((t) => t.table_name).join(", ") || "nenhuma",
  );
} catch (erro) {
  console.log("não conectou:", erro.message || erro.code);
} finally {
  await pool.end();
}
const { rows } = await pool.query("SELECT now() AS agora, current_database() AS banco");

  console.log(
    "conectou no banco",
    rows[0].banco,
    "às",
    rows[0].agora.toLocaleString("pt-BR"),
  );

  const tabelas = await pool.query(
    "SELECT table_name FROM information_schema.tables WHERE table_schema = 'public' ORDER BY 1",
  );
  console.log(
    "tabelas:",
    tabelas.rows.map((t) => t.table_name).join(", ") || "nenhuma",
  );
} catch (erro) {
  console.log("não conectou:", erro.message || erro.code);
} finally {
  await pool.end();
}
