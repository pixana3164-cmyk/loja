CREATE TABLE usuarios (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nome VARCHAR(100) NOT NULL,
  usuario VARCHAR(50) NOT NULL UNIQUE,
  senha VARCHAR(255) NOT NULL,
  nivel ENUM('admin','operador') DEFAULT 'operador',
  criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE produtos (
  id INT AUTO_INCREMENT PRIMARY KEY,
  codigo VARCHAR(50) NOT NULL UNIQUE,
  codigo_barras VARCHAR(100),
  nome VARCHAR(100) NOT NULL,
  fornecedor VARCHAR(100),
  tipo ENUM('unidade','kg','litro') NOT NULL,
  preco DECIMAL(10,2) NOT NULL,
  estoque DECIMAL(10,2) NOT NULL,
  estoque_min DECIMAL(10,2) DEFAULT 1,
  validade DATE,
  criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE vendas (
  id INT AUTO_INCREMENT PRIMARY KEY,
  total DECIMAL(10,2) NOT NULL,
  pagamento ENUM('Dinheiro','Pix','Crédito','Débito') NOT NULL,
  troco DECIMAL(10,2) DEFAULT 0,
  criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE caixa (
  id INT AUTO_INCREMENT PRIMARY KEY,
  status ENUM('aberto','fechado') DEFAULT 'fechado',
  valor_inicial DECIMAL(10,2) DEFAULT 0,
  valor_final DECIMAL(10,2) DEFAULT 0,
  aberto_em DATETIME,
  fechado_em DATETIME
);

CREATE TABLE venda_itens (
  id INT AUTO_INCREMENT PRIMARY KEY,
  venda_id INT,
  produto_id INT,
  quantidade DECIMAL(10,2),
  preco_unit DECIMAL(10,2),
  total DECIMAL(10,2),
  FOREIGN KEY (venda_id) REFERENCES vendas(id),
  FOREIGN KEY (produto_id) REFERENCES produtos(id)
);

CREATE TABLE retiradas (
  id INT AUTO_INCREMENT PRIMARY KEY,
  valor DECIMAL(10,2) NOT NULL,
  motivo ENUM('Consumo','Pagamento de boleto','Sangria','Outros') NOT NULL,
  observacao VARCHAR(255),
  criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE configuracoes (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nome_loja VARCHAR(100),
  cnpj VARCHAR(20),
  endereco VARCHAR(200),
  telefone VARCHAR(30),
  email VARCHAR(100)
);


