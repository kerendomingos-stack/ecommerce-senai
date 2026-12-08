export class MetodoPagamento {
  processar() {
    throw new Error("O método processar() precisa ser implementado pela classe filha!");
  }
}

export class PagamentoPix extends MetodoPagamento {
  processar(valorFormatado) {
    alert(`🟢 Gerando QR Code PIX no valor de ${valorFormatado}...\nPagamento aprovado em segundos!`);
    return true;
  }
}

export class PagamentoCartao extends MetodoPagamento {
  processar(valorFormatado) {
    const ultimosDigitos = prompt("💳 Digite os 4 últimos dígitos do cartão:");
    if (ultimosDigitos && ultimosDigitos.trim() !== "") {
      alert(`🔵 Contatando a operadora...\nPagamento de ${valorFormatado} aprovado no cartão final ${ultimosDigitos.trim()}.`);
      return true;
    }
    return false;
  }
}

export class PagamentoBoleto extends MetodoPagamento {
  processar(valorFormatado) {
    alert(`📄 Gerando Boleto no valor de ${valorFormatado}...\nO vencimento é em 3 dias úteis. A compra será liberada após a compensação.`);
    return true;
  }
}

export function criarPagamento(tipo) {
  switch (tipo) {
    case "pix":
      return new PagamentoPix();
    case "cartao":
      return new PagamentoCartao();
    case "boleto":
      return new PagamentoBoleto();
    default:
      throw new Error("Forma de pagamento inválida.");
  }
}