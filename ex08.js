class Produto {
  constructor(nome, preco) {
    if (typeof nome !== "string" || nome.trim().length === 0) {
      throw new Error("O nome do produto é obrigatório.");
    }
    if (typeof preco !== "number" || Number.isNaN(preco) || preco <= 0) {
      throw new Error("O preço do produto deve ser um número maior que zero.");
    }

    this.nome = nome.trim();
    this.preco = preco;
  }

  aplicarDesconto(percentual) {
    if (
      typeof percentual !== "number" ||
      Number.isNaN(percentual) ||
      percentual < 0 ||
      percentual > 100
    ) {
      throw new Error("O percentual de desconto deve estar entre 0 e 100.");
    }

    const desconto = this.preco * (percentual / 100);
    return Number((this.preco - desconto).toFixed(2));
  }
}

function executarTestes() {
  console.log("=== Testes Exercício 08 (Classe Produto) ===");

  // Válidas e fronteiras
  const notebook = new Produto("Notebook", 3000);
  console.log("[Válida] Desconto 15%:", notebook.aplicarDesconto(15));
  console.log("[Fronteira] Desconto 0%:", notebook.aplicarDesconto(0));
  console.log("[Fronteira] Desconto 100%:", notebook.aplicarDesconto(100));

  // Inválidas
  const invalidos = [
    () => new Produto("   ", 100),
    () => new Produto("Mouse", 0),
    () => new Produto("Mouse", -50),
    () => notebook.aplicarDesconto(-5),
    () => notebook.aplicarDesconto(101),
  ];

  invalidos.forEach((fn, idx) => {
    try {
      fn();
      console.log(`[Inválida #${idx + 1}] Falhou: deveria ter lançado erro.`);
    } catch (erro) {
      console.log(`[Inválida #${idx + 1}] Erro tratado -> ${erro.message}`);
    }
  });
}

executarTestes();