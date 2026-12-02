function calcularDesconto(total) {
  if (typeof total !== "number" || Number.isNaN(total) || !Number.isFinite(total)) {
    throw new TypeError("O valor total deve ser um número válido.");
  }
  if (total < 0) {
    throw new RangeError("O valor total não pode ser negativo.");
  }

  let percentual = 0;
  if (total >= 200) {
    percentual = 0.10;
  } else if (total >= 100) {
    percentual = 0.05;
  }

  const valorDesconto = Number((total * percentual).toFixed(2));
  const totalFinal = Number((total - valorDesconto).toFixed(2));

  return {
    totalOriginal: total,
    percentualDesconto: percentual * 100,
    valorDesconto,
    totalFinal,
  };
}

function executarTestes() {
  console.log("=== Testes Exercício 07 (Calculadora de Desconto) ===");

  const casos = [
    { rotulo: "Fronteira (total = 0)", valor: 0 },
    { rotulo: "Fronteira (99.99 - sem desconto)", valor: 99.99 },
    { rotulo: "Fronteira (100.00 - 5%)", valor: 100 },
    { rotulo: "Válida (150.00 - 5%)", valor: 150 },
    { rotulo: "Fronteira (199.99 - 5%)", valor: 199.99 },
    { rotulo: "Fronteira (200.00 - 10%)", valor: 200 },
    { rotulo: "Válida (350.00 - 10%)", valor: 350 },
    { rotulo: "Inválida (negativo)", valor: -10 },
    { rotulo: "Inválida (string)", valor: "100" },
    { rotulo: "Inválida (NaN)", valor: NaN },
  ];

  for (const caso of casos) {
    try {
      const resultado = calcularDesconto(caso.valor);
      console.log(`[${caso.rotulo}]`, resultado);
    } catch (erro) {
      console.log(`[${caso.rotulo}] Erro tratado -> ${erro.name}: ${erro.message}`);
    }
  }
}

executarTestes();