-- db/supabase.sql - as tabelas que a API usa hoje, no Supabase
-- Rodar no SQL Editor do Supabase (botão Run). Pode rodar de novo: apaga e cria do zero.
-- Dinheiro sempre em centavos inteiros (4600 = R$ 46,00).

DROP TABLE IF EXISTS pedidos, usuarios;

-- Quem entra no Delivery. Ao excluir a conta (LGPD), e-mail, telefone,
-- senha e consentimento ficam vazios, e o id continua para os pedidos
CREATE TABLE usuarios (
  id integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  nome varchar(80) NOT NULL,
  email varchar(120) UNIQUE,
  telefone varchar(11),
  senha_hash varchar(100),
  perfil varchar(10) NOT NULL DEFAULT 'cliente' CHECK (perfil IN ('cliente', 'cozinha', 'admin')),
  consentimento jsonb,
  criado_em timestamptz NOT NULL DEFAULT now(),
  removido_em timestamptz
);

-- O pedido, no nome de quem fez. Os itens vão juntos, em JSON:
-- [{ "id": 3, "nome": "Moqueca de peixe", "qtd": 1, "precoUnitario": 4200 }]
CREATE TABLE pedidos (
  id integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  usuario_id integer NOT NULL REFERENCES usuarios (id),
  cliente varchar(80) NOT NULL,
  bairro varchar(40) NOT NULL,
  hora integer NOT NULL CHECK (hora BETWEEN 0 AND 23),
  itens jsonb NOT NULL,
  total_centavos integer NOT NULL CHECK (total_centavos >= 0),
  status varchar(20) NOT NULL DEFAULT 'recebido' CHECK (status IN ('recebido', 'em preparo', 'saiu para entrega', 'entregue', 'cancelado')),
  criado_em timestamptz NOT NULL DEFAULT now()
);

-- Tranca a Data API do Supabase: pela internet ninguém lê nem grava.
-- A nossa API entra pelo pg como dona das tabelas, e continua entrando.
ALTER TABLE usuarios ENABLE ROW LEVEL SECURITY;
ALTER TABLE pedidos ENABLE ROW LEVEL SECURITY;
