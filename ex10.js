async function buscarPost(url) {
  if (typeof url !== "string" || !url.trim().startsWith("http")) {
    throw new Error("URL inválida informada para requisição.");
  }

  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(`Falha HTTP: status ${response.status} (${response.statusText})`);
  }

  return await response.json();
}

async function executarTestes() {
  console.log("=== Testes Exercício 10 (Consumo de API com fetch) ===");

  const cenarios = [
    {
      rotulo: "Válida (endpoint público)",
      url: "https://jsonplaceholder.typicode.com/posts/1",
    },
    {
      rotulo: "Fronteira / Erro HTTP 404 (recurso inexistente)",
      url: "https://jsonplaceholder.typicode.com/posts/999999",
    },
    {
      rotulo: "Inválida (URL malformada)",
      url: "endereco-invalido",
    },
  ];

  for (const cenario of cenarios) {
    try {
      const dados = await buscarPost(cenario.url);
      console.log(`[${cenario.rotulo}] Sucesso -> id=${dados.id}, title="${dados.title}"`);
    } catch (erro) {
      console.log(`[${cenario.rotulo}] Falha tratada -> ${erro.message}`);
    }
  }
}

executarTestes();