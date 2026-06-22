# Casa Fé Mangaratiba

> _"Sua fé tem um lugar para chamar de casa"_

Vitrine digital da **Casa Fé Mangaratiba** — loja de artigos religiosos, velas rituais, incensos selecionados, cristais nativos, banhos de ervas sagradas, guias, patuás, estátuas e imagens consagradas. Atende Mangaratiba, Muriqui e Praia do Saco (RJ), com entregas respeitosas.

Este repositório contém o site (SPA em React + Vite + Tailwind 4 + Motion) com catálogo filtrável por categoria e linhagem, carrinho integrado ao WhatsApp e um Altar Virtual para acender velas simbólicas de intenção.

## Stack

- **React 19** + **Vite 6** + **TypeScript**
- **Tailwind CSS 4** (via `@tailwindcss/vite`)
- **Motion** (Framer Motion) para transições e microinterações
- **Lucide React** para ícones

## Estrutura

```
src/
  App.tsx       # Single-page app: Hero, Essência, Categorias, Catálogo, Altar, Entrega, Visita
  data.ts       # Catálogo de produtos, categorias, linhagens e depoimentos
  types.ts      # Tipos do domínio
  index.css     # Tokens de design (paleta burgundy + gold), fontes Cinzel/Inter/JetBrains Mono
  main.tsx      # Bootstrap React
index.html      # Shell com lang=pt-BR, meta description, Open Graph
```

## Setup local

**Pré-requisitos:** Node.js 20+

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # gera dist/
npm run lint     # tsc --noEmit
```

## Configuração

Não há segredos obrigatórios. O contato WhatsApp é configurado em `src/App.tsx` na constante `phoneNumber` (atualmente `+55 21 99991-8086`).

## Dados da empresa

- **Nome:** Casa Fé Mangaratiba
- **CNPJ:** 32.400.267/0001-62
- **Endereço:** Estrada São João Marcos, Gleba 2, Loja 3 — Praia do Saco, Mangaratiba, RJ (entre a secretaria de saúde e o cemitério)
- **WhatsApp:** (21) 99991-8086

## Domínio espiritual

Marca construída sob a guarda ancestral de **Exu Caveira** — ancoragem, transmutação e proteção. Copy, identidade visual e arquétipos em `vault/01_Projects/Casa Fé/`.

## Licença

Privado. © Casa Fé Mangaratiba.
