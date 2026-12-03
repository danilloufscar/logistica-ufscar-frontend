import styled from 'styled-components'
import { cartao, ocultoVisualmente } from '@/components/ui'

export const Cabecalho = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  justify-content: space-between;
  gap: 16px 24px;
`

export const Filtros = styled.form`
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  gap: 12px;
  > div { width: 150px; }
  @media (max-width: 600px) { width: 100%; > div { flex: 1 1 140px; width: auto; } }
`

export const Indicadores = styled.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 16px;
  margin-top: 24px;
  @media (max-width: 900px) { grid-template-columns: minmax(0, 1fr); }
`

export const Indicador = styled.section`
  ${cartao}
  padding: 24px;
  h2 { font-size: ${({ theme }) => theme.font.rotulo.size}; font-weight: ${({ theme }) => theme.font.rotulo.weight}; color: ${({ theme }) => theme.colors.textoSecundario}; }
  p { margin-top: 6px; font-size: ${({ theme }) => theme.font.legenda.size}; color: ${({ theme }) => theme.colors.textoSecundario}; }
`

export const Valor = styled.strong<{ $destaque?: boolean }>`
  display: block;
  margin-top: 10px;
  font-size: 32px;
  font-weight: 700;
  line-height: 1.1;
  color: ${({ theme, $destaque }) => ($destaque ? theme.colors.destaque : theme.colors.texto)};
`

export const PorStatus = styled.section`
  ${cartao}
  margin-top: 24px;
  padding: 24px;
  h2 { font-size: ${({ theme }) => theme.font.subtitulo.size}; font-weight: ${({ theme }) => theme.font.subtitulo.weight}; }
`

/** Uma linha por status: rótulo, barra proporcional e quantidade. A barra é só visual. */
export const Barras = styled.table`
  width: 100%;
  margin-top: 12px;
  border-collapse: collapse;
  caption { ${ocultoVisualmente} }
  th, td { padding: 6px 0; }
  th { width: 156px; text-align: left; font-weight: 400; white-space: nowrap; }
  td:last-child { width: 56px; text-align: right; font-weight: 600; font-variant-numeric: tabular-nums; }
  @media (max-width: 600px) { th { width: 112px; } }
`

export const Trilho = styled.div`
  height: 12px;
  border-radius: ${({ theme }) => theme.radius.pilula};
  background: ${({ theme }) => theme.colors.fundoHover};
  overflow: hidden;
`

export const Preenchimento = styled.div<{ $largura: number }>`
  width: ${({ $largura }) => $largura}%;
  min-width: ${({ $largura }) => ($largura > 0 ? '12px' : '0')};
  height: 100%;
  border-radius: inherit;
  background: ${({ theme }) => theme.colors.destaque};
`

export const Nota = styled.p`
  margin-top: 16px;
  font-size: ${({ theme }) => theme.font.legenda.size};
  line-height: 1.5;
  color: ${({ theme }) => theme.colors.textoSecundario};
`

export const Estado = styled.div`
  ${cartao}
  margin-top: 24px;
  padding: 24px;
  color: ${({ theme }) => theme.colors.textoSecundario};
  button { margin-top: 12px; }
`
