import { useCallback, useEffect, useState, type FormEvent } from 'react'
import { Button, ErrorText, Eyebrow, Field, Page, PrimaryButton } from '@/components/ui'
import { useConsulta } from '@/hooks/useConsulta'
import { buscarRelatorio, type PeriodoRelatorio, type RelatorioDesempenho } from '@/services/relatorioService'
import { formatarData, hojeEmSaoPaulo } from '@/utils/pedido'
import * as S from './styles'

function periodoInicial(): PeriodoRelatorio {
  const fim = hojeEmSaoPaulo()
  return { inicio: fim.slice(0, 8) + '01', fim }
}

const decimal = (valor: number) => valor.toLocaleString('pt-BR', { maximumFractionDigits: 1 })

function Indicadores({ dados }: { dados: RelatorioDesempenho }) {
  const semEntregas = dados.entregasNoPeriodo === 0
  return (
    <S.Indicadores>
      <S.Indicador aria-labelledby="indicador-pedidos">
        <h2 id="indicador-pedidos">Pedidos no período</h2>
        <S.Valor>{dados.totalPedidos.toLocaleString('pt-BR')}</S.Valor>
        <p>Cancelados não entram na contagem</p>
      </S.Indicador>
      <S.Indicador aria-labelledby="indicador-prazo">
        <h2 id="indicador-prazo">Entregas no prazo</h2>
        <S.Valor $destaque>{dados.percentualNoPrazo === null ? '—' : `${decimal(dados.percentualNoPrazo)}%`}</S.Valor>
        <p>{semEntregas ? 'Sem entregas no período' : `${dados.entregasNoPrazo} de ${dados.entregasNoPeriodo} pedidos entregues`}</p>
      </S.Indicador>
      <S.Indicador aria-labelledby="indicador-tempo">
        <h2 id="indicador-tempo">Tempo médio de entrega</h2>
        <S.Valor>{dados.tempoMedioEntregaDias === null ? '—'
          : `${decimal(dados.tempoMedioEntregaDias)} ${dados.tempoMedioEntregaDias === 1 ? 'dia' : 'dias'}`}</S.Valor>
        <p>{semEntregas ? 'Sem entregas no período' : 'Da criação até a entrega'}</p>
      </S.Indicador>
    </S.Indicadores>
  )
}

function PedidosPorStatus({ dados }: { dados: RelatorioDesempenho }) {
  const maior = Math.max(0, ...dados.pedidosPorStatus.map((item) => item.quantidade))
  return (
    <S.PorStatus aria-labelledby="por-status-titulo">
      <h2 id="por-status-titulo">Pedidos por status</h2>
      <S.Barras>
        <caption>Quantidade de pedidos criados no período, por status atual</caption>
        <tbody>
          {dados.pedidosPorStatus.map((item) => (
            <tr key={item.status}>
              <th scope="row">{item.rotulo}</th>
              <td aria-hidden="true">
                <S.Trilho><S.Preenchimento $largura={maior ? (item.quantidade / maior) * 100 : 0} /></S.Trilho>
              </td>
              <td>{item.quantidade.toLocaleString('pt-BR')}</td>
            </tr>
          ))}
        </tbody>
      </S.Barras>
      <S.Nota>
        Pedidos criados de {formatarData(dados.inicio)} a {formatarData(dados.fim)}, pelo status atual. Pedidos cancelados
        ficam fora da contagem e dos indicadores de prazo e tempo médio, que consideram as entregas registradas no período.
      </S.Nota>
    </S.PorStatus>
  )
}

function Resultado({ periodo }: { periodo: PeriodoRelatorio }) {
  const carregar = useCallback((signal: AbortSignal) => buscarRelatorio(periodo, signal), [periodo])
  const consulta = useConsulta(carregar, 'Não foi possível carregar os relatórios.')
  const dados = consulta.dados

  if (!dados) {
    return consulta.erro ? (
      <S.Estado role="alert">
        <ErrorText>{consulta.erro}</ErrorText>
        <Button type="button" onClick={consulta.atualizar} disabled={consulta.carregando}>Tentar novamente</Button>
      </S.Estado>
    ) : <S.Estado role="status">Carregando indicadores…</S.Estado>
  }
  return (
    <div aria-busy={consulta.carregando}>
      <Indicadores dados={dados} />
      <PedidosPorStatus dados={dados} />
    </div>
  )
}

/** Tela 14: relatórios de desempenho, exclusiva do Administrador (RF18 e RF19). */
export function RelatoriosPage() {
  const [periodo, setPeriodo] = useState(periodoInicial)
  const [inicio, setInicio] = useState(periodo.inicio)
  const [fim, setFim] = useState(periodo.fim)
  const [erro, setErro] = useState<string | null>(null)
  const [consulta, setConsulta] = useState(0)
  useEffect(() => { document.title = 'Relatórios de desempenho | SGLU' }, [])

  function consultar(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!inicio || !fim || inicio > fim || inicio.length !== 10 || fim.length !== 10) {
      setErro('Informe um período válido, com início até a data final.')
      return
    }
    setErro(null)
    setPeriodo({ inicio, fim })
    setConsulta((valor) => valor + 1)
  }

  return (
    <Page aria-labelledby="relatorios-titulo">
      <S.Cabecalho>
        <div>
          <Eyebrow>Administração</Eyebrow>
          <h1 id="relatorios-titulo">Relatórios de desempenho</h1>
        </div>
        <S.Filtros onSubmit={consultar} aria-label="Período do relatório">
          <Field>
            <label htmlFor="relatorio-inicio">De</label>
            <input id="relatorio-inicio" type="date" min="0001-01-01" max="9999-12-31" required value={inicio}
              onChange={(e) => setInicio(e.target.value)} aria-describedby={erro ? 'erro-periodo' : undefined} />
          </Field>
          <Field>
            <label htmlFor="relatorio-fim">Até</label>
            <input id="relatorio-fim" type="date" min="0001-01-01" max="9999-12-31" required value={fim}
              onChange={(e) => setFim(e.target.value)} aria-describedby={erro ? 'erro-periodo' : undefined} />
          </Field>
          <PrimaryButton type="submit">Aplicar</PrimaryButton>
        </S.Filtros>
      </S.Cabecalho>
      {erro && <ErrorText id="erro-periodo" role="alert">{erro}</ErrorText>}
      <Resultado key={consulta} periodo={periodo} />
    </Page>
  )
}
