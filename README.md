# Portfólio

Site pessoal de Erick Gustavo: projetos com demonstração, trajetória e contato.

**No ar:** https://erickgustavo.vercel.app

A trajetória é desenhada como um histórico do Git: formação no tronco, projetos e bolsas em ramos que saem e voltam. O site é estático, feito com [Astro](https://astro.build), e não envia nenhum JavaScript para o navegador.

## Rodar

Use Node.js 24.

```bash
npm ci
npm run dev
```

| Comando | O que faz |
| --- | --- |
| `npm run check` | Confere os tipos |
| `npm run build` | Gera o site em `dist/` |
| `npm test` | Abre o site gerado no navegador e confere acessibilidade, teclado, links e largura |

Para os testes, gere o site antes e instale o navegador com `npx playwright install chromium`. Se já tiver um Chromium, informe o caminho em `CHROMIUM_PATH`.

## Onde mexer

| Arquivo | Conteúdo |
| --- | --- |
| `src/data/projetos.ts` | Projetos e estudos de caso |
| `src/data/trajetoria.ts` | Linha do tempo e o desenho dos ramos |
| `src/assets/telas/` | Telas dos projetos, sempre com dados fictícios |
| `public/curriculo-erick-gustavo.pdf` | Currículo, sem telefone |
| `vercel.json` | Cabeçalhos de segurança |

## Créditos

ETE Conectada, Intergil, ETE Gamificada, Cadê Meu Rango e JC Montagens foram feitos com [Tacyo Henrique](https://github.com/tacyohenrique). A fonte é a [Manrope](https://github.com/sharanda/manrope), com licença OFL.
