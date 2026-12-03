# Manual do usuário – SGLU

**SGLU – Sistema de Gestão Logística UFSCar** · versão da entrega final (dezembro de 2026)

O SGLU organiza o trabalho do armazém da Logística UFSCar: cadastro de clientes e produtos, pedidos de transporte, controle de estoque, acompanhamento das entregas e indicadores de desempenho. Os clientes consultam o andamento do próprio pedido em uma página pública, sem login.

As telas deste manual usam a **base de demonstração**, que tem somente dados fictícios. As datas das telas mudam conforme o dia em que a base é criada.

## Sumário

1. [Acesso ao sistema](#1-acesso-ao-sistema)
2. [Tela inicial e menu](#2-tela-inicial-e-menu)
3. [Cadastros](#3-cadastros)
4. [Pedidos](#4-pedidos)
5. [Acompanhamento de entregas](#5-acompanhamento-de-entregas)
6. [Estoque](#6-estoque)
7. [Portal do Cliente](#7-portal-do-cliente)
8. [Relatórios de desempenho](#8-relatórios-de-desempenho)
9. [Mensagens comuns](#9-mensagens-comuns)
10. [Roteiro de demonstração](#10-roteiro-de-demonstração)

---

## 1. Acesso ao sistema

Abra o endereço do sistema no Chrome, Firefox ou Edge. Com a instalação padrão (Docker Compose), o endereço é **http://localhost:3000**.

![Tela de login](img/login.png)

1. Informe seu **e-mail** e sua **senha**. O ícone de olho mostra a senha digitada.
2. Clique em **Entrar**. O sistema abre a tela inicial do seu perfil.

Se o e-mail ou a senha estiverem errados, aparece **"E-mail ou senha incorretos"**. Por segurança, a mensagem não informa qual dos dois está errado.

A sessão dura uma hora. Depois disso, ou se o acesso deixar de ser válido, o sistema volta ao login com o aviso "Sua sessão expirou ou não é mais válida. Entre novamente." Para encerrar a sessão antes, clique em **Sair**, no canto inferior do menu.

Não há cadastro aberto nem recuperação de senha: quem precisa de acesso deve pedir ao Administrador.

### Perfis de acesso

| O que é possível fazer | Administrador | Operador |
|---|:---:|:---:|
| Pedidos: criar, editar, cancelar, avançar status, registrar ocorrências | ✔ | ✔ |
| Acompanhamento de entregas | ✔ | ✔ |
| Estoque: consultar saldo e histórico, registrar entradas | ✔ | ✔ |
| Clientes e produtos: cadastrar e consultar | ✔ | ✔ |
| Ajuste de inventário | ✔ | |
| Usuários: cadastrar e consultar | ✔ | |
| Relatórios de desempenho | ✔ | |

O menu mostra apenas o que o perfil pode usar. Se um Operador abrir o endereço de uma tela exclusiva do Administrador, o sistema mostra **"Acesso negado"** e a sessão continua ativa.

### Usuários da base de demonstração

| Perfil | E-mail | Senha |
|---|---|---|
| Administrador (Mariana Costa) | `admin@sglu.example` | `Demo@SGLU2026` |
| Operador (Rafael Lima) | `operador@sglu.example` | `Demo@SGLU2026` |
| Operador (Juliana Prado) | `juliana.prado@sglu.example` | `Demo@SGLU2026` |

Esses usuários existem somente na base de demonstração.

## 2. Tela inicial e menu

![Tela inicial do Administrador](img/inicio.png)

A tela inicial reúne atalhos para as áreas do sistema, agrupadas como no menu lateral: **Operação**, **Cadastros** e **Administração**. Os botões **Novo pedido** e **Acompanhar entregas** levam direto às tarefas mais comuns.

O Operador vê o mesmo layout, sem os itens exclusivos do Administrador (Ajuste de inventário, Usuários e Relatórios):

![Tela inicial do Operador](img/inicio-operador.png)

Em telas estreitas, como no celular, o menu fica recolhido no botão **Abrir menu**.

## 3. Cadastros

### 3.1 Usuários (somente Administrador)

Menu **Administração › Usuários**.

![Lista de usuários](img/usuarios.png)

A lista mostra nome, e-mail e perfil de cada usuário. **Atualizar lista** consulta os dados de novo.

Para cadastrar, clique em **Novo usuário**:

![Cadastro de usuário](img/usuario-novo.png)

1. Preencha **Nome**, **E-mail**, **Senha inicial** e **Perfil**. Todos os campos são obrigatórios.
2. Clique em **Cadastrar usuário**.

Regras:

- O e-mail não pode estar em uso por outro usuário.
- A senha aceita até 72 caracteres simples. Acentos e símbolos ocupam mais espaço e reduzem esse limite.
- Entregue a senha inicial à pessoa por um canal seguro.

### 3.2 Clientes

Menu **Cadastros › Clientes**.

![Clientes](img/clientes.png)

À esquerda fica a lista de clientes e à direita, o formulário **Novo cliente**.

1. Informe **Nome**, **Telefone** e **Endereço**. Os três são obrigatórios.
2. O telefone é formatado enquanto você digita e precisa ter DDD: (xx) xxxx-xxxx para fixo ou (xx) xxxxx-xxxx para celular.
3. Clique em **Salvar cliente**. **Cancelar** limpa o formulário.

O endereço do cliente é sugerido automaticamente como endereço de entrega nos novos pedidos.

### 3.3 Produtos

Menu **Cadastros › Produtos**, ou a aba **Produtos** da mesma tela.

![Produtos](img/produtos.png)

1. Informe **Código**, **Nome** e **Estoque mínimo**. Os três são obrigatórios.
2. Clique em **Salvar produto**.

Regras:

- O código é único e é gravado em letras maiúsculas. Um código repetido é recusado, mesmo que digitado em minúsculas.
- O estoque mínimo é um número inteiro a partir de zero. Ele define quando o produto aparece em alerta no estoque (seção 6.1).
- Todo produto novo começa com saldo zero. O saldo só muda por entradas, despachos e ajustes.

Nesta versão não é possível editar nem excluir clientes, produtos ou usuários.

## 4. Pedidos

### 4.1 Lista de pedidos

Menu **Operação › Pedidos**.

![Lista de pedidos](img/pedidos.png)

A lista mostra **código**, **cliente**, **status** e **prazo de entrega**, com os pedidos mais recentes primeiro.

- **Filtros:** escolha um **Status**, um **Cliente** ou os dois ao mesmo tempo. **Limpar filtros** volta a mostrar todos.
- **Atrasados:** um pedido com prazo vencido que ainda não foi entregue nem cancelado aparece com a linha destacada, o selo **Atrasado** e o prazo em vermelho. Um pedido que vence hoje ainda não conta como atrasado.
- **Ver detalhes** abre o pedido.

### 4.2 Criar um pedido

Clique em **Novo pedido** na lista ou na tela inicial.

![Novo pedido](img/pedido-novo.png)

1. Escolha o **Cliente**. O **Endereço de entrega** é preenchido com o endereço do cliente, e você pode alterá-lo.
2. Informe o **Prazo de entrega**. Ele não pode ser anterior a hoje.
3. Em **Itens**, escolha o produto e a quantidade (número inteiro maior que zero). Use **+ Adicionar item** para incluir outros produtos e **Remover** para tirar um item. Cada produto pode aparecer uma vez por pedido.
4. Clique em **Criar pedido**.

O pedido nasce com o status **Criado** e recebe um **código de consulta** de 8 letras e números, gerado aleatoriamente. Informe esse código ao cliente: é com ele que o cliente acompanha a entrega no Portal (seção 7).

Criar o pedido não mexe no estoque. A baixa acontece só no despacho.

### 4.3 Detalhe do pedido e linha do tempo

![Detalhe do pedido](img/pedido-detalhe.png)

O detalhe mostra:

- **Dados do pedido:** cliente, prazo, endereço de entrega e o código de consulta do cliente.
- **Itens:** produtos e quantidades.
- **Linha do tempo:** cada mudança de status, com data, hora e o usuário que fez a mudança, junto com as ocorrências registradas. As próximas etapas aparecem em cinza.

A tela se atualiza sozinha a cada 10 segundos. Se outra pessoa avançar o pedido ou registrar uma ocorrência, a mudança aparece sem recarregar a página.

### 4.4 Avançar o status

O pedido segue sempre a mesma sequência, uma etapa por vez e sem volta:

**Criado → Em separação → Despachado → Em trânsito → Entregue**

O botão no alto da tela mostra a próxima etapa, por exemplo **Avançar para Em separação**. Cada clique grava data, hora e usuário na linha do tempo.

**Despacho e estoque.** Ao avançar para **Despachado**, o sistema tira do estoque a quantidade de cada item e registra uma **Saída** ligada ao pedido. Se algum produto não tiver saldo suficiente, o despacho é bloqueado e nada é baixado:

![Despacho bloqueado por falta de estoque](img/pedido-despacho-bloqueado.png)

O quadro mostra, para cada produto em falta, a quantidade solicitada, a disponível e a faltante. Use **Registrar entrada** para lançar a chegada do produto e depois tente despachar de novo. **Consultar saldos** abre a tela de estoque.

Se outra pessoa já tiver avançado o mesmo pedido, o sistema avisa que o status mudou e pede para atualizar a página, para que uma etapa não seja registrada duas vezes.

### 4.5 Editar ou cancelar

Editar e cancelar só são possíveis enquanto o pedido está em **Criado** ou **Em separação**. A partir do despacho, os botões **Editar** e **Cancelar pedido** deixam de aparecer.

- **Editar** abre o mesmo formulário da criação. É possível trocar cliente, endereço, prazo e itens.
- **Cancelar pedido** pede confirmação:

![Confirmação de cancelamento](img/pedido-cancelar.png)

Ao confirmar, o pedido passa para **Cancelado**, um status final: ele não pode mais ser editado nem avançar. **Voltar** fecha a janela sem cancelar.

### 4.6 Registrar uma ocorrência

Use ocorrências para registrar problemas na entrega sem mudar o status do pedido. No detalhe do pedido, clique em **Registrar ocorrência**, abaixo da linha do tempo.

![Registrar ocorrência](img/ocorrencia.png)

1. Escolha o **Tipo**: **Atraso**, **Avaria** ou **Destinatário ausente**.
2. Escreva a **Descrição**, com até 500 caracteres.
3. Confira a **Data** em que o fato aconteceu. A tela já sugere a data de hoje.
4. Clique em **Registrar ocorrência**.

A ocorrência aparece na linha do tempo com o nome de quem registrou. Pedidos **Entregues** ou **Cancelados** não aceitam novas ocorrências.

## 5. Acompanhamento de entregas

Menu **Operação › Acompanhamento**.

![Acompanhamento de entregas](img/entregas.png)

A tela tem duas abas:

- **Em andamento:** pedidos **Despachados** e **Em trânsito**, com o prazo mais próximo primeiro.
- **Atrasados:** todos os pedidos com prazo vencido que ainda não foram entregues nem cancelados, inclusive os que ainda estão no armazém.

Clique em um pedido para ver a linha do tempo dele no painel à direita. No painel:

- **Marcar como …** avança o pedido para a próxima etapa, por exemplo **Marcar como Entregue**.
- **Registrar ocorrência** abre o formulário da seção 4.6.

A tela se atualiza sozinha a cada 10 segundos, e o horário da última atualização aparece no canto superior direito. Se a conexão falhar, os últimos dados continuam na tela com um aviso, e o sistema tenta de novo no ciclo seguinte.

## 6. Estoque

O SGLU controla um único armazém, sempre em unidades inteiras.

### 6.1 Saldo e alerta de estoque mínimo

Menu **Operação › Estoque**.

![Saldo de estoque](img/estoque.png)

Para cada produto, a tela mostra o **saldo atual** e o **estoque mínimo**. Quando o saldo fica **igual ou abaixo** do mínimo, a linha é destacada com o selo **No mínimo** ou **Abaixo do mínimo**, e um aviso no topo informa quantos produtos estão nessa situação.

**Histórico** abre as movimentações do produto (seção 6.4). Os botões **Registrar entrada** e **Ajustar inventário** levam às telas das seções 6.2 e 6.3. Ajustar inventário só aparece para o Administrador.

### 6.2 Registrar entrada de produtos

Menu **Operação › Entrada de estoque**.

![Registrar entrada](img/estoque-entrada.png)

1. Escolha o **Produto**.
2. Informe a **Quantidade** (inteira e maior que zero) e a **Data** em que o produto chegou.
3. Clique em **Registrar entrada**.

A quantidade é somada ao saldo, e o sistema registra uma movimentação do tipo **Entrada**. O quadro **Últimas entradas** mostra os lançamentos mais recentes.

### 6.3 Ajuste de inventário (somente Administrador)

Menu **Operação › Ajuste de inventário**. Use depois de contar fisicamente o estoque.

![Ajuste de inventário](img/estoque-ajuste.png)

1. Escolha o **Produto**. O campo **Saldo no sistema** mostra o saldo atual.
2. Informe o **Saldo contado**. O campo **Diferença** calcula quanto será somado ou retirado.
3. Escreva a **Justificativa**, que é obrigatória.
4. Clique em **Salvar ajuste**.

O saldo passa a ser o valor contado, e o histórico registra um **Ajuste** com a diferença e a justificativa. Se a contagem for igual ao saldo do sistema, não há ajuste a fazer e o sistema avisa.

### 6.4 Histórico de movimentações

Na tela de estoque, clique em **Histórico** na linha do produto.

![Histórico de movimentações](img/estoque-movimentacoes.png)

A lista mostra cada movimentação, das mais recentes para as mais antigas:

- data e hora;
- tipo: **Entrada**, **Saída** ou **Ajuste**;
- quantidade (positiva para o que entra e negativa para o que sai);
- **saldo após** a movimentação;
- usuário responsável;
- o pedido (nas saídas) ou a justificativa (nos ajustes).

O link do pedido abre o detalhe dele. Use o campo **Produto** para trocar de produto sem voltar à lista.

## 7. Portal do Cliente

Página pública para o cliente acompanhar o pedido, **sem login**: **http://localhost:3000/acompanhamento**.

![Portal do Cliente](img/portal.png)

1. Digite o **código do pedido** (8 letras e números, recebido da Logística UFSCar). Maiúsculas e minúsculas são aceitas.
2. Clique em **Consultar**.

O portal mostra o **status atual**, o **prazo de entrega** e a **linha do tempo** com a data e a hora de cada etapa.

Por privacidade, o portal **não** mostra itens, endereço, nomes de funcionários, ocorrências internas nem dados de outros pedidos. Um código inexistente mostra **"Pedido não encontrado"**.

A página se atualiza sozinha a cada 10 segundos e para de consultar quando o pedido é entregue ou cancelado. Para mandar um link direto ao cliente, use **http://localhost:3000/acompanhamento/CÓDIGO**.

## 8. Relatórios de desempenho

Menu **Administração › Relatórios** (somente Administrador).

![Relatórios de desempenho](img/relatorios.png)

1. Escolha o período em **De** e **Até**. Ao abrir, a tela usa do dia 1º do mês atual até hoje.
2. Clique em **Aplicar**.

| Indicador | Como é calculado |
|---|---|
| **Pedidos no período** e **Pedidos por status** | Pedidos **criados** no período, agrupados pelo status atual |
| **Entregas no prazo** | Das entregas **registradas** no período, a porcentagem feita até a data do prazo |
| **Tempo médio de entrega** | Média, em dias, entre a criação do pedido e o registro da entrega, para as entregas do período |

Pedidos **cancelados** não entram em nenhum indicador. Se não houver entregas no período, os indicadores de prazo e de tempo médio ficam vazios.

## 9. Mensagens comuns

| Mensagem | O que significa | O que fazer |
|---|---|---|
| E-mail ou senha incorretos | Os dados de login não conferem | Confira e tente de novo. Se esqueceu a senha, peça ao Administrador |
| Sua sessão expirou ou não é mais válida | A sessão passou de uma hora ou foi invalidada | Entre novamente |
| Acesso negado | A tela é exclusiva do Administrador | Use as opções do seu menu |
| Despacho bloqueado por falta de estoque | Algum item não tem saldo suficiente | Registre a entrada do produto e despache de novo |
| O pedido já está com status … | Outra pessoa avançou o pedido antes | Atualize a página |
| O prazo de entrega não pode ser anterior a hoje | O prazo informado já passou | Escolha hoje ou uma data futura |
| A contagem é igual ao saldo no sistema | O ajuste não mudaria nada | Confira a contagem |
| Pedido não encontrado (Portal) | O código não existe | Confira as 8 letras e números com a Logística UFSCar |

## 10. Roteiro de demonstração

Roteiro de 10 a 15 minutos com a base de demonstração. As datas mudam conforme o dia em que a base foi criada.

| Código | Situação na base de demonstração |
|---|---|
| `2N7QK4PX` | Em trânsito, **atrasado**, com ocorrência de atraso |
| `638GEHVN` | Em separação, **atrasado** |
| `PKFTYEYY` | Em separação; pede 10 rolos de plástico bolha, mas há 6 em estoque (**despacho bloqueado**) |
| `GNFGX3B3`, `TY4PHK89` | Criados (podem ser editados, cancelados ou avançados) |
| `LUVWYKV4` | Em trânsito, dentro do prazo (bom para o Portal) |
| `UGMU9MBA` | Cancelado |

1. **Login e perfis:** entre como `admin@sglu.example` e mostre o menu completo.
2. **Pedidos:** na lista, filtre por status e mostre os atrasados destacados. Abra `2N7QK4PX` e mostre a linha do tempo com a ocorrência.
3. **Novo pedido:** crie um pedido e mostre o código de consulta gerado.
4. **Despacho bloqueado:** abra `PKFTYEYY` e clique em **Avançar para Despachado**. Em seguida, use **Registrar entrada** para lançar 4 ou mais rolos de **Plástico bolha 1 m** e despache de novo. Mostre a saída no histórico do produto.
5. **Acompanhamento:** abra a tela em duas janelas, avance um pedido em uma delas e veja a outra se atualizar em até 10 segundos.
6. **Portal:** em uma janela anônima, consulte `LUVWYKV4`. Consulte também um código inventado para mostrar "Pedido não encontrado".
7. **Estoque:** mostre os produtos em alerta e faça um ajuste de inventário com justificativa.
8. **Relatórios:** escolha o período do dia 1º do mês anterior até hoje para ver os indicadores com as entregas da base.
9. **Permissões:** saia, entre como `operador@sglu.example` e mostre que Usuários, Ajuste de inventário e Relatórios não aparecem. Abrir `/relatorios` pelo endereço mostra "Acesso negado".
