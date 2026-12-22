# Gens98 Ranking Dyno RS — Plano de implementação

> **Para agentes:** use a skill do projeto `iniciar-task` (criada na Task 1) para executar **uma task por vez**; cada task é uma issue no GitHub e vira um PR para `main` que só entra com aprovação do mantenedor. Passos em checkbox (`- [ ]`).

**Objetivo:** site só-frontend do evento Gens98 Ranking Dyno RS com home, rankings (Supremo + 4 categorias) e patrocinadores.

**Arquitetura:** SPA React com rotas por arquivo (TanStack Router). Os dados (carros, patrocinadores, prêmios, canal) são módulos TypeScript em `src/data/`, validados por schemas Zod e por testes; as regras de ranking são funções puras em `src/features/ranking/`. Deploy estático na Vercel com rewrite de SPA.

**Stack:** pnpm, Vite, React, TypeScript estrito, Tailwind + shadcn/ui, TanStack Router, Zod, Vitest + Testing Library, Playwright + @axe-core/playwright, ESLint, Prettier, commitlint + husky, GitHub Actions. Versões: a estável mais recente no momento do scaffold.

**Spec:** `docs/superpowers/specs/2026-12-22-ranking-dyno-design.md` (ler antes de qualquer task; mockups em `docs/superpowers/specs/mockups/`).

## Restrições globais

- Node 22 LTS (`.nvmrc` = `22`, `engines.node` = `>=22`); pnpm.
- Commits `tipo: mensagem curta`, `tipo` ∈ `feat | fix | refactor | test | docs | chore | ci | style | perf`.
- **Nunca** atribuição de IA em commits, PRs, issues, docs, templates ou skills.
- Um PR por task, base `main`, corpo com `Closes #<issue>`; nunca fazer merge — o mantenedor aprova.
- Branch: `tipo/<numero-da-issue>-<slug>` (ex. `feat/7-pagina-ranking`).
- Textos do site e docs em pt-BR; código em inglês.
- Tema escuro apenas. Cores: fundo `#0a0a0b`, vermelho `#e10600`, brilho `#ff2a1f`, card `#141416`. Fonte Saira Condensed (500–900, itálico) via `@fontsource`.
- Categorias: `TDA` Tração Dianteira Aspirado · `TDT` Tração Dianteira Turbo · `TTA` Tração Traseira Aspirado · `TTT` Tração Traseira Turbo.
- Rotas: `/`, `/ranking` → `/ranking/supremo`, `/ranking/{supremo|tda|tdt|tta|ttt}`, `/apoiadores`, 404.
- Links externos: `target="_blank"` + `rel="noopener noreferrer"`.
- Antes de abrir PR: `pnpm lint && pnpm typecheck && pnpm test && pnpm build && pnpm test:e2e` verdes (cada comando a partir da task em que passa a existir).

## Foco de revisão

1. **Nome de carro longo no celular** (ex. "Chevrolet Opala Diplomata 4.1 Turbo" em 360px) — deve quebrar/encolher sem rolagem horizontal da página. → teste E2E na Task 7.
2. **Recarregar link direto na Vercel** (`/ranking/tdt`) — sem rewrite a Vercel devolve 404. → teste do `vercel.json` na Task 2.
3. **Slug em maiúsculas ou inválido** (`/ranking/TDT`, `/ranking/xyz`) — maiúsculas redirecionam para minúsculas; inválido mostra a 404. → E2E na Task 7.
4. **Dado digitado errado** (whp `132.45`, `@` no Instagram, link que não é YouTube, id repetido) — o CI quebra. → testes de schema na Task 6.
5. **Navegação por teclado no menu mobile** — abre pelo botão, Esc fecha, foco visível. → E2E na Task 5.

---

## Mapa de arquivos

```
.gitattributes  .gitignore  .nvmrc  .prettierrc  CLAUDE.md
package.json  pnpm-lock.yaml  vite.config.ts  tsconfig*.json  eslint.config.js
components.json  vercel.json  index.html  playwright.config.ts  commitlint.config.js
.husky/commit-msg
.github/pull_request_template.md  .github/ISSUE_TEMPLATE/task.yml  .github/workflows/ci.yml
.claude/skills/iniciar-task/SKILL.md  .claude/skills/adicionar-carros/SKILL.md
public/                      # favicon, og-image, logos (sponsors/), foto do canal
src/main.tsx                 # monta o RouterProvider
src/routeTree.gen.ts         # gerado pelo plugin do router (versionado)
src/styles/globals.css       # Tailwind + tokens de tema + fonte
src/routes/__root.tsx        # layout: header, <Outlet/>, footer, notFoundComponent
src/routes/index.tsx         # home
src/routes/ranking/index.tsx # redirect → /ranking/supremo
src/routes/ranking/$slug.tsx # página de ranking
src/routes/apoiadores.tsx
src/components/ui/           # shadcn
src/components/layout/{SiteHeader,MobileNav,SiteFooter,NotFound}.tsx
src/components/brand/{BrushLabel,PageTitle,NeonCard}.tsx
src/features/ranking/{ranking.ts,format.ts,RankingRow.tsx,RankingList.tsx,CategoryTabs.tsx}
src/features/home/{Hero,PrizesSection,ChannelCard,SponsorsPreview}.tsx
src/features/sponsors/{SponsorCard,SponsorGrid}.tsx
src/data/{schema.ts,categories.ts,cars.ts,sponsors.ts,prizes.ts,channel.ts}
src/lib/links.ts
src/test/setup.ts            # jest-dom
e2e/*.spec.ts
```

Testes unitários/componentes ficam ao lado do arquivo (`*.test.ts(x)`); E2E em `e2e/`.

---

### Task 1: chore — convenções do repositório

Sem código de app. Entrega as regras e ferramentas de processo que todas as outras tasks usam.

**Arquivos:**
- Criar: `.gitattributes` (`* text=auto eol=lf`), `CLAUDE.md`, `.github/pull_request_template.md`, `.github/ISSUE_TEMPLATE/task.yml`, `.claude/skills/iniciar-task/SKILL.md`
- Modificar: `.gitignore` (manter `.superpowers/`; adicionar `node_modules/`, `dist/`, `coverage/`, `playwright-report/`, `test-results/`, `.env*`, `.vercel`)

**Produz:** convenções que as tasks 2–13 seguem; skill `iniciar-task`.

- [ ] **Passo 1: `CLAUDE.md`** — resumo do projeto (1 parágrafo + link para spec e plano), comandos pnpm, convenção de commits/branches/PR das Restrições globais, regra "sem atribuição de IA", "nunca fazer merge", estrutura de pastas do Mapa de arquivos, idioma (site pt-BR, código em inglês).
- [ ] **Passo 2: template de PR** com seções: `## O que muda`, `## Issue` (`Closes #`), `## Como testar`, `## Prints` (celular e desktop, quando houver UI), `## Checklist` (`- [ ] lint`, `- [ ] typecheck`, `- [ ] testes`, `- [ ] build`, `- [ ] e2e`, `- [ ] segue a spec`). Nenhuma linha de atribuição.
- [ ] **Passo 3: template de issue `task.yml`** com campos: Contexto, O que fazer, Critérios de aceite, Testes esperados, Dependências, Referências (spec/plano).
- [ ] **Passo 4: skill `iniciar-task`** (`SKILL.md` com frontmatter `name`, `description` que dispare em "iniciar task #N"/"começar issue N"). Fluxo:
  1. `gh issue view <N>`; ler a task correspondente no plano e as seções citadas da spec;
  2. `git switch main && git pull`; criar branch `tipo/<N>-<slug>` (tipo pelo título da issue);
  3. implementar em TDD seguindo os passos da task; commits pequenos com prefixo;
  4. rodar a verificação das Restrições globais; corrigir até verde;
  5. `git push -u origin <branch>`; `gh pr create --base main` usando o template, `Closes #<N>`, prints quando houver UI;
  6. nunca fazer merge, nunca adicionar atribuição de IA; reportar o link do PR.
- [ ] **Passo 5: labels** — já criadas no GitHub junto com as issues; só documentar no `CLAUDE.md` quais existem e quando usar: tipo `feat`, `chore`, `test`, `ci`, `docs`; área `infra`, `design`, `dados`, `ranking`, `home`, `apoiadores`, `skills`; `bloqueada` (aguardando conteúdo externo).
- [ ] **Passo 6: verificar** — `git ls-files --eol` mostra `lf` nos arquivos de texto novos; template de PR aparece ao abrir PR desta própria task.
- [ ] **Passo 7: commit e PR** — `chore: adiciona convenções do repositório`.

---

### Task 2: chore — scaffold do projeto

**Arquivos:** criar `package.json`, `vite.config.ts`, `tsconfig*.json`, `eslint.config.js`, `.prettierrc`, `.nvmrc`, `components.json`, `vercel.json`, `index.html`, `src/main.tsx`, `src/styles/globals.css`, `src/routes/{__root,index,apoiadores}.tsx`, `src/routes/ranking/{index,$slug}.tsx`, `src/routeTree.gen.ts`, `src/vercel.test.ts`.

**Produz:** scripts `dev`, `build` (`tsc -b && vite build`), `preview`, `lint`, `format`, `typecheck` (`tsc -b`), `test` (`vitest run`), `test:watch`; alias `@/` → `src/`; rotas existentes renderizando um `<h1>` provisório; `src/routes/ranking/$slug.tsx` com param `slug: string`.

- [ ] **Passo 1:** criar projeto Vite React-TS com pnpm; TypeScript `strict: true`, `noUncheckedIndexedAccess: true`.
- [ ] **Passo 2:** Tailwind + `shadcn init` (tema escuro, cor base neutra); `@tanstack/react-router` + plugin do Vite com `autoCodeSplitting`; `routeTree.gen.ts` versionado e ignorado no ESLint/Prettier.
- [ ] **Passo 3:** Vitest configurado no `vite.config.ts` (ambiente `node` por padrão; jsdom fica para a Task 3).
- [ ] **Passo 4: teste que falha** `src/vercel.test.ts`:
  ```ts
  it('reescreve todas as rotas para o index.html (SPA)', () => {
    const cfg = JSON.parse(readFileSync('vercel.json', 'utf8'))
    expect(cfg.rewrites).toContainEqual({ source: '/(.*)', destination: '/index.html' })
  })
  ```
  Rodar `pnpm test` → FAIL (arquivo não existe).
- [ ] **Passo 5:** criar `vercel.json` com esse rewrite → `pnpm test` PASS.
- [ ] **Passo 6: verificar** — `pnpm lint && pnpm typecheck && pnpm test && pnpm build` verdes; `pnpm dev` abre `/`, `/ranking/tdt`, `/apoiadores` com o `<h1>` provisório.
- [ ] **Passo 7: commit e PR** — `chore: cria scaffold com vite, react, shadcn e tanstack router`.

---

### Task 3: test — infraestrutura de testes

**Arquivos:** modificar `vite.config.ts`, `package.json`; criar `src/test/setup.ts`, `playwright.config.ts`, `src/routes/smoke.test.tsx`, `e2e/smoke.spec.ts`, `e2e/a11y.spec.ts`.

**Produz:** script `test:e2e` (`playwright test`); helper `renderWithRouter(ui, { initialPath })` em `src/test/render.tsx` (memory history + árvore de rotas real) para testes de componentes que usam `<Link>`; projetos Playwright `mobile` (`devices['Pixel 7']`) e `desktop` (`devices['Desktop Chrome']`), `webServer: pnpm build && pnpm preview` na porta 4173.

- [ ] **Passo 1:** Testing Library + `@testing-library/jest-dom` + `jsdom`; testes `*.test.tsx` rodam em jsdom (`environmentMatchGlobs` ou `// @vitest-environment jsdom`).
- [ ] **Passo 2: teste de fumaça (componente)** `smoke.test.tsx`: `renderWithRouter` em `/` → `getByRole('heading', { level: 1 })` existe. Rodar → PASS.
- [ ] **Passo 3: E2E de fumaça** `e2e/smoke.spec.ts`: para `/`, `/ranking/supremo`, `/apoiadores` → status 200 e `h1` visível. `pnpm test:e2e` → PASS nos dois projetos.
- [ ] **Passo 4: acessibilidade** `e2e/a11y.spec.ts`: `AxeBuilder` em `/`, `/ranking/supremo`, `/apoiadores` → `violations` igual a `[]`.
- [ ] **Passo 5: commit e PR** — `test: configura vitest, testing library e playwright`.

---

### Task 4: ci — pipeline e validação de commits

**Arquivos:** criar `.github/workflows/ci.yml`, `commitlint.config.js`, `.husky/commit-msg`; modificar `package.json` (`prepare: husky`).

- [ ] **Passo 1:** workflow em `pull_request` para `main` e `push` em `main`: checkout → `pnpm/action-setup` → `actions/setup-node` (`node-version-file: .nvmrc`, cache pnpm) → `pnpm install --frozen-lockfile` → `lint` → `typecheck` → `test` → `build` → `npx playwright install --with-deps chromium` → `test:e2e`; upload do `playwright-report` quando falhar.
- [ ] **Passo 2:** commitlint com `@commitlint/config-conventional` restringindo `type-enum` aos tipos das Restrições globais e `subject-case` desligado (mensagens em pt-BR).
- [ ] **Passo 3: verificar** — `echo "qualquer coisa" | pnpm commitlint` → erro; `echo "feat: ok" | pnpm commitlint` → ok; o próprio PR mostra o check verde.
- [ ] **Passo 4: commit e PR** — `ci: adiciona pipeline de verificação e commitlint`. Sugerir no PR ativar branch protection exigindo o check (ação do mantenedor).

---

### Task 5: feat — identidade visual e layout

**Arquivos:** modificar `src/styles/globals.css`, `src/routes/__root.tsx`; criar `src/components/brand/{BrushLabel,PageTitle,NeonCard}.tsx`, `src/components/layout/{SiteHeader,MobileNav,SiteFooter,NotFound}.tsx` + testes; `e2e/nav.spec.ts`.

**Consome:** `src/data/channel.ts` ainda não existe — o rodapé recebe os links por props; nesta task o `__root.tsx` passa `https://www.youtube.com/@gens98` e `https://www.instagram.com/gens98/` (`// TODO confirmar`), e a Task 8 troca pelo `channel`.

**Produz:**
- `BrushLabel({ children, as? }: { children: ReactNode; as?: 'span' | 'h2' })` — faixa pincelada.
- `PageTitle({ children, accent }: { children: ReactNode; accent: string })` — título caixa alta itálico; `accent` em vermelho (ex. `<PageTitle accent="Supremo">Ranking</PageTitle>`).
- `NeonCard({ className, children, ...props })` — `div` com borda/brilho neon; repassa props.
- `SiteHeader` — logo/nome à esquerda; links Início · Ranking · Apoiadores (≥ `md`); botão "Abrir menu" com `MobileNav` (shadcn `Sheet`) abaixo de `md`; link ativo com `aria-current="page"`.
- `SiteFooter({ youtubeUrl, instagramUrl }: { youtubeUrl: string; instagramUrl: string })` — "© Gens98 Ranking Dyno RS".
- `NotFound` — usado como `notFoundComponent` da raiz: texto "Página não encontrada" + link "Voltar ao início".
- Tokens Tailwind: `bg-background #0a0a0b`, `primary #e10600`, `glow #ff2a1f`, `card #141416`; `font-display` = Saira Condensed; fundo com brilho radial vermelho no topo.

- [ ] **Passo 1: testes que falham** — `SiteHeader.test.tsx`: em `/ranking/tdt`, link "Ranking" tem `aria-current="page"`; `NotFound.test.tsx`: rota `/nao-existe` mostra "Página não encontrada" e link para `/`; `PageTitle.test.tsx`: renderiza `h1` com o texto completo "Ranking Supremo".
- [ ] **Passo 2:** implementar tokens, fonte (`@fontsource/saira-condensed` pesos 500/700/800/900 + itálicos), componentes e layout raiz → testes PASS.
- [ ] **Passo 3: E2E teclado (Foco de revisão 5)** `e2e/nav.spec.ts` no projeto `mobile`: foco no botão "Abrir menu" → Enter abre o menu com os 3 links → Esc fecha e o foco volta ao botão; clicar "Apoiadores" navega para `/apoiadores` e fecha o menu.
- [ ] **Passo 4: verificar** — testes + E2E + a11y verdes; comparar visualmente com os mockups (cores, fonte, faixa).
- [ ] **Passo 5: commit e PR** — `feat: adiciona identidade visual e layout base`. Prints celular e desktop no PR.

---

### Task 6: feat — dados e regras do ranking

**Arquivos:** criar `src/data/{schema,categories,cars}.ts`, `src/features/ranking/{ranking,format}.ts`, `src/lib/links.ts` e testes `schema.test.ts`, `data.test.ts`, `ranking.test.ts`, `format.test.ts`, `links.test.ts`.

**Produz:**
```ts
// src/data/schema.ts
export const categoryIdSchema: z.ZodEnum<['TDA','TDT','TTA','TTT']>
export type CategoryId = z.infer<typeof categoryIdSchema>
export const carSchema   // { id, name, category, whp, instagram?, videoUrl? }
export const carsSchema  // array de carSchema com ids únicos
export type Car = z.infer<typeof carSchema>
export const sponsorSchema, sponsorsSchema; export type Sponsor  // { id, name, logo, url, handle? }

// src/data/categories.ts
export interface Category { id: CategoryId; slug: 'tda'|'tdt'|'tta'|'ttt'; name: string; shortName: string }
export const categories: readonly Category[]   // ordem: TDA, TDT, TTA, TTT
// name: 'Tração Dianteira Aspirado'; shortName: 'Dianteira Aspirado'
export type RankingSlug = 'supremo' | Category['slug']
export const rankingSlugs: readonly RankingSlug[]  // ['supremo','tda','tdt','tta','ttt']
export function isRankingSlug(value: string): value is RankingSlug

// src/features/ranking/ranking.ts
export interface RankedCar extends Car { position: number }
export function rankCars(cars: readonly Car[]): RankedCar[]
export function carsForRanking(cars: readonly Car[], slug: RankingSlug): RankedCar[]

// src/features/ranking/format.ts
export function formatWhp(whp: number): string

// src/lib/links.ts
export function instagramUrl(handle: string): string
```
`src/data/cars.ts` exporta `cars: Car[]` — **dados de exemplo** (comentário no topo: `// DADOS DE EXEMPLO — substituídos pelos reais na task "dados reais do ranking"`), 16 carros, 4 por categoria, incluindo: um empate de whp dentro da mesma categoria, um nome longo ("Chevrolet Opala Diplomata 4.1 Turbo"), carros sem `instagram` e sem `videoUrl`.

- [ ] **Passo 1: testes que falham `schema.test.ts`** — válido: `{ id:'gol-gti', name:'Gol GTI', category:'TDT', whp:412 }`; `whp: 132.5` ok; `videoUrl` `https://youtu.be/abc?t=95` e `https://www.youtube.com/watch?v=abc&t=1m35s` ok. Inválidos (`safeParse(...).success === false`): `whp: 0`, `whp: -5`, `whp: 132.45`, `category: 'AWD'`, `name: ''`, `instagram: '@golgti'`, `instagram: 'https://instagram.com/golgti'`, `videoUrl: 'https://vimeo.com/1'`; `carsSchema` com dois `id: 'gol-gti'` falha.
- [ ] **Passo 2:** implementar `schema.ts` → PASS.
- [ ] **Passo 3: testes que falham `ranking.test.ts`**
  - whp `[300, 412, 358]` → ordem `[412, 358, 300]`, posições `[1, 2, 3]`;
  - whp `[400, 350, 350, 300]` → posições `[1, 2, 2, 4]`;
  - empate 350 entre `'Opala'` e `'Ômega'` → ordem `['Ômega', 'Opala']` (pt-BR);
  - não muta o array de entrada; `rankCars([])` → `[]`;
  - `carsForRanking(cars, 'supremo')` tem todos; `carsForRanking(cars, 'tdt')` só `category === 'TDT'` e começa em `position: 1`.
- [ ] **Passo 4:** implementar `ranking.ts` (ranking de competição "1224": posição = 1 + quantidade de carros com whp maior; ordenar por whp desc, depois `name.localeCompare(other, 'pt-BR')`) → PASS.
- [ ] **Passo 5: testes `format.test.ts` e `links.test.ts`** — `formatWhp(132.5) === '132,5'`, `formatWhp(412) === '412'`, `formatWhp(1000) === '1.000'`; `instagramUrl('golgti_turbo') === 'https://www.instagram.com/golgti_turbo/'`. Implementar (`Intl.NumberFormat('pt-BR', { maximumFractionDigits: 1 })`) → PASS.
- [ ] **Passo 6: `categories.ts` + teste** — `isRankingSlug('tdt') === true`, `isRankingSlug('TDT') === false`, `isRankingSlug('xyz') === false`; `categories.map(c => c.id)` igual a `['TDA','TDT','TTA','TTT']`.
- [ ] **Passo 7: `cars.ts` + `data.test.ts`** — `carsSchema.parse(cars)` não lança; toda `category` dos carros existe em `categories`.
- [ ] **Passo 8: commit e PR** — `feat: adiciona modelo de dados e regras do ranking`.

---

### Task 7: feat — página de ranking

**Arquivos:** criar `src/features/ranking/{RankingRow,RankingList,CategoryTabs}.tsx` + testes; modificar `src/routes/ranking/index.tsx`, `src/routes/ranking/$slug.tsx`; criar `e2e/ranking.spec.ts`.

**Consome:** `carsForRanking`, `RankedCar`, `RankingSlug`, `isRankingSlug`, `categories`, `formatWhp`, `instagramUrl` (Task 6); `BrushLabel`, `PageTitle`, `NotFound` (Task 5).

**Produz:**
- `RankingRow({ car, showCategory }: { car: RankedCar; showCategory: boolean })` — `<li>`: posição · `BrushLabel` com nome · `@handle` (link) · whp `formatWhp` + "whp" · ícone YouTube (link, `aria-label="Ver passada do {name} no YouTube"`). 1º lugar com brilho. `showCategory` mostra etiqueta com a sigla.
- `RankingList({ cars, showCategory })` — `<ol>`; lista vazia → "Nenhum carro nesta categoria ainda".
- `CategoryTabs({ active }: { active: RankingSlug })` — `<nav aria-label="Categorias">` com 5 `<Link>`: "Supremo", "TDA · Dianteira Aspirado", "TDT · Dianteira Turbo", "TTA · Traseira Aspirado", "TTT · Traseira Turbo"; ativo com `aria-current="page"`; rolagem horizontal no celular.
- Rota `$slug`: `beforeLoad` — se `slug.toLowerCase()` for slug válido e diferente de `slug`, `redirect` para a versão minúscula; se inválido, `notFound()`. Título: Supremo → `<PageTitle accent="Supremo">Ranking</PageTitle>`; categoria → `<PageTitle accent="Turbo">Dianteira</PageTitle>` (derivado de `shortName`). Coluna central `max-w-[680px]`.
- Rota `ranking/index`: `redirect` para `/ranking/supremo`.

- [ ] **Passo 1: testes que falham `RankingRow.test.tsx`** — com carro completo (`name:'Gol GTI', whp:132.5, instagram:'golgti', videoUrl:'https://youtu.be/x'`, `position:1`): mostra "1", "Gol GTI", "132,5"; link "@golgti" com `href` `https://www.instagram.com/golgti/`, `target="_blank"`, `rel="noopener noreferrer"`; link com nome "Ver passada do Gol GTI no YouTube". Sem `instagram` e `videoUrl` → `queryAllByRole('link')` vazio. `showCategory: true` com `category:'TDT'` → mostra "TDT".
- [ ] **Passo 2:** implementar `RankingRow` → PASS.
- [ ] **Passo 3: testes `RankingList` e `CategoryTabs`** — lista vazia mostra a mensagem; 3 carros → 3 `listitem`; tabs em `/ranking/tdt` → link "TDT · Dianteira Turbo" com `aria-current="page"` e 5 links no total. Implementar → PASS.
- [ ] **Passo 4:** rotas `ranking/index` e `ranking/$slug` conforme acima.
- [ ] **Passo 5: E2E `e2e/ranking.spec.ts`** (nos dois projetos):
  - `/ranking` → URL final `/ranking/supremo`;
  - clicar "TDT · Dianteira Turbo" → URL `/ranking/tdt`, toda etiqueta/linha é de carro TDT, primeira posição "1";
  - `goto('/ranking/tta')` direto → título "Traseira Aspirado";
  - `/ranking/TDT` → URL `/ranking/tdt` (Foco de revisão 3);
  - `/ranking/xyz` → "Página não encontrada";
  - projeto `mobile` em `/ranking/supremo`: `document.documentElement.scrollWidth <= window.innerWidth` (Foco de revisão 1).
- [ ] **Passo 6: verificar** — todos os comandos verdes; a11y sem violações; comparar com `mockups/ranking-mobile.html` e `ranking-desktop.html`.
- [ ] **Passo 7: commit e PR** — `feat: adiciona página de ranking`. Prints celular e desktop.

---

### Task 8: feat — página inicial

**Arquivos:** criar `src/data/{prizes,channel}.ts`, `src/features/home/{Hero,PrizesSection,ChannelCard,SponsorsPreview}.tsx` + testes; modificar `src/routes/index.tsx`, `src/routes/__root.tsx` (rodapé usa `channel`); copiar `foto-canal.jpg` para `public/channel.jpg`; criar `e2e/home.spec.ts`.

**Consome:** `PageTitle`, `NeonCard` (Task 5); `categories` (Task 6); `sponsors` (Task 9 — se a Task 9 ainda não estiver em `main`, `SponsorsPreview` recebe `sponsors: Sponsor[]` por props e a home passa `[]` até lá; preferir executar a Task 9 antes).

**Produz:**
```ts
// src/data/prizes.ts
export interface Prize { place: 1 | 2 | 3; description: string }
export const supremoPrizes: readonly Prize[]   // textos exatos da spec §1
export const categoryPrizes: readonly Prize[]  // textos exatos da spec §1
// src/data/channel.ts
export const channel: { name: 'Gens98'; youtubeUrl: string; instagramUrl: string; photo: '/channel.jpg'; playlistId?: string }
```
Links do canal: usar os reais se já informados; senão `https://www.youtube.com/@gens98` e `https://www.instagram.com/gens98/` marcados `// TODO confirmar` e listados no PR.

- [ ] **Passo 1: testes que falham `PrizesSection.test.tsx`** — renderiza os 6 textos de prêmio exatos; os blocos "Ranking Supremo" e "Em cada categoria"; chips "TDA", "TDT", "TTA", "TTT"; nenhum "👑".
- [ ] **Passo 2:** implementar `prizes.ts` e `PrizesSection` (dois blocos com o mesmo estilo; medalhas ouro/prata/bronze; lado a lado no desktop) → PASS.
- [ ] **Passo 3: `Hero`, `ChannelCard`, `SponsorsPreview` + testes** — Hero tem link "Ver ranking" para `/ranking/supremo`; ChannelCard tem links "YouTube" e "Instagram" com as URLs de `channel` e a foto com `alt="Gens98"`; SponsorsPreview leva para `/apoiadores` com link "Conheça os apoiadores". Implementar → PASS.
- [ ] **Passo 4: textos** — rascunho curto do hero (o do mockup `home.html` serve de base); listar no PR para o mantenedor revisar. Se `channel.playlistId` existir, incorporar a playlist (iframe `youtube-nocookie.com/embed/videoseries?list=`) abaixo do card do canal; senão, omitir.
- [ ] **Passo 5: E2E `e2e/home.spec.ts`** — `/` mostra "Premiação"; clicar "Ver ranking" → `/ranking/supremo`.
- [ ] **Passo 6: commit e PR** — `feat: adiciona página inicial`. Prints celular e desktop.

---

### Task 9: feat — página de patrocinadores

**Arquivos:** criar `src/data/sponsors.ts`, `src/features/sponsors/{SponsorCard,SponsorGrid}.tsx` + testes; modificar `src/routes/apoiadores.tsx`; criar `e2e/apoiadores.spec.ts`; logos provisórios em `public/sponsors/`.

**Consome:** `Sponsor`, `sponsorsSchema` (Task 6); `NeonCard`, `PageTitle` (Task 5).

**Produz:** `sponsors: Sponsor[]` (8, ordem da arte: Innate, TorqX Performance, Postos PR, Top Street RS, Pilha's Customs, Veloce Pneus, Benditas Lasanhas, JF Car Studio); `SponsorCard({ sponsor }: { sponsor: Sponsor })` — **o card inteiro é um `<a>`** (`NeonCard` como conteúdo), `target="_blank"`, `rel="noopener noreferrer"`, nome acessível = nome do patrocinador; `<img alt="">` decorativo + nome + `handle`; `SponsorGrid({ sponsors })` — 2 colunas no celular, 4 a partir de `md`, `max-w-[760px]`.

Logos provisórios: recortes de `exemplo-ranking-dyno-patrocinadores.png` (pasta local do mantenedor) ou placeholder com o nome; URLs reais quando conhecidas, senão `#` com `// TODO` listado no PR. Rótulo "Patrocinadores" vs "Apoiadores": perguntar ao mantenedor no PR (rota continua `/apoiadores`).

- [ ] **Passo 1: testes que falham** — `SponsorCard`: `getByRole('link', { name: /Innate/ })` com `href` igual a `sponsor.url`, `target="_blank"`, `rel="noopener noreferrer"`; `SponsorGrid` com 8 → 8 links; `data.test.ts` ganha `sponsorsSchema.parse(sponsors)` sem lançar.
- [ ] **Passo 2:** implementar → PASS.
- [ ] **Passo 3: E2E `e2e/apoiadores.spec.ts`** — 8 cards; no projeto `desktop` os 4 primeiros cards têm o mesmo `boundingBox().y`.
- [ ] **Passo 4: commit e PR** — `feat: adiciona página de patrocinadores`. Prints.

---

### Task 10: feat — skill `adicionar-carros`

**Arquivos:** criar `.claude/skills/adicionar-carros/SKILL.md` (e, se ajudar, `.claude/skills/adicionar-carros/exemplo-entrada.txt`).

**Consome:** `carSchema`, `categories` (Task 6); convenções da Task 1.

- [ ] **Passo 1: escrever a skill** (usar a skill `writing-skills` para revisar). `description` dispara em "adicionar carros", "novos carros no ranking", planilha/lista colada. Fluxo:
  1. receber dados em qualquer formato (texto com `;`, CSV, tabela colada, print);
  2. normalizar: whp `"132,5"` → `132.5`; categoria por sigla ou nome ("dianteira turbo", "TDT", "tração dianteira turbo") → `CategoryId`; Instagram sem `@`/URL; `id` = slug do nome (sufixo `-2` se colidir); só YouTube em `videoUrl`;
  3. mostrar tabela de conferência (nome · categoria · whp · instagram · vídeo) + avisos (linha ambígua, carro que parece repetido, whp com 2 casas) e **esperar confirmação**;
  4. na primeira carga real, substituir os dados de exemplo e remover o comentário de exemplo; depois, só acrescentar ao fim de `cars.ts`;
  5. `pnpm test` (o schema barra erros); branch `feat/<N>-dados-<aaaa-mm-dd>` (ou sem número se não houver issue), commit `feat: adiciona N carros ao ranking`, PR com a tabela no corpo; nunca merge, nunca atribuição de IA.
- [ ] **Passo 2: verificar** — ensaio a seco com 3 linhas de exemplo (uma com categoria por extenso, uma com `@`, uma com vírgula decimal): a tabela de conferência sai correta e `pnpm test` passa. Descartar o ensaio.
- [ ] **Passo 3: commit e PR** — `feat: adiciona skill para cadastrar carros`.

---

### Task 11: feat — SEO e compartilhamento

**Arquivos:** modificar `index.html`, rotas (títulos via `head` do TanStack Router + `<HeadContent />` no root); criar `public/favicon.png` (a partir da foto do canal), `public/og-image.png` (1200×630, logo sobre fundo do tema); `e2e/seo.spec.ts`.

- [ ] **Passo 1: E2E que falha** — títulos: `/` → `Gens98 Ranking Dyno RS`; `/ranking/supremo` → `Ranking Supremo | Gens98 Ranking Dyno RS`; `/ranking/tdt` → `TDT · Dianteira Turbo | Gens98 Ranking Dyno RS`; `/apoiadores` → `Patrocinadores | Gens98 Ranking Dyno RS`. `index.html` tem `meta[property="og:image"]`, `og:title`, `og:description`, `meta[name="description"]`, `lang="pt-BR"`.
- [ ] **Passo 2:** implementar → PASS.
- [ ] **Passo 3: commit e PR** — `feat: adiciona títulos, meta tags e prévia de compartilhamento`.

---

### Task 12: feat — dados reais do ranking · `bloqueada` (aguarda planilha)

- [ ] **Passo 1:** com a planilha do mantenedor, executar a skill `adicionar-carros` (substitui os dados de exemplo).
- [ ] **Passo 2:** conferir no preview da Vercel as 5 abas; prints no PR.
- [ ] **Passo 3: commit e PR** — `feat: carrega carros reais do ranking`.

---

### Task 13: feat — assets reais · `bloqueada` (aguarda arquivos)

- [ ] **Passo 1:** substituir logo do evento, logos dos patrocinadores (`public/sponsors/`, PNG transparente/SVG, nomes `<sponsor.id>.<ext>`), URLs reais dos patrocinadores e do canal; remover `TODO`s.
- [ ] **Passo 2:** gerar novamente `og-image.png`/favicon se a logo nova mudar.
- [ ] **Passo 3: verificar** — `grep -r "TODO" src/` vazio; a11y e E2E verdes.
- [ ] **Passo 4: commit e PR** — `feat: adiciona logos e links oficiais`.

---

## Ordem e dependências

`1 → 2 → 3 → 4 → 5 → 6 → 7 → 9 → 8 → 10 → 11`; `12` depende de 6, 7, 10 + planilha; `13` depende de 8, 9, 11 + arquivos. A partir da Task 6, 7/9/10/11 podem andar em paralelo se necessário.
