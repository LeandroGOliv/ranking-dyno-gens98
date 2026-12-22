---
name: iniciar-task
description: 'Executa uma task do plano (issue #N do GitHub) de ponta a ponta até abrir o PR. Use quando pedirem "iniciar task #N", "começar issue N" ou "fazer a task N".'
---

# Iniciar task

Leva a issue `#N` de "aberta" a "PR aberto aguardando o mantenedor". As regras de commit, branch,
PR e idioma estão no `CLAUDE.md`; esta skill é o roteiro.

## 1. Entender a task

1. `gh issue view <N>` — leia contexto, critérios de aceite, testes esperados e dependências.
2. Leia a seção `### Task <N>` do plano (`docs/superpowers/plans/2026-12-22-ranking-dyno.md`),
   as "Restrições globais" e o "Foco de revisão" que citam a task.
3. Leia as seções da spec e os mockups que a issue ou o plano citam.
4. Confira as dependências: issues anteriores fechadas e PRs em `main`. Se a issue tem a label
   `bloqueada` ou uma dependência não entrou, pare e avise o usuário.

Pronto quando você consegue listar cada arquivo a criar/modificar e cada critério de aceite.

## 2. Preparar a branch

```sh
git fetch origin
git switch -c <tipo>/<N>-<slug> origin/main
git branch --unset-upstream
```

- `tipo` = prefixo do título da issue (`feat`, `chore`, `test`, `ci`, `docs`).
- `slug` = título da issue em minúsculas, sem acentos, palavras separadas por `-`
  (ex. `feat/7-pagina-de-ranking`).
- Partir de `origin/main` funciona mesmo quando `main` está em uso em outro worktree.

Pronto quando `git status -sb` mostra a branch nova, limpa, no mesmo commit de `origin/main`.

## 3. Implementar em TDD

Siga os passos da task no plano, na ordem. Para cada comportamento: teste que falha → código mínimo
que passa → refatorar. Commit pequeno a cada passo verde, no formato `tipo: mensagem curta` em pt-BR.

Pronto quando todos os passos da task estão feitos e cada critério de aceite da issue tem um teste
ou uma verificação que o comprova.

## 4. Verificar

Rode a verificação do `CLAUDE.md` (os comandos que já existem nesta altura do plano):

```sh
pnpm lint && pnpm typecheck && pnpm test && pnpm build && pnpm test:e2e
```

Corrija e rode de novo até tudo passar. Se a task mexe em UI, tire prints em 360px (celular) e
1280px (desktop).

Pronto quando a última execução completa saiu verde.

## 5. Abrir o PR

```sh
git push -u origin <branch>
gh pr create --base main --title "<título da issue>" --body-file <arquivo>
```

O corpo segue `.github/pull_request_template.md`: `O que muda`, `Issue` com `Closes #<N>`,
`Como testar`, `Prints` (quando houver UI) e `Checklist` marcado conforme o que rodou.
Aplique ao PR as mesmas labels da issue.

Pronto quando o PR existe: reporte o link ao usuário e encerre. A partir daqui o mantenedor revisa
e faz o merge.

## Autoria

Commits, corpo do PR e comentários levam só o conteúdo do projeto, assinados pelo usuário do git:
sem `Co-Authored-By`, sem "Generated with ..." nem outra atribuição de IA.
