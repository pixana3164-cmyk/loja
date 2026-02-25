document.getElementById('loginForm').addEventListener('submit', function(e) {
  e.preventDefault();

  const usuario = document.getElementById('usuario').value;
  const senha = document.getElementById('senha').value;

  // LOGIN SIMPLES (por enquanto)
  if (usuario === 'usuario' && senha === 'Netloja132') {
    window.location.href = 'index.html';
  } else {
    document.getElementById('erro').innerText = 'Usuário ou senha inválidos';
  }
});
const codigoMaster = "9999"; // seu código secreto

function fazerLogin() {
  const usuarioDigitado = document.getElementById("usuario").value;
  const senhaDigitada = document.getElementById("senha").value;

  const usuarioSalvo = localStorage.getItem("usuario") || "usuario";
  const senhaSalva = localStorage.getItem("senha") || "Netloja132";

  // login normal
  if (usuarioDigitado === usuarioSalvo && senhaDigitada === senhaSalva) {
    entrarSistema();
    return;
  }

  // login com código secreto master
  if (senhaDigitada === codigoMaster) {
    entrarSistema();
    return;
  }

  alert("Usuário, senha ou código secreto inválidos");
}

function entrarSistema() {
  localStorage.setItem("logado", "true");
  window.location.href = "index.html";
}