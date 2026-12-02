function validarFormulario(nome, email) {
  const erros = [];
  const nomeLimpo = nome.trim();
  const emailLimpo = email.trim();

  if (nomeLimpo.length < 2) {
    erros.push("O nome deve ter pelo menos 2 caracteres.");
  }

  const arrobaIndex = emailLimpo.indexOf("@");
  const pontoDepoisArroba = emailLimpo.indexOf(".", arrobaIndex);
  if (
    !emailLimpo ||
    arrobaIndex <= 0 ||
    pontoDepoisArroba <= arrobaIndex + 1 ||
    emailLimpo.endsWith(".")
  ) {
    erros.push("Informe um e-mail válido (ex.: usuario@dominio.com).");
  }

  return {
    valido: erros.length === 0,
    erros,
    dados: { nome: nomeLimpo, email: emailLimpo },
  };
}

document.addEventListener("DOMContentLoaded", () => {
  const formulario = document.getElementById("formCadastro");
  const inputNome = document.getElementById("nome");
  const inputEmail = document.getElementById("email");
  const caixaMensagem = document.getElementById("mensagem");

  formulario.addEventListener("submit", (evento) => {
    evento.preventDefault(); // Impede recarregamento da página

    const resultado = validarFormulario(inputNome.value, inputEmail.value);

    if (resultado.valido) {
      caixaMensagem.className = "sucesso";
      caixaMensagem.textContent = `Cadastro enviado com sucesso! Nome: ${resultado.dados.nome} | E-mail: ${resultado.dados.email}`;
      formulario.reset();
    } else {
      caixaMensagem.className = "erro";
      caixaMensagem.textContent = `Erro: ${resultado.erros.join(" ")}`;
    }
  });
});