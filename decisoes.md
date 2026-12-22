# Decisões e dúvidas

Decisões tomadas sem consulta durante as Tasks 8 a 11, para o mantenedor revisar. O que falta de
conteúdo (links, arquivos, textos) fica em `pendencias.md`.

## Combinado antes de começar

- PRs encadeados, sem merge: cada branch parte da anterior. Ordem de merge: #9 → #8 → #10 → #11.
- Rótulo "Apoiadores" em tudo (menu, home, página e título da aba).
- As logos são recortes das artes do evento, até chegarem os arquivos oficiais.

## Task 9: página de patrocinadores

- **Cards mostram o @ do Instagram**, tirado dos links informados.
- **Logos de 181×181.** São recortes da arte, com o fundo preto dela; em telas de alta densidade ficam
  um pouco suaves.
- **Frase da página:** "Quem tornou o Ranking Dyno RS possível. Toque em um card para conhecer."

## Task 8: página inicial

- **Textos (rascunho para revisar):**
  - Título: "Quem tem mais cavalo na roda?"
  - Apresentação: "O Ranking Dyno RS é o evento gratuito do canal Gens98: os carros da galera sobem no
    dinamômetro, uma passada cada, e a potência nas rodas (whp) define o ranking de cada categoria e
    o Ranking Supremo."
  - Canal: "Carros, projetos e o Ranking Dyno RS."
- **Título também no celular.** No mockup ele só aparece no desktop; mantive nos dois porque a página
  precisa de um título principal (acessibilidade e busca).
- **Logo do evento.** Usei a arte de 411×276 com as bordas esmaecidas, porque ela tem fundo e um texto
  cortado embaixo. Uma versão em PNG transparente dispensa esse efeito.
- **Cores dos botões YouTube e Instagram** um pouco mais escuras que no mockup, para o texto branco ter
  contraste suficiente.
- **Playlist:** a incorporação está pronta e aparece quando `playlistId` for preenchido em
  `src/data/channel.ts`.
- **`foto-canal.jpg` virou `channel.jpg`** em `public/` (o plano pedia uma cópia; renomeei para não ter
  dois arquivos iguais).
- **Prêmios alinhados no desktop**, como você pediu. No lugar das siglas, o bloco do Supremo mostra a
  frase "Todas as categorias juntas", para não sobrar um vão entre o título e os prêmios.

## Task 10: skill `adicionar-carros`

- **Testes E2E do ranking leem de `cars.ts`.** Eles fixavam os 16 carros de exemplo, então o primeiro PR
  de dados reais já quebraria o CI.
- **Avisos além dos pedidos na issue:** whp abaixo de 40 ou acima de 1500, unidade diferente de whp e
  número que pode ser lido de duas formas (`1.012`). Os limites são estimativas; ajuste se fizer sentido.
- **Nome todo em maiúsculas** é ajustado (`GOL GTI` → `Gol GTI`) com aviso na conferência. O site mostra
  em maiúsculas de qualquer jeito.
- **Correção de um carro já cadastrado** também passa pela skill, sempre com confirmação.
- **Ensaio a seco feito por mim, sem um agente separado:** 3 carros, nos modos "acrescentar" e "primeira
  carga". Vale acompanhar de perto o primeiro uso com a planilha real.

## Task 11: SEO e compartilhamento

- **Prévia igual para todas as páginas.** WhatsApp e Instagram leem só o HTML estático, então um link de
  `/ranking/tdt` mostra o mesmo título, texto e imagem da home. O título da aba do navegador muda por
  página. Prévia por página exigiria gerar um HTML para cada rota.
- **Descrição (rascunho):** "O evento gratuito do canal Gens98: carros no dinamômetro, potência nas rodas
  e o ranking de cada categoria. Veja quem lidera."
- **Imagem da prévia:** logo do evento e "Quem tem mais cavalo na roda?". É gerada por
  `node scripts/og-image.mjs`; rode de novo quando a logo oficial chegar.
- **Endereço da imagem:** vem das variáveis da Vercel no build, então um domínio próprio configurado lá
  funciona sem mudar o código.
- **Falta testar no WhatsApp.** Precisa ser feito por você. Se o preview da Vercel pedir login, a prévia
  não carrega nele; nesse caso, teste em produção depois do merge.
- **Favicon** continua o da Task 5, já feito a partir da foto do canal.

## Tasks 12 e 13

Não iniciadas: a #12 depende da planilha dos carros e a #13 dos arquivos e links oficiais.
