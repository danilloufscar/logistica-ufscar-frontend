import { Icon } from '@/components/Icon'
import { useState } from 'react'
import { Outlet } from 'react-router-dom'
import { navigationItems } from '@/routes/navigation'
import { sair } from '@/store/authSlice'
import { useAppDispatch, useAppSelector } from '@/store/hooks'
import * as S from './styles'

export function AppLayout() {
  const usuario = useAppSelector((state) => state.auth.usuario)
  const dispatch = useAppDispatch()
  const [menuAberto, setMenuAberto] = useState(false)
  if (!usuario) return null

  return (
    <S.Shell>
      <S.SkipLink href="#conteudo">Ir para o conteúdo</S.SkipLink>
      <S.Sidebar>
        <S.Brand><S.BrandMark><Icon name="/produtos" size={25} /></S.BrandMark><div><strong>SGLU<span> /</span></strong><p>Logística UFSCar</p></div></S.Brand>
        <S.MenuButton type="button" aria-controls="menu-principal" aria-expanded={menuAberto}
          onClick={() => setMenuAberto((aberto) => !aberto)}>
          {menuAberto ? 'Fechar menu' : 'Abrir menu'}
        </S.MenuButton>
        <S.Navigation id="menu-principal" aria-label="Navegação principal" $aberto={menuAberto}>
          <ul>
            {navigationItems.filter((item) => !item.perfis || item.perfis.includes(usuario.perfil)).map((item) => (
              <li key={item.nome}>
                {item.caminho === "/" && <S.GroupLabel>Visão geral</S.GroupLabel>}
                {item.caminho === (usuario.perfil === "ADMINISTRADOR" ? "/usuarios" : "/clientes") && <S.GroupLabel>Cadastros</S.GroupLabel>}
                {item.caminho === "/estoque/entradas" && <S.GroupLabel>Operações</S.GroupLabel>}
                {item.caminho === "/relatorios" && <S.GroupLabel>Análise</S.GroupLabel>}
                {item.caminho ? (
                  <S.MenuLink to={item.caminho} end={item.caminho === '/' || item.caminho === '/estoque'} onClick={() => setMenuAberto(false)}>
                    <Icon name={item.caminho} />{item.nome}
                  </S.MenuLink>
                ) : <S.FutureItem aria-disabled="true">{item.nome}<small>Em breve</small></S.FutureItem>}
              </li>
            ))}
          </ul>
        </S.Navigation>
        <S.SidebarFooter>GESTÃO LOGÍSTICA<br /><span>Do estoque à entrega.</span></S.SidebarFooter>
      </S.Sidebar>
      <S.Workspace>
        <S.Header>
          <S.Account><S.Avatar aria-hidden="true">{usuario.nome.slice(0, 1).toUpperCase()}</S.Avatar><div><strong>{usuario.nome}</strong><p>{usuario.perfil === 'ADMINISTRADOR' ? 'Administrador' : 'Operador'}</p></div></S.Account>
          <S.ExitButton type="button" onClick={() => dispatch(sair())}>Sair</S.ExitButton>
        </S.Header>
        <S.Main id="conteudo" tabIndex={-1}><Outlet /></S.Main>
      </S.Workspace>
    </S.Shell>
  )
}
