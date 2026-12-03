import { useEffect } from 'react'
import { ButtonLink, Eyebrow, Page, PrimaryButtonLink } from '@/components/ui'
import { menuDoPerfil } from '@/routes/navigation'
import { useAppSelector } from '@/store/hooks'
import * as S from './styles'

const DESCRICOES: Record<string, string> = {
  '/pedidos': 'Crie pedidos, acompanhe status e prazos.',
  '/entregas': 'Siga as entregas em andamento e os atrasos.',
  '/estoque': 'Consulte saldos e o histórico de cada produto.',
  '/estoque/entradas': 'Registre a chegada de produtos ao armazém.',
  '/estoque/ajustes': 'Corrija o saldo após a contagem do inventário.',
  '/clientes': 'Cadastre e consulte os clientes atendidos.',
  '/produtos': 'Mantenha o catálogo e o estoque mínimo.',
  '/usuarios': 'Gerencie os acessos da equipe.',
  '/relatorios': 'Analise prazos e tempo médio de entrega.',
}

/** Página inicial: atalhos para as áreas que o perfil pode acessar, agrupados como no menu. */
export function InicioPage() {
  const usuario = useAppSelector((state) => state.auth.usuario)
  useEffect(() => { document.title = 'Início | SGLU' }, [])
  if (!usuario) return null

  const grupos = menuDoPerfil(usuario.perfil).filter((grupo) => grupo.titulo)

  return (
    <Page aria-labelledby="inicio-titulo">
      <S.Cabecalho>
        <div>
          <Eyebrow>Visão geral</Eyebrow>
          <h1 id="inicio-titulo">Bem-vindo, {usuario.nome}</h1>
          <p>Organize o estoque, gerencie pedidos e acompanhe as entregas em um só lugar.</p>
        </div>
        <S.Acoes>
          <ButtonLink to="/entregas">Acompanhar entregas</ButtonLink>
          <PrimaryButtonLink to="/pedidos/novo">Novo pedido</PrimaryButtonLink>
        </S.Acoes>
      </S.Cabecalho>

      {grupos.map((grupo, indice) => (
        <S.Secao key={grupo.titulo} aria-labelledby={`inicio-grupo-${indice}`}>
          <h2 id={`inicio-grupo-${indice}`}>{grupo.titulo}</h2>
          <S.Grade>
            {grupo.itens.filter((item) => item.caminho).map((item) => (
              <li key={item.nome}>
                <S.Atalho to={item.caminho!}>
                  <strong>{item.nome}</strong>
                  <span>{DESCRICOES[item.caminho!]}</span>
                </S.Atalho>
              </li>
            ))}
          </S.Grade>
        </S.Secao>
      ))}
    </Page>
  )
}
