> Languages / Idiomas: [Português (Brasil)](README.pt-BR.md) · [English](README.en.md)

# Lili Personalizados — projeto para Google Antigravity

Este é um projeto estático editável em HTML, CSS e JavaScript, preparado para abrir em uma pasta local no Google Antigravity.

## Abrir no Antigravity

1. Extraia todo o ZIP para uma pasta fixa, por exemplo `D:\Projetos\Lili-Personalizados`.
2. Abra o Google Antigravity.
3. Escolha **Open Folder / Abrir pasta** e selecione a pasta extraída (a pasta que contém `index.html`, `styles.css`, `script.js` e `assets/`).
4. Peça ao agente para analisar primeiro a estrutura e fazer alterações diretamente nos arquivos dessa pasta.

## Visualizar localmente

Pode abrir `index.html` no navegador. Para um teste mais fiel usando servidor local, abra o terminal nessa pasta e execute:

```bash
python -m http.server 8000
```

Depois acesse `http://localhost:8000`.

## Estrutura

- `index.html`: conteúdo, SEO e categorias de produtos.
- `styles.css`: layout responsivo e identidade verde-sálvia/creme.
- `script.js`: menu mobile e links diretos de WhatsApp com mensagem por produto.
- `assets/`: logo/favicon e imagens WebP otimizadas.

## WhatsApp

O contato comercial deve ser configurado em ambiente ou conteúdo aprovado para divulgação. Não mantenha números pessoais ou dados de contato não autorizados neste README.

## Publicação

As alterações feitas localmente no Antigravity **não atualizam automaticamente** o site publicado. Depois de revisar as mudanças, faça um novo deploy/upload para a hospedagem escolhida.

## Índice da documentação

Consulte o [índice em português](docs/README.md) ou o [índice em inglês](docs/README.en.md) para navegar pela estrutura, fluxo no Antigravity, visualização local, privacidade e publicação.

## Instruções de desenvolvimento

Antes de contribuir, leia o [AGENTS.md](AGENTS.md) e o [índice da documentação](docs/README.md). As instruções registram comandos de validação, limites de segurança e critérios para reorganizar arquivos sem quebrar o projeto.
