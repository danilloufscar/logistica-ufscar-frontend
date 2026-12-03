/** Telefone com DDD: 10 dígitos (fixo) ou 11 (celular). */
const MAXIMO_DIGITOS = 11

function apenasDigitos(valor: string) {
  return valor.replace(/\D/g, '')
}

/**
 * Máscara de telefone aplicada enquanto se digita: descarta o que não for número
 * e formata como (xx) xxxx-xxxx (fixo) ou (xx) xxxxx-xxxx (celular).
 */
export function formatarTelefone(valor: string): string {
  const digitos = apenasDigitos(valor).slice(0, MAXIMO_DIGITOS)
  if (digitos.length <= 2) return digitos && `(${digitos}`
  const ddd = digitos.slice(0, 2)
  const numero = digitos.slice(2)
  if (numero.length <= 4) return `(${ddd}) ${numero}`
  const corte = numero.length === 9 ? 5 : 4
  return `(${ddd}) ${numero.slice(0, corte)}-${numero.slice(corte)}`
}

/** Verdadeiro quando o telefone tem DDD e número completos (10 ou 11 dígitos). */
export function telefoneCompleto(valor: string): boolean {
  const total = apenasDigitos(valor).length
  return total === 10 || total === 11
}

/** Formata o campo no lugar, mantendo o cursor logo depois do mesmo dígito em que estava. */
export function aplicarMascaraTelefone(campo: HTMLInputElement) {
  const formatado = formatarTelefone(campo.value)
  if (formatado === campo.value) return
  const digitosAntesDoCursor = apenasDigitos(campo.value.slice(0, campo.selectionStart ?? campo.value.length)).length
  campo.value = formatado
  let posicao = 0
  for (let contados = 0; posicao < formatado.length && contados < digitosAntesDoCursor; posicao++) {
    if (/\d/.test(formatado[posicao])) contados++
  }
  campo.setSelectionRange(posicao, posicao)
}
