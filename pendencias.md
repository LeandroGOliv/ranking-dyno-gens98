# Pendências

Coisas provisórias ou que dependem de conteúdo externo. Ao deixar um `// TODO` no código ou um
valor provisório, registre aqui; ao resolver, apague o item. No fim do projeto esta lista e
`grep -r "TODO" src/` devem estar vazios (Task 13).

## Links e textos provisórios no código

- [ ] **Links do canal no rodapé** — `src/routes/__root.tsx` usa `https://www.youtube.com/@gens98` e
      `https://www.instagram.com/gens98/` (`// TODO confirmar`). Confirmar os endereços reais; a Task 8
      passa a ler de `src/data/channel.ts`.

- [ ] **Carros de exemplo** — `src/data/cars.ts` tem 16 carros fictícios (Instagram `exemplo_*` e vídeos
      `exemplo` não existem). Substituir pelos reais na Task 12.

- [ ] **Logos dos patrocinadores** — `public/sponsors/*.png` são recortes de 181×181 da arte dos vídeos.

## Arquivos que faltam

- [ ] **Foto/logo do canal em resolução maior** — a atual (`public/foto-canal.jpg`) tem 160×160, o
      que basta para o favicon (`public/favicon.png`, 64×64) mas fica pequeno para o card da home
      (Task 8) e para a `og-image` (Task 11).
- [ ] **Logo do evento** em boa resolução (Task 13).
- [ ] **Logos dos patrocinadores** em arquivos separados, PNG transparente ou SVG, com nome
      `<sponsor.id>.<ext>` em `public/sponsors/` (Task 13).

## Conteúdo

- [ ] **Planilha dos carros** (os 46 que já passaram e os próximos) — Task 12.
- [ ] **Playlist do evento** no YouTube, se existir — Task 8.
- [ ] **Textos** da home e da página de patrocinadores — Tasks 8 e 9.
