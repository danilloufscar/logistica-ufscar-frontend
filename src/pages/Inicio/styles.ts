import styled from 'styled-components'
import { Link } from 'react-router-dom'
import { cartao } from '@/components/ui'

export const Cabecalho = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  justify-content: space-between;
  gap: 16px 24px;
  p { margin-top: 6px; color: ${({ theme }) => theme.colors.textoSecundario}; line-height: 1.5; }
`

export const Acoes = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
`

export const Secao = styled.section`
  margin-top: 32px;
  h2 {
    margin-bottom: 12px;
    font-size: ${({ theme }) => theme.font.grupoMenu.size};
    font-weight: ${({ theme }) => theme.font.grupoMenu.weight};
    letter-spacing: 0.06em;
    text-transform: uppercase;
    color: ${({ theme }) => theme.colors.textoSecundario};
  }
`

export const Grade = styled.ul`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 260px), 1fr));
  gap: 16px;
  margin: 0;
  padding: 0;
  list-style: none;
`

export const Atalho = styled(Link)`
  ${cartao}
  display: grid;
  align-content: start;
  gap: 6px;
  height: 100%;
  padding: 20px;
  color: ${({ theme }) => theme.colors.texto};
  text-decoration: none;
  strong { font-size: ${({ theme }) => theme.font.textoForte.size}; font-weight: ${({ theme }) => theme.font.textoForte.weight}; }
  span { font-size: ${({ theme }) => theme.font.rotulo.size}; font-weight: 400; line-height: 1.5; color: ${({ theme }) => theme.colors.textoSecundario}; }
  &:hover { border-color: ${({ theme }) => theme.colors.destaque}; }
  &:hover strong { color: ${({ theme }) => theme.colors.destaque}; }
`
