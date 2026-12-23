# Gens98 Ranking Dyno RS — Design do site

Data: 2026-12-22 · Status: aguardando aprovação

## 1. O que é e por quê

O **Gens98** é um canal de carros no YouTube. Em 2026, com patrocinadores e apoiadores, o canal
organizou o **Gens98 Ranking Dyno RS**: um evento gratuito em que carros inscritos sobem **uma vez**
no dinamômetro para medir a potência nas rodas (**whp**). Os resultados formam um ranking por
categoria e um ranking geral, o **Ranking Supremo**.

Hoje o evento não tem site: os resultados só aparecem nos vídeos. O objetivo é um site simples,
só frontend, que:

- explique o evento em poucas linhas, divulgue os prêmios e o canal;
- mostre os rankings (4 categorias + Supremo) de forma fácil de consultar e compartilhar;
- dê visibilidade aos patrocinadores.

O evento **está em andamento**: 46 carros já passaram e outros ainda vão passar. O site mostra
**apenas carros que já passaram** e vai sendo atualizado em lotes.

### Categorias (nomes oficiais)

| Sigla | Nome                       |
| ----- | -------------------------- |
| TDA   | Tração Dianteira Aspirado  |
| TDT   | Tração Dianteira Turbo     |
| TTA   | Tração Traseira Aspirado   |
| TTT   | Tração Traseira Turbo      |

O **Ranking Supremo** junta todas as categorias.

### Premiação

Por categoria (igual nas 4):

1. 60L de Gasolina Premium ou Etanol
2. Capacete Ayrton Senna
3. Inscrição Arrancada Top Street RS 2027 (1ª etapa)

Ranking Supremo:

1. R$2.800 em reprogramação + R$2.390 em coating cerâmico
2. R$1.200 em vale-compras
3. Volante Nardi Torino

## 2. Objetivos, não-objetivos e anti-objetivos

**Objetivos**

- Página inicial, página de ranking (abas Supremo + 4 categorias) e página de patrocinadores.
- Visual fiel à identidade das artes do evento (ver §5).
- Funciona bem no celular primeiro (o público vem do YouTube/Instagram), e também em tablet e desktop.
- Atualizar os dados é rápido, seguro e sempre passa pela aprovação do mantenedor (PR).
- Testes automatizados (unitários, componentes, E2E) rodando em todo PR.

**Não-objetivos (agora)**

- Backend, banco de dados, painel administrativo, login.
- Inscrição de carros pelo site.
- Lista de inscritos / estado "aguardando passada" (só se conhece quem já passou).
- Mais de uma passada por carro (a regra é exatamente uma).
- Atualização ao vivo sem deploy.
- Painel "placar" com todas as categorias ao mesmo tempo no desktop (pode virar task futura).
- Outros idiomas; tema claro.

**Anti-objetivos (seria um fracasso mesmo funcionando)**

- Um dado errado (categoria errada, whp com vírgula no lugar errado, carro duplicado) ir para o ar
  sem ninguém perceber.
- Um site com cara de template genérico, que não pareça o evento do vídeo.
- Ruim de usar no celular.

## 3. Restrições

- Só frontend: **React + Vite + TypeScript**, **shadcn/ui** (Tailwind), **TanStack Router**.
- Deploy na **Vercel**, configurado pelo mantenedor. O repositório só precisa estar pronto para isso
  (incluindo rewrite de SPA para links diretos como `/ranking/tdt`).
- Cada task é uma issue no GitHub; cada issue vira **um PR para `main`**, que só entra com aprovação
  do mantenedor.
- Commits no formato `tipo: mensagem curta`, com `tipo` ∈ `feat | fix | refactor | test | docs | chore | ci | style | perf`.
- **Nunca** incluir atribuição de IA em commits, PRs, issues ou documentos (sem `Co-Authored-By`,
  sem "Generated with…"). Vale também para templates e skills do projeto.
- Idioma do site e da documentação do projeto: português (Brasil). Código (nomes de variáveis,
  funções, arquivos) em inglês.

## 4. Abordagens consideradas (onde vivem os dados)

| | Abordagem | Prós | Contras |
|-|-|-|-|
| **A ✅** | Arquivo TypeScript no repo (`cars.ts`), validado por schema Zod e por testes | Erros barrados antes do ar; cada atualização é um PR com preview da Vercel; casa com "tudo com minha aprovação" | Só quem mexe no repo atualiza |
| B | CSV no repo | Editável no Excel | Perde tipagem na edição, passo extra de conversão; a skill de importação já cobre o "colar dados soltos" |
| C | Planilha Google lida em tempo real | Atualiza sem deploy | Quebra a regra de aprovação; erro vai pro ar na hora; depende da planilha estar pública/no ar |

**Escolhida: A.** Se os dados vierem numa planilha, ela é convertida para o `cars.ts` pela skill
`adicionar-carros` (§8).

## 5. Identidade visual

Referência: artes dos vídeos (logo "Gens98 Ranking Dyno RS", faixa "VECTRA GSI", grade de
patrocinadores). Mockups aprovados em `docs/superpowers/specs/mockups/` (fragmentos HTML de
referência; as imagens não estão versionadas).

- **Tema escuro apenas.** Fundo quase preto (`#0a0a0b`) com brilho radial vermelho no topo.
- **Vermelho** principal `#e10600`, destaque/brilho `#ff2a1f`. Superfícies de card `#141416`.
- **Tipografia:** Saira Condensed (pesos 500–900, itálico), hospedada no próprio site
  (`@fontsource`). Títulos em caixa alta, itálico, peso 900. Textos corridos e @ em fonte do sistema.
- **Faixa pincelada:** nome do carro em caixa alta sobre uma faixa vermelha inclinada, com bordas
  irregulares (como o "VECTRA GSI" dos vídeos). Componente reutilizável.
- **Abas inclinadas** (skew) com a aba ativa vermelha com brilho neon.
- **Cards neon:** fundo escuro, borda vermelha translúcida e brilho suave (usado nos patrocinadores).
- Detalhes decorativos opcionais: bandeira quadriculada, conta-giros, faíscas — sem atrapalhar leitura.

## 6. Páginas

Navegação no topo: **Início · Ranking · Apoiadores** (rótulo final de "Apoiadores" vs
"Patrocinadores" decidido na task da página). No celular vira menu ☰.

### 6.1 Ranking — `/ranking/$categoria`

- Rotas: `/ranking/supremo`, `/ranking/tda`, `/ranking/tdt`, `/ranking/tta`, `/ranking/ttt`.
  `/ranking` redireciona para `/ranking/supremo`. Categoria inválida → página 404.
- Abas no topo: **Supremo** e as 4 categorias, rotuladas com sigla + nome
  (ex.: "TDT · Dianteira Turbo"); no celular as abas rolam horizontalmente.
- Título grande da aba atual (ex.: "Ranking **Supremo**", "Dianteira **Turbo**").
- **Uma linha por carro**, em todos os tamanhos de tela:
  `posição · [faixa com nome do carro] + @instagram · whp e torque (kgf.m) · ícone YouTube`
  - posição grande em itálico; o 1º lugar com brilho;
  - `@instagram` é link para o perfil (opcional — some se não houver);
  - whp e torque com até duas casas decimais, sem arredondar (ex.: `152,72`), formato pt-BR;
  - ícone do YouTube abre o vídeo da passada, pode conter o minuto (`?t=`) (opcional — some se não houver);
  - no **Supremo**, cada linha mostra uma etiqueta pequena com a **sigla** da categoria.
- Mostra **só o nome do carro** (sem nome do dono).
- Desktop: coluna única centralizada, ~680px de largura. Tablet: mesma coluna, ocupando a largura útil.
- Categoria sem carros: mensagem "Nenhum carro nesta categoria ainda".
- Links externos abrem em nova aba, com `rel="noopener noreferrer"` e `aria-label` descritivo
  (ex.: "Ver passada do Gol GTI no YouTube").

### 6.2 Início — `/`

Ordem das seções:

1. **Hero:** logo do evento, texto curto explicando o evento, botão "Ver ranking"
   (desktop: também "Assistir no YouTube"; logo à esquerda, texto à direita).
2. **Premiação:** bloco **Ranking Supremo** (1º–3º) e bloco **Em cada categoria** com chips
   TDA · TDT · TTA · TTT e os prêmios 1º–3º. Os dois blocos com o **mesmo estilo** (sem coroa,
   sem borda especial no Supremo). Medalhas 1º/2º/3º em ouro/prata/bronze. Desktop: blocos lado a lado.
3. **O canal:** card com a foto do canal (`foto-canal.jpg`), nome, frase curta e botões YouTube e Instagram.
   Se existir uma playlist do evento, pode ser incorporada (decidir na task).
4. **Prévia dos patrocinadores:** grade com os logos e link "Conheça os apoiadores →".

Os textos são definidos na task da página.

### 6.3 Patrocinadores — `/apoiadores`

- Título + frase curta.
- **Grade de cards neon** (como na arte): logo, nome e @ ou site. **O card inteiro é clicável**
  e abre a página do patrocinador (Instagram ou site) em nova aba.
- 2 por linha no celular, 4 por linha no desktop (largura máx. ~760px, centralizado).
- Patrocinadores atuais (8): Innate, TorqX Performance, Postos PR (Verdes Campos), Top Street RS,
  Pilha's Customs, Veloce Pneus, Benditas Lasanhas, JF Car Studio.

### 6.4 Comum

- Página 404 no estilo do site, com link para o início.
- `<title>` por página, meta description e tags Open Graph (prévia bonita ao colar o link no
  WhatsApp/Instagram). Favicon a partir da foto do canal.

## 7. Dados e regras

Todos os dados ficam em `src/data/`, tipados e validados com Zod. Um teste roda o schema sobre os
dados reais — dado inválido quebra o CI.

```ts
type CategoryId = 'TDA' | 'TDT' | 'TTA' | 'TTT'

interface Car {
  id: string          // slug único, ex. 'gol-gti-20t'
  name: string        // nome do carro/projeto como aparece na faixa
  category: CategoryId
  whp: number         // > 0, até 2 casas decimais
  torque?: number     // kgf.m, > 0, até 2 casas decimais
  instagram?: string  // handle sem '@', ex. 'golgti_turbo'
  videoUrl?: string   // URL do YouTube (youtube.com ou youtu.be), pode ter ?t=
}

interface Sponsor {
  id: string
  name: string
  logo: string        // caminho do asset
  url: string         // Instagram ou site
  handle?: string     // texto exibido no card (ex. '@innate' ou 'veloce.com')
}
```

Também em dados: as categorias (sigla, nome, slug da rota — lista configurável, incluir uma nova
categoria não exige mexer em layout), os prêmios (Supremo e por categoria) e os links do canal.

**Regras do ranking** (funções puras, testadas):

- Ordenação por whp decrescente.
- **Empate:** mesma posição, e a próxima pula (ex.: 1, 2, 3, 3, 5). Entre empatados, ordem
  alfabética do nome (pt-BR) só para exibição.
- Supremo = todos os carros; categoria = filtro pela sigla.
- Validações: `id` único, nome não vazio, categoria válida, whp e torque > 0 com no máximo 2 casas decimais,
  `instagram` sem `@` e sem URL, `videoUrl` de domínio do YouTube.

Até chegarem os dados reais, o site usa **dados de exemplo** (fictícios, claramente marcados).

## 8. Fluxo de trabalho e ferramentas

- **Gerenciador de pacotes:** pnpm. **Qualidade:** TypeScript estrito, ESLint, Prettier.
- **Rotas:** TanStack Router com rotas baseadas em arquivo (plugin do Vite).
- **Testes:**
  - Vitest — regras do ranking, formatação de whp, validação dos dados;
  - Testing Library — componentes (ex.: linha sem Instagram/vídeo, abas, card de patrocinador);
  - Playwright — fluxos em viewport de celular e desktop (navegar, trocar abas, abrir link direto
    de categoria, 404) + checagem de acessibilidade com axe.
- **CI (GitHub Actions)** em todo PR: lint, typecheck, testes unitários/componentes, build, E2E.
- **Commits:** commitlint + husky validando o prefixo.
- **GitHub:** template de PR (o que muda, issue relacionada `Closes #n`, como testar, checklist,
  prints quando houver UI), templates de issue, labels por tipo e por área.
- **Branches:** `tipo/<numero-da-issue>-<slug>`, ex. `feat/7-pagina-ranking`.
- **`CLAUDE.md` do projeto** com as convenções acima.
- **Skills do projeto** (`.claude/skills/`):
  - `iniciar-task` — recebe o número da issue, lê a issue, cria a branch, segue as convenções e ao
    final abre o PR com o template, ligado à issue;
  - `adicionar-carros` — recebe dados colados (texto, planilha, print), normaliza para o formato de
    `Car`, mostra a tabela para conferência, atualiza `cars.ts`, roda os testes e abre o PR
    (`feat: adiciona N carros ao ranking`).
- **Agentes:** nenhum por enquanto.

## 9. Pendências de conteúdo (não bloqueiam o início)

- Planilha com os 46 carros que já passaram (e os próximos).
- Logo do evento em boa resolução; logos dos patrocinadores em arquivos separados (PNG transparente/SVG)
  e o link de cada um.
- Links do canal (YouTube, Instagram) e, se existir, playlist do evento.
- Textos da home e da página de patrocinadores.

## 10. Proposta de divisão em tasks

Ordem sugerida (cada item = 1 issue = 1 PR):

1. **chore: convenções do repositório** — `.gitignore`, `CLAUDE.md`, template de PR, templates de
   issue, labels, skill `iniciar-task`.
2. **chore: scaffold do projeto** — Vite + React + TS + pnpm, Tailwind + shadcn, TanStack Router,
   ESLint/Prettier, `vercel.json`, rotas vazias.
3. **test: infraestrutura de testes** — Vitest + Testing Library, Playwright + axe, testes de fumaça.
4. **ci: pipeline e commits** — GitHub Actions, commitlint + husky.
5. **feat: identidade visual e layout** — tokens de cor, fonte, faixa pincelada, abas, header/nav com
   menu mobile, rodapé, 404.
6. **feat: dados e regras do ranking** — schemas Zod, funções de ranking (empates), formatação de whp,
   dados de exemplo.
7. **feat: página de ranking** — rotas por categoria, abas, linhas, estado vazio.
8. **feat: página inicial** — hero, premiação, canal, prévia de patrocinadores.
9. **feat: página de patrocinadores** — grade de cards clicáveis.
10. **feat: skill adicionar-carros**.
11. **feat: SEO e compartilhamento** — títulos, meta, Open Graph, favicon.
12. **feat: dados reais do ranking** — carregar os carros reais (depende da planilha).
13. **feat: assets reais** — logo do evento e logos dos patrocinadores (depende dos arquivos).

## 11. Decisões tomadas sem consulta (revisar)

- Node 22 LTS, fixado em `.nvmrc` e `engines`.
- E2E no CI roda contra o build local (`vite preview`), não contra o preview da Vercel.
- Rodapé: links do canal (YouTube/Instagram) e "© Gens98 Ranking Dyno RS".
- Na prévia de patrocinadores da home, a grade inteira leva para `/apoiadores`.
- "Ver ranking" leva para `/ranking/supremo`.
- whp e torque com no máximo 2 casas decimais, como na planilha real.
- Empate: mesma posição, próxima pula (1, 2, 3, 3, 5).

## 12. Deixado para quem implementa

- Estrutura interna de pastas/componentes, nomes, uso de primitivos do shadcn.
- Detalhes finos de espaçamento, animações sutis e breakpoints exatos (respeitando §5–6).
- Escolha de ícones (ex.: lucide) e do componente de menu mobile.
