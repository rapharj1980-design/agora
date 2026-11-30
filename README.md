# Mcell — Beta local de autenticação

## Objetivo

Este projeto está sendo planejado como uma beta local para testar o cadastro e o login de clientes da Mcell. O escopo é intencionalmente pequeno para facilitar o entendimento e a validação antes de evoluir o sistema.

> **Estado atual:** este README documenta a estrutura e o escopo acordados. A criação dos demais arquivos e a implementação da aplicação ainda são etapas futuras.

## Escopo da beta

Incluído no plano:

- Cadastro com nome de usuário e senha.
- Login e logout com sessão no PHP.
- Uma página protegida simples para confirmar que o usuário está autenticado.
- Banco MySQL/MariaDB local, com a estrutura definida em SQL.
- Execução local pelo XAMPP.
- Interface em HTML, CSS e JavaScript; processamento e autenticação no PHP.

Fora desta primeira etapa:

- Login/cadastro com Google ou WhatsApp.
- Login por e-mail, recuperação de senha ou envio de códigos.
- Perfis e níveis de acesso.
- Integração com o catálogo da Mcell.
- Publicação na Hostinger.

## Tecnologias e responsabilidades

| Parte | Tecnologia | Responsabilidade |
|---|---|---|
| Interface | HTML, CSS e JavaScript | Exibir formulários e mensagens e enviar as solicitações ao servidor. |
| Servidor | PHP | Validar os dados, processar cadastro/login/logout e controlar sessões. |
| Banco | MySQL ou MariaDB | Armazenar as contas e os dados necessários à autenticação. A definição e as mudanças do banco serão escritas em SQL. |
| Ambiente local | XAMPP | Fornecer Apache, PHP e MariaDB/MySQL para executar e testar a beta localmente. |

O navegador não deve se conectar diretamente ao banco. As credenciais do banco ficam no servidor, nunca no HTML ou no JavaScript. A implementação deverá armazenar senhas com hash e usar consultas parametrizadas.

## Estrutura planejada

```text
mcell/
├── README.md
├── .gitignore
├── docs/
│   ├── plano.md
│   ├── decisoes.md
│   └── fluxo-login.md
├── database/
│   ├── schema.sql
│   └── migrations/
│       └── 001_criar_usuarios.sql
├── app/
│   ├── config/
│   │   └── database.example.php
│   ├── bootstrap.php
│   ├── auth/
│   │   └── AuthService.php
│   └── users/
│       └── UserRepository.php
├── public/
│   ├── index.php
│   ├── api/
│   │   ├── cadastro.php
│   │   ├── login.php
│   │   ├── logout.php
│   │   └── sessao.php
│   └── assets/
│       ├── css/app.css
│       ├── js/app.js
│       └── img/
└── tests/
    └── checklist-manual.md
```

### Para que serve cada parte

- `docs/`: plano do trabalho, decisões registradas e descrição do fluxo de autenticação.
- `database/`: SQL de criação e evolução do banco.
- `app/`: configuração privada e lógica PHP reutilizável.
- `public/`: ponto de entrada servido pelo Apache, endpoints e arquivos da interface.
- `tests/`: roteiro de testes manuais da beta.
- `README.md`: visão geral, escopo e orientações do projeto.

## Preparação local planejada

Quando os arquivos da aplicação estiverem implementados:

1. Instalar e iniciar o XAMPP, com Apache e MySQL/MariaDB.
2. Colocar a pasta do projeto na área de projetos do Apache (normalmente `htdocs`).
3. Criar o banco local executando o SQL de `database/schema.sql` no phpMyAdmin ou cliente SQL.
4. Configurar a conexão local seguindo o exemplo em `app/config/database.example.php`, sem versionar credenciais reais.
5. Abrir a aplicação pelo endereço local servido pelo Apache — não abrir o PHP como arquivo direto no navegador.
6. Executar o checklist de `tests/checklist-manual.md` para verificar cadastro, login, acesso à página protegida, logout e erros esperados.

Os nomes e os passos poderão ser ajustados depois de confirmarmos o ambiente instalado e a implementação. Ainda não há credenciais nem dados reais neste documento.

## Versionamento com Git

Depois de revisar os arquivos no VS Code, inicialize ou use o repositório Git da pasta do projeto. Antes de registrar alterações, confira o que será incluído:

```bash
git status
```

O arquivo `.gitignore` deverá excluir configurações locais com senhas, logs e arquivos temporários. Não adicione credenciais, senhas reais nem dados pessoais ao Git.

## Próximas etapas propostas

1. Revisar este README e confirmar a estrutura.
2. Preencher `docs/plano.md`, `docs/decisoes.md` e `docs/fluxo-login.md`.
3. Escrever e revisar o SQL do banco.
4. Implementar a interface e a autenticação em PHP.
5. Testar a beta localmente no XAMPP antes de pensar na publicação.
