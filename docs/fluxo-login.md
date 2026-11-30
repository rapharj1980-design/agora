# Fluxo de cadastro e login — beta local Mcell

## Objetivo e limites

Este documento descreve o fluxo mínimo da beta local: criar conta com nome de usuário e senha, entrar, consultar a sessão e sair. A interface é uma página web; o navegador conversa com a aplicação PHP, e somente o PHP acessa o banco MySQL/MariaDB.

Google, WhatsApp, e-mail, recuperação de senha e integração do catálogo não fazem parte deste fluxo. A beta usa contas de teste.

## Visão geral

```text
Pessoa usuária
    │ interage com os formulários
    ▼
Página HTML + CSS + JavaScript
    │ requisições HTTP/JSON; cookie de sessão
    ▼
Rotas PHP da API ─── validação, CSRF e sessão
    │ consultas parametrizadas
    ▼
MySQL/MariaDB
```

O navegador não recebe credenciais do banco nem se conecta diretamente ao banco. A sessão é mantida pelo PHP por meio de cookie; o identificador da sessão não deve ser colocado no armazenamento local do navegador.

## 1. Abertura da página

1. O servidor entrega a página e inicializa a sessão PHP.
2. A página disponibiliza o token CSRF para o JavaScript.
3. O JavaScript consulta `GET api/sessao.php`, enviando o cookie da sessão.
4. Se o servidor encontrar uma sessão válida, a página mostra o nome de usuário e a área de boas-vindas da beta.
5. Se não houver sessão autenticada, mostra os formulários de login e cadastro.

A área de boas-vindas desta beta é uma confirmação visual do estado de autenticação. Qualquer página ou dado realmente privado, em uma etapa futura, deverá ser autorizado no servidor, e não apenas escondido pelo JavaScript.

## 2. Cadastro

1. A pessoa escolhe a opção de cadastro e informa nome de usuário e senha.
2. O JavaScript envia os valores em JSON por `POST api/cadastro.php`, com o cabeçalho `X-CSRF-Token` e o cookie da sessão.
3. O PHP verifica o método, o token CSRF, o formato e os limites dos campos no servidor.
4. O serviço de autenticação verifica se o nome está disponível, transforma a senha em hash e solicita ao repositório a gravação da conta.
5. O repositório grava os dados no banco por consulta parametrizada. O banco também deve impor unicidade ao nome de usuário para proteger contra cadastros simultâneos duplicados.
6. Em caso de sucesso, a página informa que a conta foi criada e retorna à opção de login. O cadastro não autentica automaticamente a pessoa.
7. Se os dados forem inválidos ou o nome já estiver em uso, o PHP retorna uma mensagem apropriada sem criar a conta.

Regras atuais no serviço: nome de usuário de 3 a 32 caracteres, usando letras sem acento, números, ponto, traço ou sublinhado; senha de 8 a 72 bytes. Esses limites são detalhes técnicos atuais e podem ser revistos antes de considerar o fluxo pronto para produção.

## 3. Login

1. A pessoa informa nome de usuário e senha no formulário de login.
2. O JavaScript envia os dados em JSON por `POST api/login.php`, com `X-CSRF-Token` e o cookie da sessão.
3. O PHP valida a requisição e procura a conta pelo nome de usuário usando consulta parametrizada.
4. A senha informada é comparada com o hash armazenado; o sistema nunca compara nem grava senha em texto puro no banco.
5. Se as credenciais forem válidas, o PHP renova o identificador de sessão e guarda nela somente o identificador e o nome de usuário necessários à beta.
6. O JavaScript consulta novamente `GET api/sessao.php`; se houver usuário autenticado, atualiza a página para a área de boas-vindas.
7. Se usuário ou senha estiverem incorretos, a resposta é genérica — “Usuário ou senha inválidos” — para não revelar se determinada conta existe.

## 4. Consulta da sessão

- Rota: `GET api/sessao.php`.
- O PHP lê a sessão associada ao cookie e retorna somente o estado da autenticação e os dados mínimos do usuário necessários à interface.
- Sem autenticação, retorna `user: null`; com autenticação, retorna o identificador e o nome de usuário.
- A resposta não deve incluir hash de senha, configuração interna ou credenciais do banco.

## 5. Logout

1. A pessoa aciona “Sair”.
2. O JavaScript envia `POST api/logout.php` com o token CSRF e o cookie da sessão.
3. O PHP limpa os dados da sessão, invalida a sessão no servidor e expira o cookie.
4. A página recarrega e, na nova consulta de sessão, volta a mostrar os formulários de acesso.

## Rotas previstas

| Método | Rota | Responsabilidade |
|---|---|---|
| `GET` | `api/sessao.php` | Consultar se há uma sessão autenticada. |
| `POST` | `api/cadastro.php` | Validar e criar uma conta beta. |
| `POST` | `api/login.php` | Validar credenciais e iniciar a sessão. |
| `POST` | `api/logout.php` | Encerrar a sessão atual. |

As rotas de alteração de estado aceitam JSON e exigem token CSRF. Respostas da API usam JSON e códigos HTTP apropriados; erros internos são registrados no log do servidor e não devem expor detalhes técnicos à pessoa usuária.

## Respostas e falhas esperadas

| Situação | Resultado esperado |
|---|---|
| Cadastro válido | Conta criada; solicitar login em seguida. |
| Nome de usuário já usado | Mensagem clara; nenhuma conta duplicada. |
| Campos inválidos | Mensagem de validação; não gravar os dados. |
| Login incorreto | Mensagem genérica; não iniciar sessão. |
| Sessão ausente | Mostrar formulários de acesso. |
| Falha de banco ou erro inesperado | Mensagem genérica para a interface; detalhe somente no log local. |
| CSRF ausente ou inválido | Rejeitar a requisição que altera estado. |
| Logout válido | Invalidar a sessão e retornar à tela de acesso. |

## Proteções básicas previstas

- Validar no servidor todos os campos, independentemente das validações do navegador.
- Armazenar senhas usando hash seguro do PHP (`password_hash`) e verificá-las com `password_verify`.
- Usar consultas SQL parametrizadas e restrição única para nome de usuário.
- Exigir token CSRF nas requisições de cadastro, login e logout.
- Renovar o identificador de sessão após login e destruir a sessão ao sair.
- Não expor credenciais do banco, hash de senha ou detalhes de exceções na interface.
- Usar HTTPS quando a aplicação for publicada; esta exigência não é substituída pelo token CSRF.

Este documento descreve o fluxo pretendido para a beta e não certifica que o sistema foi testado em XAMPP ou esteja pronto para produção. Alterações no comportamento devem ser alinhadas com `plano.md` e registradas em `decisoes.md`.