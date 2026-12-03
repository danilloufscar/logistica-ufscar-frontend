import type { Perfil } from '@/types/auth'

export const PERFIS_ADMINISTRACAO: readonly Perfil[] = ['ADMINISTRADOR']

/** Grupos do menu lateral, na ordem dos protótipos. */
export type GrupoNavegacao = 'Operação' | 'Cadastros' | 'Administração'

interface NavigationItem {
  nome: string
  caminho?: string
  perfis?: readonly Perfil[]
  grupo?: GrupoNavegacao
}

export const navigationItems: readonly NavigationItem[] = [
  { nome: 'Início', caminho: '/' },
  { nome: 'Pedidos', caminho: '/pedidos', grupo: 'Operação' },
  { nome: 'Acompanhamento', caminho: '/entregas', grupo: 'Operação' },
  { nome: 'Estoque', caminho: '/estoque', grupo: 'Operação' },
  { nome: 'Entrada de estoque', caminho: '/estoque/entradas', grupo: 'Operação' },
  { nome: 'Ajuste de inventário', caminho: '/estoque/ajustes', grupo: 'Operação', perfis: PERFIS_ADMINISTRACAO },
  { nome: 'Clientes', caminho: '/clientes', grupo: 'Cadastros' },
  { nome: 'Produtos', caminho: '/produtos', grupo: 'Cadastros' },
  { nome: 'Usuários', caminho: '/usuarios', grupo: 'Administração', perfis: PERFIS_ADMINISTRACAO },
  { nome: 'Relatórios', caminho: '/relatorios', grupo: 'Administração', perfis: PERFIS_ADMINISTRACAO },
]

/** Itens visíveis para o perfil, agrupados na ordem em que aparecem no menu. */
export function menuDoPerfil(perfil: Perfil) {
  const grupos: { titulo?: GrupoNavegacao; itens: NavigationItem[] }[] = []
  for (const item of navigationItems) {
    if (item.perfis && !item.perfis.includes(perfil)) continue
    const ultimo = grupos.at(-1)
    if (ultimo && ultimo.titulo === item.grupo) ultimo.itens.push(item)
    else grupos.push({ titulo: item.grupo, itens: [item] })
  }
  return grupos
}
