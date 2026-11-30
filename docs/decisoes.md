# Decisões do projeto — beta local Mcell

**Status:** documento de referência para a fase de planejamento. Registra o que já foi combinado e separa isso do que ainda depende de decisão. Não autoriza, por si só, começar implementação.

## Decisões confirmadas

| Tema | Decisão acordada | Observação |
|---|---|---|
| Objetivo desta etapa | Preparar uma beta simples e funcional para testar cadastro e autenticação. | O catálogo e outras funções da Mcell não entram automaticamente neste escopo. |
| Desenvolvimento inicial | Executar localmente. | XAMPP foi aceito como ambiente proposto. |
| Linguagem do servidor | PHP. | A preferência é continuar sem React. |
| Banco de dados | MySQL/MariaDB no ambiente local, com destino previsto na Hostinger. | A Hostinger foi aprovada como direção de hospedagem; a publicação fica para uma etapa posterior. |
| Definição do banco | Usar SQL para criar e evoluir a estrutura. | Alterações de esquema devem ser registradas em arquivos SQL versionados. |
| Interface | HTML, CSS e JavaScript. | A tela pode ser apresentada como uma página única; isso não significa misturar interface, lógica PHP e banco em um único arquivo. |
| Autenticação da beta | Cadastro e login com nome de usuário e senha. | Google e WhatsApp foram retirados do escopo inicial. |
| Escopo mínimo após login | Uma área/tela simples para confirmar que a sessão autenticada funciona. | Não representa ainda as funções completas do catálogo. |
| Organização do projeto | Separar documentação, banco/SQL, aplicação, interface e testes em pastas. | O código da estrutura foi discutido para ser executado pelo usuário no VS Code; não implica acesso do assistente ao computador local. |

## Propostas técnicas para revisão

Estas escolhas são recomendações de implementação, não requisitos que o usuário confirmou individualmente:

- Usar PDO no PHP para conectar ao MySQL/MariaDB e executar consultas parametrizadas.
- Armazenar senhas com hash apropriado (`password_hash`) e verificá-las com `password_verify`.
- Validar os dados no servidor e usar sessões PHP para manter o login.
- Guardar credenciais locais fora da pasta pública e não adicioná-las ao Git.
- Usar dados fictícios durante os testes.

## Fora do escopo desta beta

- Login/cadastro com Google ou WhatsApp.
- Cadastro por e-mail, recuperação automática de senha ou verificação por código.
- Perfis de acesso, painel administrativo e integração do catálogo.
- Publicação em produção ou configuração efetiva da Hostinger.

## Pontos a decidir antes de implementar

1. Quais regras o nome de usuário deve seguir (tamanho, caracteres permitidos e se poderá ser alterado)?
2. Como lidar com uma conta esquecida, já que não haverá e-mail nem recuperação automática nesta beta?
3. Quais medidas adicionais de sessão e proteção contra tentativas de login entram no protótipo local?
4. Qual versão/ambiente de PHP e MySQL/MariaDB será usada no XAMPP instalado pelo usuário?

## Revisão de decisões

Qualquer mudança de escopo ou escolha técnica deve ser registrada aqui antes de orientar a implementação correspondente, preservando o histórico do que foi decidido e do que ainda é apenas proposta.
