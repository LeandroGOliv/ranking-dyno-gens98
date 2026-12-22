# Pendências

Coisas provisórias ou que dependem de conteúdo externo. Ao deixar um `// TODO` no código ou um
valor provisório, registre aqui; ao resolver, apague o item. No fim do projeto esta lista e
`grep -r "TODO" src/` devem estar vazios (Task 13).

## Links e textos provisórios no código

- [ ] **Logo do evento** — `public/event-logo.png` é a arte provisória, de 411×276 e com fundo.

- [ ] **Carros de exemplo** — `src/data/cars.ts` tem 16 carros fictícios (Instagram `exemplo_*` e vídeos
      `exemplo` não existem). Substituir pelos reais na Task 12.

- [ ] **Logos dos patrocinadores** — `public/sponsors/*.png` são recortes de 181×181 da arte dos vídeos.

## Arquivos que faltam

- [ ] **Foto/logo do canal em resolução maior** — a atual (`public/channel.jpg`) tem 160×160: basta para o
      favicon e o card da home, mas perde nitidez se for exibida maior.
- [ ] **Logo do evento** em boa resolução (Task 13). Depois de trocar `public/event-logo.png`, gerar a
      `og-image` de novo com `node scripts/og-image.mjs`.
- [ ] **Logos dos patrocinadores** em arquivos separados, PNG transparente ou SVG, com nome
      `<sponsor.id>.<ext>` em `public/sponsors/` (Task 13).

## Conteúdo

- [ ] **Planilha dos carros** (os 46 que já passaram e os próximos) — Task 12.
- [ ] **Playlist do evento** no YouTube, se existir — preencher `playlistId` em `src/data/channel.ts`.
- [ ] **Textos** da home e da página de apoiadores — são rascunhos, listados em `decisoes.md`.

## Vercel

- [ ] **Prévia no WhatsApp** — os previews da Vercel pedem login, então testar em produção:
      `https://ranking-dyno-gens98.leandrogoliv.dev.br/`.
