# Documentação — Lili Personalizados

Índice de referência do site institucional e catálogo digital estático da Lili Personalizados.

## Comece por aqui

| Objetivo | Documento |
|---|---|
| Entender o projeto e abrir no Antigravity | [README principal](../README.md) |
| Consultar instruções de edição assistida | [Prompt para Antigravity](../PROMPT-ANTIGRAVITY.txt) |
| Revisar segurança e privacidade | [Política de segurança](../SECURITY.md) |
| Visualizar localmente | [Servidor local com Python](../README.md#visualizar-localmente) |

## Estrutura

- `index.html` — conteúdo, metadados SEO, categorias e estrutura da página.
- `styles.css` — identidade visual, layout e responsividade.
- `script.js` — navegação mobile e links de contato/WhatsApp.
- `assets/` — logotipo, favicon e imagens estáticas.
- `dev_server.py` — servidor local auxiliar.

## Fluxo de desenvolvimento

1. Abrir a pasta do repositório no Google Antigravity.
2. Analisar HTML, CSS, JavaScript e assets antes de editar.
3. Preservar a identidade visual e a responsividade mobile.
4. Testar navegação, links de contato, carregamento das imagens e layout em telas pequenas.
5. Revisar SEO, acessibilidade e desempenho antes de publicar.
6. Fazer deploy manual na hospedagem escolhida; alterações locais não publicam automaticamente o site.

## Limites do projeto

- O repositório documenta um site estático; não há backend, banco de dados, autenticação ou checkout implementados.
- Não incluir telefones pessoais, credenciais, links privados ou dados de clientes sem autorização para publicação.
- Links comerciais e contatos devem ser aprovados antes de divulgação pública.
- Não assumir que uma integração ou recurso planejado existe apenas porque aparece em um prompt de desenvolvimento.

## Convenções de manutenção

1. Atualize este índice quando a estrutura mudar.
2. Preserve nomes e caminhos dos assets referenciados no HTML/CSS.
3. Otimize imagens e evite adicionar arquivos grandes desnecessários.
4. Mantenha Vibecoding transparente; revisão, testes e aprovação de conteúdo permanecem sob responsabilidade humana.

## Instruções para agentes e colaboradores

Antes de alterar código, documentação ou infraestrutura, leia as [instruções do repositório](../AGENTS.md). Elas definem comandos de referência, limites de segurança, regras para arquivos gerados, critérios de validação e cuidados para mudanças estruturais.
- [Mapa da estrutura do repositório](REPOSITORY_MAP.md) — diretórios, responsabilidades e cuidados de manutenção.


## Arquivos da raiz

- [Catálogo dos arquivos da raiz](ROOT_FILE_CATALOG.md) — finalidade dos arquivos de conteúdo, desenvolvimento e segurança.
