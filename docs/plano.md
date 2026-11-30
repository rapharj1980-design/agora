# Plano de construção — beta local Mcell

## Objetivo
Construir e testar localmente uma beta simples de cadastro e autenticação. A organização deve permitir, mais adiante, migrar para a Hostinger sem refazer a lógica central nem misturar a autenticação com o catálogo da Mcell.

Este documento registra o plano; não significa que todas as etapas estejam implementadas ou aprovadas.

## Escopo inicial
- Cadastro e login com nome de usuário e senha.
- Logout e uma área simples visível somente após autenticação.
- Uma tela web para os formulários, com HTML, CSS e JavaScript.
- PHP no servidor e MySQL/MariaDB local, com estrutura e mudanças do banco definidas em SQL.
- XAMPP como ambiente local inicial, usando dados fictícios durante os testes.

## Fora do escopo da beta
- Login/cadastro com Google ou WhatsApp.
- E-mail, recuperação automática de senha ou envio de códigos.
- Perfis e permissões, painel administrativo e integração do catálogo.
- Publicação na Hostinger e uso de dados reais de clientes.

Esses itens só entram após avaliação e aprovação em uma etapa futura.

## Partes e responsabilidades
| Parte | Tecnologia / infraestrutura | Responsabilidade |
|---|---|---|
| Interface | HTML, CSS e JavaScript | Apresentar cadastro/login, enviar os dados ao PHP e mostrar o resultado. Não conecta ao banco nem guarda segredos. |
| Aplicação | PHP | Validar dados no servidor, executar cadastro/autenticação e gerenciar a sessão. |
| Banco | MySQL ou MariaDB + SQL | Persistir contas de teste. A definição da estrutura e suas alterações são mantidas em arquivos SQL. |
| Ambiente local | XAMPP (Apache, PHP e MariaDB) | Servir a aplicação e fornecer o banco durante o desenvolvimento e os testes locais. |
| Versionamento | Git | Registrar alterações aprovadas; configurações locais e segredos ficam fora do repositório. |
| Hospedagem futura | Hostinger | Destino possível após a beta ser testada; não faz parte da primeira etapa. |

## Ordem de construção
1. Revisar e aprovar a estrutura de pastas, o README e os documentos de planejamento.
2. Preparar o XAMPP e confirmar que a aplicação pode ser servida localmente.
3. Definir a tabela de usuários em SQL e aplicar a estrutura ao banco local.
4. Configurar a conexão PHP com o banco sem expor credenciais ao navegador nem ao Git.
5. Implementar cadastro, login, logout e verificação da sessão no PHP.
6. Conectar a tela aos recursos PHP e apresentar mensagens claras sem revelar detalhes internos.
7. Executar o checklist manual com contas de teste e corrigir os problemas encontrados.
8. Registrar no Git um ponto de versão após a revisão; planejar a publicação e o catálogo separadamente.

A ordem pode ser ajustada conforme as decisões registradas em `decisoes.md`. Não avançar para integrações ou publicação sem acordo explícito.

## Segurança mínima prevista
- Armazenar senhas com hash seguro do PHP; nunca em texto puro.
- Usar consultas SQL parametrizadas no acesso a dados.
- Validar os dados no servidor, mesmo que também exista validação na tela.
- Manter configurações e credenciais fora da pasta pública e do Git.
- Usar sessões PHP com opções seguras e encerrar a sessão ao sair.
- Usar HTTPS quando a aplicação for publicada.

## Critérios para considerar a beta testável
- Um usuário de teste consegue se cadastrar e entrar.
- Credenciais inválidas não autenticam e recebem uma resposta apropriada.
- A área protegida exige uma sessão válida, inclusive após atualizar a página.
- Logout encerra a sessão e impede continuar acessando a área protegida.
- A senha não aparece em texto puro no banco ou nas respostas da aplicação.
- O checklist manual registra os resultados e eventuais limitações do ambiente local.
