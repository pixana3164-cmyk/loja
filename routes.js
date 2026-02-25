const express = require('express');
const router = express.Router();
const db = require('./db');

/* PRODUTOS */
router.get('/produtos', (req, res) => {
  db.query('SELECT * FROM produtos', (e, r) => e ? res.send(e) : res.json(r));
});

router.post('/produtos', (req, res) => {
  db.query('INSERT INTO produtos SET ?', req.body, (err, result) => {
    if (err) return res.send(err);

    db.query(
      'SELECT * FROM produtos WHERE id = ?',
      [result.insertId],
      (e, rows) => {
        if (e) return res.send(e);
        res.json(rows[0]);
      }
    );
  });
});


/* VENDAS */
router.post('/vendas', (req, res) => {
  const { itens, total } = req.body;

  db.query('INSERT INTO vendas (total) VALUES (?)', [total], (err, r) => {
    if (err) return res.send(err);
    const vendaId = r.insertId;

    itens.forEach(i => {
      db.query(
        'INSERT INTO venda_itens SET ?',
        {
          venda_id: vendaId,
          produto_id: i.id,
          quantidade: i.qtd,
          preco: i.preco
        }
      );

      db.query(
        'UPDATE produtos SET estoque = estoque - ? WHERE id = ?',
        [i.qtd, i.id]
      );
    });

    res.sendStatus(200);
  });
});

module.exports = router;

