import styled from 'styled-components'
import { NavLink } from 'react-router-dom'

export const Shell = styled.div`
  min-height: 100dvh;
  display: grid;
  grid-template-columns: ${({ theme }) => theme.size.menuLateral} minmax(0, 1fr);
  @media (max-width: 760px) { grid-template-columns: 1fr; }
`

export const SkipLink = styled.a`
  position: fixed;
  left: 16px;
  top: -100px;
  z-index: 10;
  background: ${({ theme }) => theme.colors.branco};
  padding: 12px;
  &:focus { top: 12px; }
`

export const Sidebar = styled.aside`
  position: sticky;
  top: 0;
  height: 100dvh;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 20px;
  padding: 24px 12px;
  border-right: 1px solid ${({ theme }) => theme.colors.borda};
  background: ${({ theme }) => theme.colors.branco};
  @media (max-width: 760px) {
    position: static;
    height: auto;
    gap: 16px;
    padding: 16px 20px;
    border-right: 0;
    border-bottom: 1px solid ${({ theme }) => theme.colors.borda};
  }
`

export const Topo = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
`

export const Brand = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 0 8px;
  strong { display: block; font-size: 15px; font-weight: 700; line-height: 1.2; }
  p { color: ${({ theme }) => theme.colors.textoSecundario}; font-size: 12px; }
`

export const BrandMark = styled.span`
  display: grid;
  place-items: center;
  width: 32px;
  height: 32px;
  flex-shrink: 0;
  border-radius: ${({ theme }) => theme.radius.campo};
  background: ${({ theme }) => theme.colors.destaque};
  color: ${({ theme }) => theme.colors.branco};
  font-size: 15px;
  font-weight: 700;
`

export const MenuButton = styled.button`
  display: none;
  min-height: 44px;
  padding: 10px 14px;
  color: ${({ theme }) => theme.colors.texto};
  background: ${({ theme }) => theme.colors.branco};
  border: 1px solid ${({ theme }) => theme.colors.bordaCampo};
  border-radius: ${({ theme }) => theme.radius.campo};
  font-weight: 600;
  cursor: pointer;
  @media (max-width: 760px) { display: block; }
`

export const Navigation = styled.nav<{ $aberto: boolean }>`
  display: grid;
  gap: 4px;
  ul { list-style: none; padding: 0; margin: 0; display: grid; gap: 2px; }
  @media (max-width: 760px) { display: ${({ $aberto }) => ($aberto ? 'grid' : 'none')}; }
`

export const Grupo = styled.div``

export const GroupLabel = styled.p`
  padding: 14px 12px 6px;
  font-size: ${({ theme }) => theme.font.grupoMenu.size};
  font-weight: ${({ theme }) => theme.font.grupoMenu.weight};
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: ${({ theme }) => theme.colors.textoSecundario};
`

export const MenuLink = styled(NavLink)`
  display: flex;
  align-items: center;
  min-height: 40px;
  padding: 9px 12px;
  border-radius: ${({ theme }) => theme.radius.campo};
  color: ${({ theme }) => theme.colors.textoMenu};
  text-decoration: none;
  &:hover { background: ${({ theme }) => theme.colors.fundoHover}; }
  &.active {
    color: ${({ theme }) => theme.colors.textoSobreDestaqueClaro};
    background: ${({ theme }) => theme.colors.destaqueClaro};
    font-weight: 600;
  }
`

export const FutureItem = styled.span`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  min-height: 40px;
  padding: 9px 12px;
  color: ${({ theme }) => theme.colors.textoSecundario};
  small { font-size: 11px; }
`

/** Usuário conectado e saída, no rodapé do menu (no celular, junto do menu aberto). */
export const Conta = styled.div<{ $aberto: boolean }>`
  margin-top: auto;
  padding: 16px 12px 0;
  border-top: 1px solid ${({ theme }) => theme.colors.borda};
  strong { display: block; font-size: 14px; overflow-wrap: anywhere; }
  span { display: block; margin-top: 2px; font-size: 12px; color: ${({ theme }) => theme.colors.textoSecundario}; }
  @media (max-width: 760px) { display: ${({ $aberto }) => ($aberto ? 'block' : 'none')}; }
`

export const Sair = styled.button`
  min-height: 32px;
  margin-top: 4px;
  padding: 0;
  border: 0;
  background: none;
  color: ${({ theme }) => theme.colors.destaque};
  font: inherit;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  &:hover { text-decoration: underline; }
`

export const Main = styled.main`
  min-width: 0;
  max-width: 1200px;
  padding: 40px 36px;
  @media (max-width: 760px) { padding: 28px 20px; }
`
