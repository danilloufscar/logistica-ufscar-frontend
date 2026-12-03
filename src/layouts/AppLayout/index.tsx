import { useState } from 'react'
import { Outlet } from 'react-router-dom'
import { menuDoPerfil } from '@/routes/navigation'
import { sair } from '@/store/authSlice'
import { useAppDispatch, useAppSelector } from '@/store/hooks'
import * as S from './styles'

/** Estrutura das telas internas, como nos protótipos: menu lateral à esquerda e conteúdo à direita. */
export function AppLayout() {
  const usuario = useAppSelector((state) => state.auth.usuario)
  const dispatch = useAppDispatch()
  const [menuAberto, setMenuAberto] = useState(false)
  if (!usuario) return null

  return (
    <S.Shell>
      <S.SkipLink href="#conteudo">Ir para o conteúdo</S.SkipLink>
      <S.Sidebar>
        <S.Topo>
          <S.Brand>
            <S.BrandMark aria-hidden="true">S</S.BrandMark>
            <div><strong>SGLU</strong><p>Logística UFSCar</p></div>
          </S.Brand>
          <S.MenuButton type="button" aria-controls="menu-principal" aria-expanded={menuAberto}
            onClick={() => setMenuAberto((aberto) => !aberto)}>
            {menuAberto ? 'Fechar menu' : 'Abrir menu'}
          </S.MenuButton>
        </S.Topo>
        <S.Navigation id="menu-principal" aria-label="Navegação principal" $aberto={menuAberto}>
          {menuDoPerfil(usuario.perfil).map((grupo) => (
            <S.Grupo key={grupo.titulo ?? 'inicio'}>
              {grupo.titulo && <S.GroupLabel>{grupo.titulo}</S.GroupLabel>}
              <ul>
                {grupo.itens.map((item) => (
                  <li key={item.nome}>
                    {item.caminho ? (
                      <S.MenuLink to={item.caminho} end={item.caminho === '/' || item.caminho === '/estoque'}
                        onClick={() => setMenuAberto(false)}>
                        {item.nome}
                      </S.MenuLink>
                    ) : <S.FutureItem aria-disabled="true">{item.nome}<small>Em breve</small></S.FutureItem>}
                  </li>
                ))}
              </ul>
            </S.Grupo>
          ))}
        </S.Navigation>
        <S.Conta $aberto={menuAberto}>
          <strong>{usuario.nome}</strong>
          <span>{usuario.perfil === 'ADMINISTRADOR' ? 'Administrador' : 'Operador'}</span>
          <S.Sair type="button" onClick={() => dispatch(sair())}>Sair</S.Sair>
        </S.Conta>
      </S.Sidebar>
      <S.Main id="conteudo" tabIndex={-1}><Outlet /></S.Main>
    </S.Shell>
  )
}
