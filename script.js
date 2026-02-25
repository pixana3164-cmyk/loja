let statusCaixa = localStorage.getItem("statusCaixa") === "aberto";
let valorCaixa = parseFloat(localStorage.getItem("valorCaixa")) || 0;
let valorVendido = parseFloat(localStorage.getItem("valorVendido")) || 0;
// ===== VARIÁVEIS GLOBAIS DO CAIXA =====
let listaVenda = [];
let totalVenda = 0;
let codigoCorreto = "1234"


let totalVendaAtual = 0;

function mostrarAba(id) {
  document.querySelectorAll(".aba").forEach(aba => {
    aba.classList.remove("ativa");
  });

  const alvo = document.getElementById(id);
  if (alvo) {
    alvo.classList.add("ativa");
  }
}

function adicionarItem() {
  const nome = document.getElementById('produtoNome').value;
  const qtd = parseFloat(document.getElementById('produtoQtd').value);
  const preco = parseFloat(document.getElementById('produtoPreco').value);
  let produtos = JSON.parse(localStorage.getItem("produtos")) || [];

const produto = produtos.find(p => p.nome === nome);

if (!produto) {
    alert("Produto não encontrado no estoque");
    return;
}

if (produto.estoque < qtd) {
    alert("Estoque insuficiente");
    return;
}

// 🔥 AQUI O ESTOQUE BAIXA (SEM ERRO)
produto.estoque -= qtd;

// salva imediatamente
localStorage.setItem("produtos", JSON.stringify(produtos));

  if (!nome || qtd <= 0 || preco <= 0) {
    alert('Preencha todos os campos corretamente');
    return;
  }

  const totalItem = qtd * preco;
  totalVenda += totalItem;

  const linha = document.createElement('tr');
  linha.innerHTML = `
    <td>${nome}</td>
    <td>${qtd}</td>
    <td>R$ ${preco.toFixed(2)}</td>
    <td>R$ ${totalItem.toFixed(2)}</td>
  `;

  document.getElementById('listaItens').appendChild(linha);
  document.getElementById('totalVenda').innerText = totalVenda.toFixed(2);

  // limpa campos
  document.getElementById('produtoNome').value = '';
  document.getElementById('produtoQtd').value = 1;
  document.getElementById('produtoPreco').value = '';
}
let caixaAberto = false;


let totalVendido = 0;
function abrirCaixa() {
  let produtos = JSON.parse(localStorage.getItem("produtos")) || [];

  if (produtos.length === 0) {
    alert("❌ Não é possível abrir o caixa sem produtos cadastrados.");
    return;
  }

  document.getElementById("statusCaixa").innerText = "ABERTO";
}
// ADICIONAR PRODUTO (simulação)
function adicionarProduto() {
  if (!caixaAberto) {
    alert('Abra o caixa primeiro');
    return;
  }

  const codigo = document.getElementById('codigoProduto').value;
  const qtd = parseFloat(document.getElementById('quantidade').value);
  let produtos = JSON.parse(localStorage.getItem("produtos")) || [];

const produto = produtos.find(p => p.nome === nome);

if (!produto) {
    alert("Produto não encontrado no estoque");
    return;
}

if (produto.estoque < qtd) {
    alert("Estoque insuficiente");
    return;
}

// 🔥 AQUI O ESTOQUE BAIXA (SEM ERRO)
produto.estoque -= qtd;

// salva imediatamente
localStorage.setItem("produtos", JSON.stringify(produtos));
  if (!codigo || !qtd) {
    alert('Informe produto e quantidade');
    return;
    if (document.getElementById("statusCaixa").innerText !== "ABERTO") {
  alert("Abra o caixa antes de vender.");
  return;
}

  }

  // SIMULAÇÃO DE PREÇO
  const precoUnitario = 10;
  const totalItem = precoUnitario * qtd;

  totalVenda += totalItem;

  document.getElementById('totalVenda').innerText =
    totalVenda.toFixed(2).replace('.', ',');

  const linha = document.createElement('tr');
  linha.innerHTML = `
    <td>${codigo}</td>
    <td>${qtd}</td>
    <td>R$ ${totalItem.toFixed(2).replace('.', ',')}</td>
  `;

  document.getElementById('listaItens').appendChild(linha);

  document.getElementById('codigoProduto').value = '';
  document.getElementById('quantidade').value = '';
}

// FINALIZAR VENDA

function finalizarVenda() {
  if (!statusCaixa) {
    alert("Abra o caixa primeiro.");
    return;
  }

  if (itensVenda.length === 0) {
    alert("Nenhum produto na venda.");
    return;
  }

  const pagamento = document.getElementById("pagamento").value;

  if (pagamento === "Dinheiro") {
    const pago = parseFloat(document.getElementById("valorPago").value) || 0;
    if (pago < totalVenda) {
      alert("Valor pago insuficiente.");
      return;
    }
  }

  let produtos = JSON.parse(localStorage.getItem("produtos")) || [];
  console.log("ITENS DA VENDA:", itensVenda);
  console.log("PRODUTOS NO ESTOQUE:", produtos);
   

  itensVenda.forEach(item => {
    const produto = produtos.find(p => p.nome === item.nome);
      if (produto.nome === item.nome) {

            // proteção total
            const estoqueAtual = Number(produto.estoque);
            const qtdVendida = Number(item.quantidade);

            if (!isNaN(estoqueAtual) && !isNaN(qtdVendida)) {
                produto.estoque = estoqueAtual - qtdVendida;
                if (produto.estoque < 0) produto.estoque = 0;
            }

        }

        let vendas = JSON.parse(localStorage.getItem("vendas")) || [];

const novaVenda = {
  data: new Date().toLocaleString(),
  itens: itensVenda,
  total: totalVenda,
  pagamento: document.getElementById("pagamento").value
};

vendas.push(novaVenda);
localStorage.setItem("vendas", JSON.stringify(vendas));
  });

  localStorage.setItem("produtos", JSON.stringify(produtos));
  listarEstoque();//atuliza a tela

 let valorVendidoHoje = parseFloat(localStorage.getItem("valorVendidoHoje")) || 0;
let valorCaixa = parseFloat(localStorage.getItem("valorCaixa")) || 0;

valorVendidoHoje += totalVenda;
valorCaixa += totalVenda;

localStorage.setItem("valorVendidoHoje", valorVendidoHoje);
localStorage.setItem("valorCaixa", valorCaixa);

document.getElementById("valorVendido").innerText = valorVendidoHoje.toFixed(2);
document.getElementById("valorCaixa").innerText = valorCaixa.toFixed(2);

  // LIMPA A VENDA COMPLETA
  itensVenda = [];
  totalVenda = 0;

  document.getElementById("listaItens").innerHTML = "";
  document.getElementById("totalVenda").innerText = "0.00";
  document.getElementById("valorPago").value = "";
  document.getElementById("troco").innerText = "0.00";


}

// CONTROLE DE ABAS
function mostrarAba(id) {
  const abas = document.querySelectorAll('.aba');
  abas.forEach(aba => aba.classList.remove('ativa'));

  const abaSelecionada = document.getElementById(id);
  if (abaSelecionada) {
    abaSelecionada.classList.add('ativa');
  }
}

let produtos = [];

function cadastrarProduto() {

  let produtos = JSON.parse(localStorage.getItem("produtos")) || [];

  const produto = {
    codigo: document.getElementById("pCodigo").value.trim(),
    codigoBarras: document.getElementById("pCodigoBarras").value.trim(),
    nome: document.getElementById("pNome").value.trim(),
    fornecedor: document.getElementById("pFornecedor").value.trim(),
    tipo: document.getElementById("pTipo").value,
    preco: Number(document.getElementById("pPreco").value) || 0,
    estoque: Number(document.getElementById("pEstoque").value) || 0,
    estoqueMin: Number(document.getElementById("pEstoqueMin").value) || 1,
    validade: document.getElementById("pValidade").value
  };

  // validação básica
  if (!produto.nome || !produto.codigo) {
    alert("⚠️ Preencha ao menos código e nome do produto");
    return;
  }

  produtos.push(produto);
  localStorage.setItem("produtos", JSON.stringify(produtos));

  alert("✅ Produto cadastrado com sucesso!");

  listarProdutos(); // atualiza a tabela
  listarEstoque();
}

   function listarProdutos() {
  const tabela = document.getElementById("listaProdutos");
  if (!tabela) return;

  tabela.innerHTML = "";

  let produtos = JSON.parse(localStorage.getItem("produtos")) || [];

  produtos.forEach(p => {
    const tr = document.createElement("tr");

    tr.innerHTML = `
      <td>${p.nome}</td>
      <td>${p.codigo}</td>
      <td>${p.barras || "-"}</td>
      <td>${p.fornecedor || "-"}</td>
      <td>${p.tipo}</td>
      <td>R$ ${p.preco.toFixed(2)}</td>
      <td>${p.estoque}</td>
      <td>${p.validade || "-"}</td>
    `;

    tabela.appendChild(tr);
  });
}

function limparFormulario() {
  pCodigo.value = "";
  pCodigoBarras.value = "";
  pNome.value = "";
  pFornecedor.value = "";
  pPreco.value = "";
  pEstoque.value = "";
  pEstoqueMin.value = 1;
  pValidade.value = "";
}

function mostrarAba(id) {
  document.querySelectorAll(".aba").forEach(aba => {
    aba.classList.remove("ativa");
  });

  const selecionada = document.getElementById(id);
  if (selecionada) {
    selecionada.classList.add("ativa");
  }
}
 
// USUÁRIO
function alterarSenha() {
  let senha = document.getElementById("novaSenha").value;
  if (!senha) return alert("Digite uma senha");

  localStorage.setItem("senhaSistema", senha);
  alert("Senha alterada com sucesso");
}

function logout() {
  alert("Saindo do sistema");
  location.reload();
}

// EMPRESA
function salvarEmpresa() {
  let empresaSalva = localStorage.getItem("empresa");

  if (empresaSalva) {
    alert("A empresa já foi cadastrada e não pode ser alterada.");
    return;
  }

  const empresa = {
    nome: document.getElementById("nomeEmpresa").value,
    cnpj: document.getElementById("cnpj").value,
    endereco: document.getElementById("endereco").value,
    telefone: document.getElementById("telefone").value,
    email: document.getElementById("email").value
  };

  if (!empresa.nome || !empresa.cnpj) {
    alert("Preencha pelo menos Nome da empresa e CNPJ");
    return;
  }

  localStorage.setItem("empresa", JSON.stringify(empresa));
  alert("Empresa cadastrada com sucesso!");
}
// NOTA FISCAL
function salvarNota() {
  let nota = {
    tipo: tipoNota.value,
    serie: serieNota.value,
    numero: numeroNota.value
  };

  localStorage.setItem("notaFiscal", JSON.stringify(nota));
  alert("Configuração de nota fiscal salva");
}

// RESET
function resetarVendas() {
  if (confirm("Apagar todas as vendas?")) {
    localStorage.removeItem("vendas");
    alert("Vendas apagadas");
  }
}

function resetarProdutos() {
  if (confirm("Apagar todos os produtos?")) {
    localStorage.removeItem("produtos");
    alert("Produtos apagados");
  }
}
let retiradas = [];
    document.getElementById("valorCaixaRel").innerText = valorCaixa.toFixed(2);

function registrarRetirada() {
  const valor = parseFloat(document.getElementById("valorRetirada").value);
  const motivo = document.getElementById("motivoRetirada").value;
  const obs = document.getElementById("obsRetirada").value;

  if (!valor || valor <= 0) {
    alert("Informe um valor válido");
    return;
  }
fetch("http://localhost:3000/retiradas", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({
    valor,
    motivo,
    observacao: obs
  })
});

  if (valor > valorCaixa) {
    alert("Valor maior que o disponível em caixa");
    return;
  }

  valorCaixa -= valor;
  document.getElementById("valorCaixa").innerText = valorCaixa.toFixed(2);

  retiradas.push({
    data: new Date().toLocaleString(),
    valor,
    motivo,
    obs
    
  });

  alert("Retirada registrada com sucesso");

  document.getElementById("valorRetirada").value = "";
  document.getElementById("obsRetirada").value = "";
}
function buscarProdutoCaixa() {
  let codigo = document.getElementById("codigoProduto").value;
  let produtos = JSON.parse(localStorage.getItem("produtos")) || [];

  let produto = produtos.find(p =>
    p.codigo === codigo || p.codigoBarras === codigo
  );

  if (!produto) return;

  document.getElementById("precoProduto").value =
    `R$ ${produto.preco.toFixed(2)} / ${produto.tipo}`;

  document.getElementById("quantidade").value = "";
  document.getElementById("totalItem").value = "R$ 0,00";

  // guarda temporariamente
  window.produtoSelecionado = produto;
}
 function calcularTotalItem() {
  let qtd = parseFloat(document.getElementById("quantidade").value);
  let produto = window.produtoSelecionado;

  if (!produto || isNaN(qtd)) return;

  let total = 0;

  if (produto.tipo === "kg" || produto.tipo === "litro") {
    total = produto.preco * qtd;
  } else {
    total = produto.preco * qtd;
  }

  document.getElementById("totalItem").value =
    `R$ ${total.toFixed(2)}`;
}
let itensVenda = [];


function adicionarProduto() {
  if (!statusCaixa) {
    alert("Abra o caixa primeiro.");
    return;
  }

  const codigo = document.getElementById("codigoProduto").value;
  const qtd = Number(document.getElementById("quantidade").value);

  if (!codigo || !qtd || qtd <= 0) {
    alert("Preencha código e quantidade.");
    return;
  }

  const produtos = JSON.parse(localStorage.getItem("produtos")) || [];
  const produto = produtos.find(
    p => p.codigo === codigo || p.codigoBarras === codigo
  );

  if (!produto) {
    alert("Produto não encontrado.");
    return;
  }

  if (produto.estoque < qtd) {
    alert("Estoque insuficiente.");
    return;
  }

  const valorItem = produto.preco * qtd;

  itensVenda.push({
    nome: produto.nome,
    quantidade: qtd,
    total: valorItem
  });

  totalVenda += valorItem;
  
  atualizarListaVenda();
}
function atualizarTabelaVenda() {
  const tbody = document.getElementById("listaItens");
  tbody.innerHTML = "";

  vendaAtual.forEach((item, index) => {
    tbody.innerHTML += `
      <tr>
        <td>${item.nome}</td>
        <td>${item.quantidade}</td>
        <td>R$ ${item.subtotal.toFixed(2)}</td>
        <td>
          <button onclick="removerItem(${index})">❌</button>
        </td>
      </tr>
    `;
  });

  document.getElementById("totalVenda").innerText = totalVenda.toFixed(2);
}
 function cancelarVenda() {
  vendaAtual = [];
  totalVenda = 0;
  atualizarTabelaVenda();
}


 function abrirCaixa() {
  const valorInicial = parseFloat(document.getElementById("valorInicialCaixa").value);

  if (!valorInicial || valorInicial < 0) {
    alert("Informe o valor inicial do caixa");
    return;
  }

  statusCaixa = true;
  localStorage.setItem("statusCaixa", "aberto");

  // zera os valores do dia
  localStorage.setItem("valorVendidoHoje", 0);
  localStorage.setItem("valorCaixa", valorInicial);

  document.getElementById("statusCaixa").innerText = "ABERTO";
  document.getElementById("valorVendido").innerText = "0.00";
  document.getElementById("valorCaixa").innerText = valorInicial.toFixed(2);

  alert("Caixa aberto com sucesso!");
}


function listarEstoque() {
  const produtos = JSON.parse(localStorage.getItem("produtos")) || [];
  const busca = document.getElementById("buscaEstoque").value.toLowerCase();
  const tbody = document.getElementById("listaEstoque");

  tbody.innerHTML = "";
  const hoje = new Date();

  produtos.forEach(produto => {
    const textoBusca = `
      ${produto.nome}
      ${produto.codigo}
      ${produto.codigoBarras}
    `.toLowerCase();

    if (!textoBusca.includes(busca)) return;

    let status = "OK";
    let classe = "";

    const validade = produto.validade ? new Date(produto.validade) : null;

    if (validade) {
      const diffDias = (validade - hoje) / (1000 * 60 * 60 * 24);

      if (diffDias < 0) {
        status = "VENCIDO";
        classe = "alerta-vermelho";
      } else if (diffDias <= 7) {
        status = "PRÓX. VALIDADE";
        classe = "alerta-laranja";
      }
    }

    if (produto.estoque <= produto.estoqueMin) {
      status = "ESTOQUE BAIXO";
      classe = "alerta-amarelo";
    }

    const tr = document.createElement("tr");
    tr.className = classe;

    tr.innerHTML = `
      <td>${produto.nome}</td>
      <td>${produto.codigo}</td>
      <td>${produto.tipo}</td>
      <td>${produto.estoque}</td>
      <td>${produto.estoqueMin}</td>
      <td>${produto.validade || "-"}</td>
      <td>${status}</td>
    `;

    tbody.appendChild(tr);
  });
}
function atualizarListaVenda() {
  const tbody = document.getElementById("listaItens");
  tbody.innerHTML = "";

  itensVenda.forEach(item => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${item.nome}</td>
      <td>${item.qtd}</td>
      <td>R$ ${item.total.toFixed(2)}</td>
    `;
    tbody.appendChild(tr);
  });

  document.getElementById("totalVenda").innerText = totalVenda.toFixed(2);
}
// function finalizarVenda() {
//   ...
// }

 function cancelarVenda() {
  if (itensVenda.length === 0) {
    alert("Não há venda para cancelar.");
    return;
  }

  if (!confirm("Deseja cancelar a venda atual?")) {
    return;
  }

  itensVenda = [];
  totalVenda = 0;

  document.getElementById("listaItens").innerHTML = "";
  document.getElementById("totalVenda").innerText = "0.00";

  alert("Venda cancelada com sucesso.");
} 
function verificarPagamento() {
  const pagamento = document.getElementById("pagamento").value;
  const area = document.getElementById("areaDinheiro");

  if (pagamento === "Dinheiro") {
    area.style.display = "block";
  } else {
    area.style.display = "none";
    document.getElementById("troco").innerText = "0.00";
    document.getElementById("valorPago").value = "";
  }
}
document.getElementById("valorPago").addEventListener("input", () => {
  const pago = parseFloat(document.getElementById("valorPago").value) || 0;
  const troco = pago - totalVenda;

  document.getElementById("troco").innerText =
    troco > 0 ? troco.toFixed(2) : "0.00";
});
function fecharCaixa() {
  if (!statusCaixa) {
    alert("O caixa já está fechado.");
    return;
  }

  const confirmar = confirm(
    "Deseja fechar o caixa?\n\n" +
    "Total vendido: R$ " + valorVendido.toFixed(2) +
    "\nEm caixa: R$ " + valorCaixa.toFixed(2)
  );

  if (!confirmar) return;

  statusCaixa = false;
  localStorage.setItem("statusCaixa", "fechado");

  document.getElementById("statusCaixa").innerText = "FECHADO";

  alert("🔒 Caixa fechado com sucesso!");
}
function atualizarListaCaixa() {
  const lista = document.getElementById("listaItens");
  lista.innerHTML = "";

  itensVenda.forEach((item, index) => {
    lista.innerHTML += `
      <tr>
        <td>${item.nome}</td>
        <td>${item.quantidade}</td>
        <td>R$ ${item.total.toFixed(2)}</td>
        <td>
          <button class="btn-vermelho" onclick="removerItem(${index})">❌</button>
        </td>
      </tr>
    `;
  });

  document.getElementById("totalVenda").innerText = totalVenda.toFixed(2);
}

function removerItem(index) {
  const item = itensVenda[index];

  totalVenda -= item.total;

  itensVenda.splice(index, 1);

  atualizarListaCaixa();
}
// const item = itensVenda[index];
// totalVenda -= item.total;
// itensVenda.splice(index, 1);
// atualizarListaCaixa();

  function alterarUsuario() {
  fetch("http://localhost:3000/alterar-usuario", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      novoUsuario: novoUsuario.value,
      novaSenha: novaSenha.value,
      codigo: codigo.value
    })
  })
  .then(res => res.json())
  .then(data => {
    if (data.erro) {
      alert(data.erro);
    } else {
      alert("Alterado com sucesso!");
    }
  });
}
function salvarConfig() {
  let empresaSalva = localStorage.getItem("empresa");

  if (empresaSalva) {
    alert("A empresa já foi cadastrada e não pode ser alterada.");
    return;
  }

  const empresa = {
    nome: document.getElementById("nome_loja").value,
    cnpj: document.getElementById("cnpj").value,
    endereco: document.getElementById("endereco").value,
    telefone: document.getElementById("telefone").value,
    email: document.getElementById("email").value
  };

  if (!empresa.nome || !empresa.cnpj) {
    alert("Preencha Nome da loja e CNPJ");
    return;
  }

  localStorage.setItem("empresa", JSON.stringify(empresa));
  alert("Empresa cadastrada com sucesso!");

  bloquearCamposEmpresa();
}

function atualizarRelatorios() {
  let vendas = JSON.parse(localStorage.getItem("vendas")) || [];
  let retiradas = JSON.parse(localStorage.getItem("retiradas")) || [];

  let total = 0;
  let dinheiro = 0;
  let pix = 0;
  let credito = 0;
  let debito = 0;
  let recorde = 0;

  vendas.forEach(v => {
    let valor = Number(v.total) || 0;
    let pag = (v.pagamento || "").toLowerCase();

    total += valor;
    if (valor > recorde) recorde = valor;

    if (pag === "dinheiro") dinheiro += valor;
    else if (pag === "pix") pix += valor;
    else if (pag === "crédito" || pag === "credito") credito += valor;
    else if (pag === "débito" || pag === "debito") debito += valor;
  });

  let totalRetiradas = 0;
  retiradas.forEach(r => {
    totalRetiradas += Number(r.valor) || 0;
  });

  document.getElementById("totalDia").innerText = total.toFixed(2);
  document.getElementById("qtdVendas").innerText = vendas.length;
  document.getElementById("recordeDia").innerText = recorde.toFixed(2);

  document.getElementById("relDinheiro").innerText = dinheiro.toFixed(2);
  document.getElementById("relPix").innerText = pix.toFixed(2);
  document.getElementById("relCredito").innerText = credito.toFixed(2);
  document.getElementById("relDebito").innerText = debito.toFixed(2);

  document.getElementById("totalRetiradas").innerText = totalRetiradas.toFixed(2);

  atualizarHistorico();
}

function atualizarHistorico() {
  let vendas = JSON.parse(localStorage.getItem("vendas")) || [];
  let tbody = document.getElementById("listaRelatorios");

  if (!tbody) {
    console.error("ID listaRelatorios não encontrado");
    return;
  }

  tbody.innerHTML = "";

  vendas.forEach(venda => {
    if (!venda.itens) return; // evita erro com vendas antigas

    venda.itens.forEach(item => {
      let tr = document.createElement("tr");
      tr.innerHTML = `
        <td>${venda.data}</td>
        <td>${item.nome}</td>
        <td>${venda.pagamento}</td>
      `;
      tbody.appendChild(tr);
    });
  });
}
function mostrarAba(nome) {
  document.querySelectorAll(".aba").forEach(a => a.style.display = "none");
  document.getElementById(nome).style.display = "block";

  if (nome === "relatorios") {
    atualizarRelatorios();
  }
}
function carregarEmpresa() {
  const empresa = JSON.parse(localStorage.getItem("empresa"));

  if (empresa) {
    document.getElementById("nomeEmpresa").value = empresa.nome;
    document.getElementById("cnpj").value = empresa.cnpj;
    document.getElementById("endereco").value = empresa.endereco;
    document.getElementById("telefone").value = empresa.telefone;
    document.getElementById("email").value = empresa.email;

    document.getElementById("nomeEmpresa").disabled = true;
    document.getElementById("cnpj").disabled = true;
    document.getElementById("endereco").disabled = true;
    document.getElementById("telefone").disabled = true;
    document.getElementById("email").disabled = true;
  }
}
function salvarUsuario() {
  const empresa = localStorage.getItem("empresa");

  if (!empresa) {
    alert("Cadastre a empresa primeiro.");
    return;
  }

  const novoUsuario = document.getElementById("novoUsuario").value;
  const novaSenha = document.getElementById("novaSenha").value;
  const codigo = document.getElementById("codigoSecreto").value;

  if (!novoUsuario || !novaSenha || !codigo) {
    alert("Preencha todos os campos.");
    return;
  }

  if (codigo !== CODIGO_SECRETO) {
    alert("Código secreto incorreto.");
    return;
  }

  localStorage.setItem("usuario", novoUsuario);
  localStorage.setItem("senha", novaSenha);

  alert("Usuário alterado com sucesso!");
}
function carregarUsuario() {
  const usuario = localStorage.getItem("usuario") || "admin";
  document.getElementById("usuarioLogado").innerText = usuario;
}