const mysql = require("mysql2");

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "Netloja132",
  database: "sistemaloja"
});

db.connect(err => {
  if (err) throw err;
  console.log("MySQL conectado");
});

module.exports = db;
