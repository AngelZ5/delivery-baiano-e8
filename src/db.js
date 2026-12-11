// src/db.js - a conexão com o banco no Supabase
// O endereço e a senha vêm do .env (DATABASE_URL), nunca do código
import pg from "pg";
try {
  process.loadEnvFile(); // lê o .env da pasta onde o node foi rodado
} catch (erro) {
  if (erro.code !== "ENOENT") throw erro; // sem .env: segue com o ambiente, como no
  servidor;
}
if (!process.env.DATABASE_URL) {
  throw new Error(
    "falta o DATABASE_URL no .env: copie a URI do Session pooler do Supabase",
  );
}
// O Pool guarda algumas conexões abertas e empresta uma para cada consulta
const pool = new pg.Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false }, // o Supabase só aceita conexã    o criptografada
  connectionTimeoutMillis: 10000, // 10 s sem resposta: desiste e mostra o erro
});
// Se a conexão cair, avisa no terminal em vez de derrubar o servidor
pool.on("error", (erro) => {
  console.error("banco:", erro.message);
});
export default pool;
process.loadEnvFile(); // lê o .env da pasta onde o node foi rodado
} catch (erro) {
  if (erro.code !== "ENOENT") throw erro; // sem .env: segue com o ambiente, como no
  servidor;
}
if (!process.env.DATABASE_URL) {
  throw new Error(
    "falta o DATABASE_URL no .env: copie a URI do Session pooler do Supabase",
  );
}
// O Pool guarda algumas conexões abertas e empresta uma para cada consulta
const pool = new pg.Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false }, // o Supabase só aceita conexão criptografada
  connectionTimeoutMillis: 10000, // 10 s sem resposta: desiste e mostra o erro
});
// Se a conexão cair, avisa no terminal em vez de derrubar o servidor
pool.on("error", (erro) => {
  console.error("banco:", erro.message);
});
export default pool;
