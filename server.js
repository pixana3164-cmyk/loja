const express = require("express");
const cors = require("cors");
const db = require("./db");

const app = express();
app.use(cors());
app.use(express.json());

/* PRODUTOS */
app.get("/produtos", (req, res) => {
  db.query("SELECT * FROM produtos", (err, result) => {
    if (err) return res.status(500).send(err);
    res.json(result);
  });
});

app.post("/produtos", (req, res) => {
  const p = req.body;
  const sql = `
    INSERT INTO produtos
    (codigo, codigo_barras, nome, fornecedor, tipo, preco, estoque, estoque_min, validade)
    VALUES (?,?,?,?,?,?,?,?,?)
  `;
  db.query(sql, [
    p.codigo, p.codigo_barras, p.nome, p.fornecedor,
    p.tipo, p.preco, p.estoque, p.estoque_min, p.validade
  ], err => {
    if (err) return res.status(500).send(err);
    res.sendStatus(200);
  });
});

/* VENDAS */
app.post("/vendas", (req, res) => {
  const { total, pagamento } = req.body;
  db.query(
    "INSERT INTO vendas (data, total, pagamento) VALUES (NOW(), ?, ?)",
    [total, pagamento],
    err => {
      if (err) return res.status(500).send(err);
      res.sendStatus(200);
    }
  );
});

/* RETIRADAS */
app.post("/retiradas", (req, res) => {
  const { valor, motivo, observacao } = req.body;
  db.query(
    "INSERT INTO retiradas (data, valor, motivo, observacao) VALUES (NOW(), ?, ?, ?)",
    [valor, motivo, observacao],
    err => {
      if (err) return res.status(500).send(err);
      res.sendStatus(200);
    }
  );
});
const CODIGO_SECRETO = "1234";

app.post("/alterar-usuario", (req, res) => {
  const { novoUsuario, novaSenha, codigo } = req.body;
  const userId = req.session.userId; // quem está logado

  // 1️⃣ verificar se já tem empresa
  db.query(
    "SELECT empresa_id FROM usuarios WHERE id = ?",
    [userId],
    (err, result) => {
      if (err) return res.json(err);

      if (!result[0].empresa_id) {
        return res.json({ erro: "Cadastre a empresa primeiro" });
      }

      // 2️⃣ verificar código secreto
      if (codigo !== CODIGO_SECRETO) {
        return res.json({ erro: "Código incorreto" });
      }

      // 3️⃣ atualizar só o usuário logado
      db.query(
        "UPDATE usuarios SET usuario = ?, senha = ? WHERE id = ?",
        [novoUsuario, novaSenha, userId],
        (err2) => {
          if (err2) return res.json(err2);
          res.json({ msg: "Usuário e senha alterados com sucesso!" });
        }
      );
    }
  );
});

app.listen(3000, () => console.log("Servidor rodando na porta 3000"));
