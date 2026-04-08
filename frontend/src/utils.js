export function formatarValor(valor) {
  if (!valor && valor !== 0) return '—';
  const num = Number(valor);
  if (num >= 1_000_000_000) return `€ ${(num / 1_000_000_000).toFixed(1).replace('.', ',')} bi`;
  if (num >= 1_000_000) return `€ ${(num / 1_000_000).toFixed(1).replace('.', ',')} mi`;
  if (num >= 1_000) return `€ ${(num / 1_000).toFixed(0)} mil`;
  return `€ ${num.toLocaleString('pt-BR')}`;
}

export const POSICOES = [
  'Goleiro',
  'Zagueiro',
  'Lateral-direito',
  'Lateral-esquerdo',
  'Volante',
  'Meio-campo',
  'Meia',
  'Ponta-direita',
  'Ponta-esquerda',
  'Atacante',
  'Centroavante',
];
