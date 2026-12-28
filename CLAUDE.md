# Gens98 Ranking Dyno RS

Site só-frontend do evento **Gens98 Ranking Dyno RS**, do canal de carros Gens98: home com o evento,
prêmios e canal; rankings de potência nas rodas (whp) — Supremo + 4 categorias (TDA, TDT, TTA, TTT);
e página de patrocinadores. Os dados são módulos TypeScript em `src/data/`, validados por Zod e por
testes; deploy estático na Vercel, em migração para uma VPS com Coolify (imagem Docker com Nginx).

- Spec (ler antes de qualquer task): `docs/superpowers/specs/2026-12-22-ranking-dyno-design.md`
- Mockups: `docs/superpowers/specs/mockups/`
- Plano (uma seção por task): `docs/superpowers/plans/2026-12-22-ranking-dyno.md`
- Pendências (TODOs, links provisórios, arquivos que faltam): `pendencias.md`. Todo `// TODO` ou valor
  provisório deixado no código entra lá; ao resolver, o item sai.

Para executar uma task, use a skill `iniciar-task`.

## Comandos

Node 22 LTS + pnpm. Cada comando passa a existir na task que o cria (scaffold na Task 2, testes na
Task 3).

| Comando          | O que faz                      |
| ---------------- | ------------------------------ |
| `pnpm dev`       | servidor de desenvolvimento    |
| `pnpm lint`      | ESLint + Prettier              |
| `pnpm typecheck` | TypeScript estrito             |
| `pnpm test`      | Vitest (unitários/componentes) |
| `pnpm build`     | build de produção              |
| `pnpm test:e2e`  | Playwright + axe               |

Verificação antes de abrir PR (os que já existirem):
`pnpm lint && pnpm typecheck && pnpm test && pnpm build && pnpm test:e2e`

### Docker

O Coolify publica a partir do `Dockerfile`: um estágio gera a `dist/` e o outro a serve com Nginx
(`nginx.conf`).

```sh
docker build --build-arg SITE_URL=https://exemplo.com -t ranking-dyno .
docker run --rm -p 8080:80 ranking-dyno   # http://localhost:8080
```

`SITE_URL` é o endereço público do site, usado na `og:image`. É lida no build: ao trocar o domínio,
gere a imagem de novo. Sem ela, valem as variáveis da Vercel; fora da Vercel, a prévia de
compartilhamento fica sem imagem.

## Git e GitHub

- **Issue = task.** A issue #N corresponde à "Task N" do plano.
- **Branch:** `tipo/<numero-da-issue>-<slug>`, a partir de `main` atualizada (ex. `feat/7-pagina-ranking`).
- **Commits:** `tipo: mensagem curta` em pt-BR, pequenos e frequentes.
  `tipo` ∈ `feat | fix | refactor | test | docs | chore | ci | style | perf`.
- **PR:** um por task, base `main`, preenchendo `.github/pull_request_template.md`, com
  `Closes #<N>` e prints (celular e desktop) quando houver UI.
- **Merge é do mantenedor.** O agente abre o PR, reporta o link e para; quem aprova e faz o merge é
  o mantenedor.
- **Autoria só humana.** Commits, PRs, issues, docs, templates e skills levam apenas o texto do
  projeto: sem `Co-Authored-By`, sem "Generated with ..." nem qualquer outra atribuição de IA.

### Labels

| Label                                 | Quando usar                                            |
| ------------------------------------- | ------------------------------------------------------ |
| `feat`, `chore`, `test`, `ci`, `docs` | tipo da task (igual ao prefixo da branch/commit)       |
| `infra`                               | área: configuração, tooling, CI, deploy                |
| `design`                              | área: identidade visual e layout                       |
| `dados`                               | área: dados e regras do ranking (`src/data/`, schemas) |
| `ranking`                             | área: página de ranking                                |
| `home`                                | área: página inicial                                   |
| `apoiadores`                          | área: página de patrocinadores                         |
| `skills`                              | área: skills do projeto (`.claude/skills/`)            |
| `bloqueada`                           | aguardando conteúdo externo (planilha, logos, links)   |

Toda issue leva uma label de tipo e uma de área; `bloqueada` sai quando o conteúdo chega.

## Idioma

Textos do site, docs, commits, PRs e issues em pt-BR; código (nomes, identificadores, comentários)
em inglês.

## Estrutura

```
src/main.tsx                 # monta o RouterProvider
src/routeTree.gen.ts         # gerado pelo plugin do router (versionado)
src/styles/globals.css       # Tailwind + tokens de tema + fonte
src/routes/                  # rotas por arquivo (TanStack Router): __root, index, ranking/, apoiadores
src/components/ui/           # shadcn
src/components/layout/       # SiteHeader, MobileNav, SiteFooter, NotFound
src/components/brand/        # BrushLabel, PageTitle, NeonCard
src/features/ranking/        # regras puras (ranking.ts, format.ts) + componentes do ranking
src/features/home/           # seções da home
src/features/sponsors/       # cards e grade de patrocinadores
src/data/                    # schema.ts + dados (categories, cars, sponsors, prizes, channel)
src/lib/                     # utilitários (links.ts)
src/test/setup.ts            # jest-dom
e2e/                         # testes Playwright
public/                      # favicon, og-image, logo do evento, logos (sponsors/), foto do canal
scripts/                     # og-image.mjs (gera public/og-image.png)
.claude/skills/              # iniciar-task, adicionar-carros
```

Testes unitários e de componente ficam ao lado do arquivo (`*.test.ts(x)`); E2E em `e2e/`.
