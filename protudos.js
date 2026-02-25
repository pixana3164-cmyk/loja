const express = require('express');
const router = express.Router();
const db = require('../db');

// LISTAR PRODUTOS
router.get('/', (req, res) => {
  db.query('SELECT * FROM produtos', (err, results) => {
    if (err) return res.status(500).json(err);
    res.json(results);
  });
});

// CADASTRAR PRODUTO
router.post('/', (req, res) => {
  const {
    codigo,
    nome,
    categoria,
    preco,
    tipo,
    estoque,
    estoque_minimo,
    validade,
    fornecedor
  } = req.body;

  const sql = `
    INSERT INTO produtos
    (codigo, nome, categoria, preco, tipo, estoque, estoque_minimo, validade, fornecedor)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
  `;

  db.query(
    sql,
    [codigo, nome, categoria, preco, tipo, estoque, estoque_minimo, validade, fornecedor],
    (err) => {
      if (err) return res.status(500).json(err);
      res.json({ mensagem: 'Produto cadastrado com sucesso' });
    }
  );
});

module.exports = router;
