# Mazzoti Autopeças

Site de consulta de aplicação de peças por veículo, feito com React, Vite e componentes shadcn/ui.

## Desenvolvimento local

```powershell
cd site
npm ci
npm run dev
```

## Publicação

O GitHub Actions compila `site/` e publica o resultado em `site/dist` no GitHub Pages a cada atualização da branch `main`.

O formulário prepara e copia um resumo da consulta no navegador. Não há integração com estoque nem envio automático para a loja.
