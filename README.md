# SGLU – Frontend

Interface web do **SGLU – Sistema de Gestão Logística UFSCar**, projeto da disciplina Gestão de Projetos e Qualidade de Software (UFSCar). Ela consome a API do [logistica-ufscar-backend](https://github.com/danilloufscar/logistica-ufscar-backend).

Estado na entrega final (dezembro de 2026): **as 14 telas do mapa de telas estão implementadas (RF01 a RF19)**, no design branco do protótipo do Figma.

📘 **[Manual do usuário](docs/manual/manual-do-usuario.md)**: como usar cada tela, com capturas, e o roteiro de demonstração.

## Sumário

- [Telas](#telas)
- [Tecnologias](#tecnologias)
- [Como executar](#como-executar)
- [Configuração](#configuração)
- [Estrutura do código](#estrutura-do-código)
- [Sessão e controle de acesso](#sessão-e-controle-de-acesso)
- [Atualização automática](#atualização-automática)
- [Portal do Cliente](#portal-do-cliente)
- [Integração com a API](#integração-com-a-api)
- [Qualidade e fluxo de trabalho](#qualidade-e-fluxo-de-trabalho)

## Telas

| # | Tela | Rota | Perfil | Requisitos |
|---|---|---|---|---|
| 1 | Login | `/login` | público | RF01 |
| 2 | Usuários (lista e cadastro) | `/usuarios`, `/usuarios/novo` | Administrador | RF02 |
| 3 | Clientes e Produtos | `/clientes`, `/produtos` | Administrador e Operador | RF03 |
| 4 | Lista de pedidos com filtros | `/pedidos` | Administrador e Operador | RF06, RF15 |
| 5 | Novo pedido e edição | `/pedidos/novo`, `/pedidos/:id/editar` | Administrador e Operador | RF04, RF05 |
| 6 | Detalhe do pedido | `/pedidos/:id` | Administrador e Operador | RF05, RF07, RF09, RF13 |
| 7 | Saldo de estoque com alerta | `/estoque` | Administrador e Operador | RF10 |
| 8 | Entrada de produtos | `/estoque/entradas` | Administrador e Operador | RF08 |
| 9 | Ajuste de inventário | `/estoque/ajustes` | Administrador | RF11 |
| 10 | Histórico de movimentações | `/estoque/produtos/:produtoId/movimentacoes` | Administrador e Operador | RF12 |
| 11 | Acompanhamento de entregas | `/entregas` | Administrador e Operador | RF13, RF15, RF16 |
| 12 | Registrar ocorrência | `/pedidos/:id/ocorrencias/nova` | Administrador e Operador | RF14 |
| 13 | Portal do Cliente | `/acompanhamento`, `/acompanhamento/:codigo` | público | RF16, RF17 |
| 14 | Relatórios de desempenho | `/relatorios` | Administrador | RF18, RF19 |

Também há a tela inicial (`/`), a página de **Acesso negado**, mostrada quando um Operador abre uma rota do Administrador, e a página **Não encontrada**.

## Tecnologias

- React 18 e TypeScript, com Vite
- React Router (rotas), Redux Toolkit (sessão), Axios (API)
- styled-components (tema em `src/styles/theme.ts`), react-hook-form (formulários), react-toastify (avisos), date-fns (datas)
- oxlint (lint) e nginx (imagem Docker)

## Como executar

### Sistema completo com Docker Compose (recomendado)

O `compose.yaml` fica no repositório do backend e sobe PostgreSQL, API e este frontend juntos.

1. Clone os dois repositórios **na mesma pasta**: `logistica-ufscar-backend` e `logistica-ufscar-frontend`.
2. Siga a seção **Como executar** do [README do backend](https://github.com/danilloufscar/logistica-ufscar-backend#como-executar): copie o `.env`, preencha `DB_PASSWORD` e `JWT_SECRET` e escolha entre a base de demonstração (`SPRING_PROFILES_ACTIVE=demo`) e o Administrador inicial.
3. Na pasta do backend, rode `docker compose up -d --build`.
4. Acesse **http://localhost:3000**. O Portal do Cliente fica em **http://localhost:3000/acompanhamento**.

Na base de demonstração, entre com `admin@sglu.example` ou `operador@sglu.example`, senha `Demo@SGLU2026`. São dados fictícios, criados só com o profile `demo`.

### Desenvolvimento local

Pré-requisito: Node 22 (versão em `.nvmrc`). A API precisa estar rodando em `http://localhost:8080`, pelo Compose ou pela IDE.

```bash
npm ci
cp .env.example .env        # PowerShell: Copy-Item .env.example .env
npm run dev
```

Acesse http://localhost:5173. O Vite repassa as chamadas para `/api` ao endereço definido em `API_PROXY_TARGET`.

| Script | O que faz |
|---|---|
| `npm run dev` | Servidor de desenvolvimento |
| `npm run build` | Checagem de tipos (`tsc -b`) e build de produção em `dist/` |
| `npm run lint` | Lint com oxlint |
| `npm run preview` | Serve o build localmente |

### Imagem Docker isolada

```bash
docker build -t sglu-frontend .
docker run -p 3000:80 -e BACKEND_URL=http://<endereço-da-api>:8080 sglu-frontend
```

O `Dockerfile` faz o build com Node 22 e serve o resultado com nginx (`nginx/default.conf.template`). O nginx repassa `/api/` para `BACKEND_URL` e devolve o `index.html` nas rotas do React Router.

## Configuração

| Variável | Onde | Padrão | Uso |
|---|---|---|---|
| `VITE_API_URL` | build | `/api` | URL base da API. Com `/api`, as chamadas passam pelo proxy (Vite ou nginx), sem CORS |
| `API_PROXY_TARGET` | `npm run dev` | `http://localhost:8080` | Para onde o Vite encaminha `/api` |
| `BACKEND_URL` | container nginx | `http://backend:8080` | Para onde o nginx encaminha `/api` |

O `.env` não contém segredos e não é versionado. Use `.env.example` como modelo.

## Estrutura do código

```
src/
  components/   componentes reutilizáveis (SeloStatus, LinhaDoTempo, TabelaDados, diálogos...)
  config/       constantes compartilhadas (intervalo de atualização)
  hooks/        consultas, envio de formulários, polling
  layouts/      AppLayout: menu lateral, usuário e Sair
  pages/        uma pasta por tela
  routes/       rotas, ProtectedRoute e itens do menu por perfil
  services/     acesso à API (api.ts = instância do Axios com token e tratamento de 401/403)
  store/        Redux Toolkit (authSlice = sessão)
  styles/       tema com as cores e fontes do protótipo e estilos globais
  types/        tipos TypeScript dos contratos da API
  utils/        datas no fuso de São Paulo, máscara de telefone, formatações
docs/manual/    manual do usuário e capturas de tela
```

Use sempre as cores e fontes de `src/styles/theme.ts` em vez de valores fixos. Importe arquivos de `src` com o atalho `@/`, por exemplo `import { api } from '@/services/api'`.

## Sessão e controle de acesso

- O login envia `POST /api/auth/login` e guarda o JWT em `localStorage` (`sglu.token`). A senha nunca é armazenada.
- `ProtectedRoute` exige sessão nas rotas internas e restringe por perfil. O menu (`routes/navigation.ts`) mostra só os itens do perfil.
- `SessionObserver` encerra a sessão no horário `exp` do token, mesmo sem chamadas à API, e sincroniza login e logout entre abas.
- Uma resposta **401** de uma chamada autenticada encerra a sessão e volta ao login com aviso. Uma resposta **403** mostra "Você não tem permissão" e mantém a sessão.
- A validação real do token e das permissões é feita pelo backend em cada requisição. O frontend só evita mostrar o que o perfil não pode usar.

## Atualização automática

RF16 e RNF04 pedem que o status registrado apareça em até 30 segundos. O detalhe do pedido, o Acompanhamento de entregas e o Portal do Cliente:

- consultam a API a cada **10 segundos** (`src/config/atualizacao.ts`), sem recarregar a página;
- usam timeout de **8 segundos** por chamada, para uma consulta lenta terminar antes do ciclo seguinte;
- consultam de novo ao voltar para a aba;
- não sobrepõem chamadas e cancelam a requisição ativa ao sair da tela ou trocar de pedido;
- mantêm os últimos dados com aviso quando uma consulta falha, e tentam de novo no ciclo seguinte;
- mostram o horário da última atualização.

O Portal para de consultar quando o pedido é entregue ou cancelado. O intervalo de 10 segundos deixa margem para rede e renderização dentro do limite de 30 segundos do RNF04.

## Portal do Cliente

Página pública, sem login, em `/acompanhamento` ou `/acompanhamento/:codigo`. Ela consulta `GET /api/acompanhamento/{codigo}` e mostra:

- status atual e prazo de entrega;
- linha do tempo com a data e a hora de cada mudança de status;
- "Pedido não encontrado" para códigos inexistentes.

Por privacidade, o contrato público **não** traz itens, cliente, endereço, nomes de usuários, ocorrências internas nem indicador de atraso. O código é normalizado para maiúsculas antes da consulta.

## Integração com a API

Todas as chamadas internas usam a instância `api` de `src/services/api.ts`, que envia `Authorization: Bearer <token>` e trata 401 e 403. A lista completa de rotas e códigos de erro está no README do backend.

- Os erros `400` com `detalhes` aparecem nos campos correspondentes do formulário. Conflitos (`409`) aparecem no topo da tela, por exemplo e-mail ou código de produto já cadastrado, ou pedido alterado por outra pessoa.
- O despacho bloqueado (`409 ESTOQUE_INSUFICIENTE`) mostra a tabela de itens faltantes, com atalhos para registrar entrada e consultar saldos.
- O atraso (`atrasado`) vem calculado do backend, para que a regra seja a mesma em listas, detalhe, acompanhamento e relatórios.
- Datas sem horário (`AAAA-MM-DD`) são exibidas como `dd/mm/aaaa`. O "hoje" usado nas validações é o de São Paulo, como na API.
- POSTs não são repetidos automaticamente. Se a conexão cair após o envio, a tela orienta conferir a lista antes de repetir.

## Qualidade e fluxo de trabalho

- **CI** (`.github/workflows/ci.yml`): em todo push e em todo PR para a `main`, roda `npm ci`, `npm run lint`, `npm run build` e o build da imagem Docker.
- **Homologação:** roteiro executado no Chrome, Firefox e Edge (RNF01). O roteiro de demonstração está na seção 10 do [manual](docs/manual/manual-do-usuario.md#10-roteiro-de-demonstração).
- **Branches:** uma branch por issue, com o requisito no nome (por exemplo, `feature/RF06-listar-pedidos`), e PR revisado por outro integrante antes do merge.
- Use apenas dados fictícios (RNF06).
