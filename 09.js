/*
 * Explicação do Paradigma Funcional:
 * No paradigma funcional, evitamos alterar (mutar) dados originais e preferimos
 * encadear funções puras (como filter e reduce) que recebem uma entrada e
 * devolvem um novo resultado sem efeitos colaterais.
 * - filter: seleciona apenas os elementos que atendem a uma condição, gerando um novo array.
 * - reduce: acumula os elementos do array em um único valor final (neste caso, a soma).
 */

function calcularTotalAprovados(pedidos) {
  if (!Array.isArray(pedidos)) {
    throw new TypeError("A lista de pedidos deve ser um array.");
  }

  return pedidos
    .filter(
      (pedido) =>
        pedido &&
        typeof pedido.status === "string" &&
        pedido.status.trim().toLowerCase() === "aprovado" &&
        typeof pedido.valor === "number" &&
        pedido.valor >= 0
    )
    .reduce((acumulador, pedido) => acumulador + pedido.valor, 0);
}

function executarTestes() {
  console.log("=== Testes Exercício 09 (Filtro de Pedidos) ===");

  const pedidosValidos = [
    { id: 1, status: "aprovado", valor: 120.5 },
    { id: 2, status: "pendente", valor: 300.0 },
    { id: 3, status: "APROVADO", valor: 79.5 },
    { id: 4, status: "cancelado", valor: 50.0 },
    { id: 5, status: "  aprovado ", valor: 0 }, // Fronteira: valor 0
  ];

  console.log("[Válida] Total aprovados:", calcularTotalAprovados(pedidosValidos));
  console.log("[Fronteira - array vazio]:", calcularTotalAprovados([]));
  console.log(
    "[Fronteira - nenhum aprovado]:",
    calcularTotalAprovados([{ id: 1, status: "pendente", valor: 100 }])
  );

  try {
    calcularTotalAprovados("nao-e-array");
  } catch (erro) {
    console.log("[Inválida - não é array] Erro tratado ->", erro.message);
  }
}

executarTestes();