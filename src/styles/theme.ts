// Identidade SGLU: superfícies grafite e acentos âmbar e laranja. Tokens compartilhados.

export const theme = {
  colors: {
    destaque: '#FF955C',
    destaqueHover: '#FFB48A',
    destaqueClaro: '#38251C',
    textoSobreDestaqueClaro: '#FFBE97',
    fundo: '#0C0C0D',
    superficie: '#171718',
    sobreDestaque: '#241107',
    lateral: '#111112',
    borda: '#303032',
    bordaCampo: '#505054',
    texto: '#F5F3F0',
    textoSecundario: '#ABA8A5',
    textoMenu: '#CCC8C4',
    fundoHover: '#232323',
    linhaTabela: '#2A2929',
    obrigatorio: '#FF9CA7',
  },
  status: {
    CRIADO: { fundo: '#2A2929', texto: '#CCC8C4' },
    EM_SEPARACAO: { fundo: '#3B3020', texto: '#F5CE80' },
    DESPACHADO: { fundo: '#202F49', texto: '#A5C6FF' },
    EM_TRANSITO: { fundo: '#19363C', texto: '#82DAE5' },
    ENTREGUE: { fundo: '#1C362F', texto: '#88DDB4' },
    CANCELADO: { fundo: '#292B33', texto: '#BBC0CE' },
    ATRASADO: { fundo: '#40262E', texto: '#FFABB4' },
  },
  font: {
    family: "'Inter', system-ui, -apple-system, 'Segoe UI', sans-serif",
    titulo: { size: '28px', weight: 500 },
    subtitulo: { size: '18px', weight: 600 },
    texto: { size: '14px', weight: 400 },
    textoForte: { size: '14px', weight: 600 },
    rotulo: { size: '13px', weight: 600 },
    legenda: { size: '12px', weight: 400 },
    grupoMenu: { size: '11px', weight: 600 },
  },
  radius: {
    campo: '8px',
    cartao: '16px',
    pilula: '999px',
  },
  size: {
    controle: '44px',
    menuLateral: '248px',
  },
} as const

export type Theme = typeof theme
export type StatusVisual = keyof Theme['status']
