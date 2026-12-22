# Pendências

Coisas provisórias ou que dependem de conteúdo externo. Ao deixar um `// TODO` no código ou um
valor provisório, registre aqui; ao resolver, apague o item. No fim do projeto esta lista e
`grep -r "TODO" src/` devem estar vazios (Task 13).

## Links e textos provisórios no código

- [ ] **Links do canal no rodapé** — `src/routes/__root.tsx` usa `https://www.youtube.com/@gens98` e
      `https://www.instagram.com/gens98/` (`// TODO confirmar`). Confirmar os endereços reais; a Task 8
      passa a ler de `src/data/channel.ts`.

## Arquivos que faltam

- [ ] **Foto/logo do canal** (`public/foto-canal.jpg`) — usada no card do canal da home (Task 8) e
      como favicon (Task 11). Hoje o site está sem favicon.
- [ ] **Logo do evento** em boa resolução (Task 13).
- [ ] **Logos dos patrocinadores** em arquivos separados, PNG transparente ou SVG, com nome
      `<sponsor.id>.<ext>` em `public/sponsors/` (Task 13).

## Conteúdo

- [ ] **Planilha dos carros** (os 46 que já passaram e os próximos) — Task 12.
- [ ] **Links de cada patrocinador** (Instagram ou site) — Task 13.
- [ ] **Playlist do evento** no YouTube, se existir — Task 8.
- [ ] **Textos** da home e da página de patrocinadores — Tasks 8 e 9.
