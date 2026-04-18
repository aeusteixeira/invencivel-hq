# Invencível — Biblioteca de HQs

Leitor pessoal das HQs do Invencível, pensado para uso no tablet. Organiza as 141 edições em uma biblioteca visual com capas, rastreia o progresso de leitura e oferece um leitor integrado com navegação por gesto.

## Funcionalidades

**Biblioteca (`index.html`)**
- Grade de edições com capa gerada do PDF
- Barra de progresso mostrando % da coleção lida
- Seção "Continuar lendo" com a próxima edição automaticamente
- Filtro entre Todas / Não lidas / Lidas com pill animado
- Toque no card → abre no leitor integrado e marca como lida
- Botão ✓ no card → marcar/desmarcar sem recarregar a página
- Progresso salvo no `localStorage` do navegador

**Leitor (`reader.html`)**
- 3 canvases em strip com pré-renderização das páginas vizinhas
- Arrastar a página com o dedo em tempo real (segue o toque)
- Snap por velocidade — flick rápido vira a página mesmo com pouco deslocamento
- Rubber band nas bordas (primeira/última página)
- Slider de página e navegação entre edições
- Posição de leitura salva por edição — reabre onde parou
- Marca automaticamente como lida ao chegar na última página
- Overlay de fim de edição com botão "Próxima edição →"
- Auto-hide dos controles após 3.5s; toque no centro mostra novamente

## Tecnologias

- HTML/CSS/JS puro — sem framework
- [PDF.js 3.11](https://mozilla.github.io/pdf.js/) via CDN para renderizar os PDFs
- `localStorage` para persistência do progresso
- [Bangers](https://fonts.google.com/specimen/Bangers) + [DM Sans](https://fonts.google.com/specimen/DM+Sans) via Google Fonts

## Configuração

### 1. Gerar as capas

As capas são geradas a partir da primeira página de cada PDF:

```bash
pip install pymupdf
python generate_covers.py
```

Isso cria a pasta `covers/` com os arquivos `Invincible_000.jpg` … `Invincible_144.jpg`.

### 2. Rodar localmente

```bash
python -m http.server 8080
# Acesse: http://localhost:8080
```

> PDF.js não funciona com `file://` por restrições de CORS. É necessário um servidor HTTP.

Para acessar do tablet na mesma rede:

```bash
# Descubra o IP da máquina
ipconfig   # Windows
# Acesse no tablet: http://192.168.x.x:8080
```

### 3. GitHub Pages

Suba o repositório no GitHub e ative o GitHub Pages em **Settings → Pages → Branch: main**. Os PDFs **não são versionados** (pasta `files/` está no `.gitignore`) — apenas as capas e o código são publicados.

Para disponibilizar os PDFs no GitHub Pages, coloque-os na pasta `files/` após clonar o repositório (ou use Git LFS para arquivos grandes).

## Estrutura

```
├── index.html          # Biblioteca
├── reader.html         # Leitor de HQs
├── generate_covers.py  # Script para gerar thumbnails das capas
├── covers/             # Imagens geradas (primeira página de cada PDF)
└── files/              # PDFs das edições (não versionado)
```

## Acessibilidade

O projeto segue as diretrizes WCAG 2.2:
- Navegação completa por teclado
- `aria-live`, `aria-pressed`, `aria-label` em todos os controles interativos
- Touch targets mínimos de 44×44px
- `prefers-reduced-motion` desativa animações
- Hierarquia de headings semântica (`h1` no logo)
- Skip link para leitores de tela
