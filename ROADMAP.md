# Roadmap - Ultimate Sticker Arena

Status:
- `[ ]` Nao iniciado
- `[~]` Em andamento
- `[x]` Implementado
- `[v]` Validado no celular
- `[!]` Precisa revisao

## 1. Album Aberto

Status: `[x]` Implementado, pendente validacao no celular.

Objetivo: criar a primeira tela real do produto, com visual premium inspirado em album de figurinhas, sem marcas reais ou jogadores reais.

Entregue:
- Header com voltar, titulo, subtitulo, moedas e acao de adicionar.
- Painel hero com capa placeholder, progresso geral, barra animada e recompensa placeholder.
- Tabs de Album, Minhas Figurinhas e Lista de Trocas.
- Sidebar de colecoes com destaque ativo e colecao bloqueada.
- Grid de slots preenchidos e vazios com cards full-art e placeholders.
- Preview fullscreen ao tocar em figurinha preenchida.
- Destaque ao tocar em slot vazio.
- Rodape com pacote ouro, CTA de abrir pacotes e repetidas.
- Bottom nav com Album, Pacotes, Trocas, Desafios e Perfil.

Validacao:
- `[x]` TypeScript: `npm run typecheck`
- `[x]` Bundle Android: `npx expo export --platform android --output-dir dist`
- `[ ]` Expo Go no celular: `npm run start:clear`
- `[ ]` Ajustes visuais apos teste em dispositivo real

## 2. Road to 100%

Status: `[x]` Implementado, pendente validacao no celular.

Objetivo: criar uma dashboard geral da jornada para completar 100% do album.

Entregue:
- Tela propria com header, voltar, nivel do colecionador e bottom nav.
- Hero de progresso total com percentual, figurinhas coletadas e proxima recompensa.
- Cards de categorias: selecoes, estadios, mascotes, lendas e cartas especiais.
- Progresso por continente.
- Marcos e recompensas de 25%, 50%, 75% e 100%.
- CTA para voltar ao album e abrir pacotes.
- Acesso pelo card "ROAD TO 100%" no Album Aberto e pelo item Desafios da bottom nav.

Validacao:
- `[x]` TypeScript: `npm run typecheck`
- `[x]` Bundle Android: `npx expo export --platform android --output-dir dist`
- `[ ]` Expo Go no celular: `npm run start:clear`
- `[ ]` Ajustes visuais apos teste em dispositivo real

## 3. Inventario / Cofre

Status: `[x]` Implementado, pendente validacao no celular.

Objetivo: organizar figurinhas por status, raridade e repetidas, preparando o app para trocas e protecao de cards.

Entregue:
- Tela propria com header, moedas, resumo de categorias e bottom nav.
- Cards de resumo: repetidas, raras, lendarias, especiais e nao negociaveis.
- Barra de filtros, busca visual, ordenacao e alternancia de modo de grid.
- Secoes horizontais de Raras, Lendarias e Repetidas.
- Cards com arte full-art, rating, posicao, quantidade e estado protegido.
- Preview fullscreen ao tocar em uma figurinha.
- Painel do Cofre com espacos utilizados e barra de progresso.
- Acoes rapidas: venda rapida, proteger e enviar ao cofre.
- Acesso pelo bloco "Figurinhas Repetidas" do Album Aberto e pela bottom nav.

Validacao:
- `[x]` TypeScript: `npm run typecheck`
- `[x]` Bundle Android: `npx expo export --platform android --output-dir dist`
- `[ ]` Expo Go no celular: `npm run start:clear`
- `[ ]` Ajustes visuais apos teste em dispositivo real

## Proximas Telas

- `[ ]` Figurinha Rara Encontrada
- `[ ]` Desafio Diario
- `[ ]` Perfil do Colecionador
- `[ ]` Ranking Global / Amigos
- `[ ]` Evento Limitado
- `[ ]` Chat de Troca
- `[ ]` Jogo Ao Vivo
