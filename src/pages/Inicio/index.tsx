import { useEffect } from 'react'
import styled from 'styled-components'
import { Link } from 'react-router-dom'
import { useAppSelector } from '@/store/hooks'
import { Icon } from '@/components/Icon'
import { PrimaryButtonLink, ButtonLink, cartao } from '@/components/ui'
import { navigationItems } from '@/routes/navigation'

const Hero = styled.section`
 ${cartao} padding: clamp(28px, 5vw, 64px); position: relative; overflow: hidden;
 &::after {content: ""; position: absolute; pointer-events: none; width: 180px; height: 340px; right: -100px; top: -30px; background: #F16A25; filter: blur(90px); opacity: .35;}
 background: radial-gradient(ellipse at 100% 0%, #582812, transparent 65%), ${({theme}) => theme.colors.superficie};
 h1 { font-size: clamp(30px, 3.6vw, 48px); font-weight: 500; letter-spacing: -.05em; line-height: 1.2; max-width: 800px; overflow-wrap: anywhere; }
 p { color: ${({theme}) => theme.colors.textoSecundario}; line-height: 1.7; margin-top: 16px; max-width: 540px; }
`
const Label = styled.div`font-size: 11px; color: ${({theme}) => theme.colors.destaque}; letter-spacing: .14em; font-weight: 600; margin-bottom: 20px;`
const Actions = styled.div`display: flex; flex-wrap: wrap; gap: 12px; margin-top: 28px; a { gap: 10px; }`
const Heading = styled.div`margin: 36px 0 20px; h2 {font-size: 20px; letter-spacing: -.02em;} p {margin-top: 8px; color: ${({theme}) => theme.colors.textoSecundario}; line-height: 1.6;}`
const Grid = styled.div`display: grid; grid-template-columns: repeat(3,minmax(0,1fr)); gap: 16px; @media(max-width:1100px){grid-template-columns:repeat(2,minmax(0,1fr));} @media(max-width:560px){grid-template-columns:1fr;}`
const Tile = styled(Link)`
 ${cartao} padding: 24px; text-decoration: none; color: ${({theme}) => theme.colors.texto};
 display: grid; gap: 14px; background: linear-gradient(145deg, #202020, #151515); box-shadow: inset 0 1px rgb(255 255 255 / 4%);
 svg {padding: 9px; box-sizing: content-box; border-radius: 12px; background: #2D221C; border: 1px solid #50301E; color: ${({theme}) => theme.colors.destaque};}
 h3 {font-size: 16px; font-weight: 500;} h3 span {float: right; color: #ABA8A5;} p {font-size: 13px; line-height: 1.6; color: ${({theme}) => theme.colors.textoSecundario};}
 &:hover {border-color: ${({theme}) => theme.colors.destaque}; background: ${({theme}) => theme.colors.fundoHover}; color: ${({theme}) => theme.colors.texto};}
`
const descriptions: Record<string,string> = {
 '/usuarios': 'Gerencie os acessos da sua equipe.', '/clientes': 'Organize os clientes da operação.',
 '/produtos': 'Mantenha seu catálogo atualizado.', '/estoque/entradas': 'Registre recebimentos de produtos.',
 '/estoque/ajustes': 'Ajuste o inventário com rastreabilidade.', '/estoque': 'Consulte saldos e movimentações.',
 '/pedidos': 'Gerencie pedidos, itens e prazos.', '/entregas': 'Acompanhe cada etapa da entrega.',
 '/relatorios': 'Analise o desempenho das entregas.',
}
export function InicioPage() {
 const usuario = useAppSelector(state => state.auth.usuario)
 useEffect(() => {document.title = 'Início | SGLU'}, [])
 if (!usuario) return null
 return <section aria-label="Visão geral">
  <Hero><Label>SGLU / CENTRAL DE OPERAÇÕES</Label><h1>Bem-vindo, {usuario.nome}.</h1><p>Mais clareza em cada etapa. Organize seu estoque, gerencie pedidos e acompanhe as entregas em um só lugar.</p>
  <Actions><PrimaryButtonLink to="/pedidos/novo"><Icon name="/pedidos" />Novo pedido</PrimaryButtonLink><ButtonLink to="/entregas">Acompanhar entregas →</ButtonLink></Actions></Hero>
  <Heading><h2>Sua operação, conectada</h2><p>Acesso rápido às ferramentas do seu dia a dia.</p></Heading>
  <Grid>{navigationItems.filter(item => item.caminho && item.caminho !== '/' && (!item.perfis || item.perfis.includes(usuario.perfil))).map(item => <Tile to={item.caminho!} key={item.nome}><Icon name={item.caminho!} size={24}/><h3>{item.nome} <span aria-hidden="true">↗</span></h3><p>{descriptions[item.caminho!]}</p></Tile>)}</Grid>
 </section>
}
