---
name: adicionar-carros
description: 'Use quando pedirem para adicionar carros ao ranking, cadastrar novos resultados do dinamômetro ou carregar a planilha do evento, ou quando colarem uma lista, tabela, CSV ou print com carros e whp.'
---

# Adicionar carros

Transforma dados colados em qualquer formato em um PR que atualiza `src/data/cars.ts`. Um dado errado
no ar é o pior resultado possível: na dúvida, o valor vira aviso e quem decide é o mantenedor.

As regras de branch, commit, PR e autoria estão no `CLAUDE.md`. O formato de um carro é o `carSchema`
em `src/data/schema.ts`; as categorias estão em `src/data/categories.ts`.

## 1. Ler e normalizar

Leia todas as linhas recebidas (texto com `;`, CSV, tabela, print) e os carros que já estão em
`src/data/cars.ts`. Conte as linhas de entrada: todas precisam aparecer na conferência.

| Campo       | Regra                                                                                       | Exemplo                                    |
| ----------- | ------------------------------------------------------------------------------------------- | ------------------------------------------ |
| `name`      | como veio, sem espaços sobrando; se vier todo em maiúsculas ou minúsculas, ajuste e avise   | `GOL GTI` → `Gol GTI`                      |
| `category`  | sigla ou nome, sem diferenciar maiúsculas e acentos                                         | `dianteira turbo` → `TDT`                  |
| `whp`       | vírgula é decimal; ponto seguido de 3 dígitos é milhar                                      | `132,5` → `132.5`; `1.012,5` → `1012.5`    |
| `torque`    | em kgf.m, com a mesma leitura de números do whp; omita se não houver                        | `18,05kgf.m` → `18.05`                     |
| `instagram` | só o usuário, sem `@`, URL ou parâmetros; omita se não houver                               | `instagram.com/golgti/?hl=pt` → `golgti`   |
| `videoUrl`  | só `https` do YouTube, mantendo o minuto (`t=`); omita se não houver                        | `youtu.be/abc?t=95` → `https://youtu.be/…` |
| `id`        | nome em minúsculas, sem acentos, pontos e apóstrofos; o resto vira `-`; se já existir, `-2` | `Gol GTI 2.0T` → `gol-gti-20t`             |

## 2. Mostrar a conferência e esperar

Mostre a tabela com todos os carros, na ordem recebida, usando os valores já normalizados:

| #   | Nome | Categoria | whp | Torque | Instagram | Vídeo | Aviso |
| --- | ---- | --------- | --- | ------ | --------- | ----- | ----- |

Logo abaixo, escreva "N linhas recebidas, N na tabela" e uma pergunta para cada aviso. Gera aviso:

- campo obrigatório ausente ou ilegível (nome, categoria ou whp);
- categoria incompleta ou ambígua (ex.: só "turbo");
- whp ou torque com 3 ou mais casas decimais: mostre o valor original, sem arredondar;
- whp que pode ser lido de duas formas (ex.: `1.012`) ou fora do comum (abaixo de 40 ou acima de 1500);
- unidade diferente de whp (cv, hp no motor) ou, no torque, de kgf.m (Nm);
- vídeo que não é do YouTube;
- possível repetido, na lista ou em `cars.ts`: mesmo Instagram, ou mesmo nome na mesma categoria.
  Cada carro passa uma única vez, então pergunte se é outro carro, uma correção ou para ignorar.

**Pare aqui.** Só edite arquivos depois que o usuário confirmar a tabela e responder aos avisos. Se
algo mudar, mostre a tabela corrigida.

## 3. Atualizar os dados

A partir de `main` atualizada, crie a branch `feat/<N>-dados-<aaaa-mm-dd>` (sem `<N>-` se não houver
issue). Depois edite `src/data/cars.ts`:

- **O arquivo começa com `// DADOS DE EXEMPLO`:** é a primeira carga real (issue #12). Substitua todos
  os carros e remova esse comentário e os demais comentários de exemplo. Remova também o item "Carros
  de exemplo" de `pendencias.md`.
- **Caso contrário:** acrescente os carros ao fim da lista, sem mexer nos que já estão lá. Em uma
  correção confirmada, altere só o campo corrigido.

A ordem no arquivo não importa: o site ordena por whp.

## 4. Verificar

Rode `pnpm format` e depois a verificação completa do `CLAUDE.md`. O schema barra whp, Instagram, vídeo
e `id` inválidos; ao falhar, corrija o dado, nunca o schema. Confira com `git diff` se cada carro do
arquivo bate com a tabela confirmada.

## 5. Abrir o PR

Commit e título: `feat: adiciona N carros ao ranking`. No corpo, use o template do projeto e inclua em
"O que muda" a tabela confirmada, sem a coluna de avisos; use `Closes #<N>` só se houver issue. Prints:
as abas que mudaram.

Reporte o link e pare: o merge é do mantenedor.
