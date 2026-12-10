<div align="center">
  <h1>B.MOV</h1>
  <p><strong>FOTOGRAFIA · CAPTAÇÃO · EDIÇÃO</strong></p>
  <p>Portfólio audiovisual de Gabriel Azevedo</p>
  <p><code>#0A0A0A Obsidian</code> · <code>#141414 Graphite</code> · <code>#D4A017 Mustard</code> · <code>#F5F5F5 Off-white</code></p>
</div>

---

## Sobre

Site responsivo para apresentar os trabalhos da B.MOV, com identidade visual inspirada em uma estética cinematográfica: fundo escuro, detalhes mostarda e tipografia Space Grotesk + Inter.

## O que tem no site

- **Showreel:** vídeo em destaque na página inicial.
- **Portfólio 9:16:** vídeos locais com filtros por categoria e player em tela cheia.
- **Portfólio 4:3 e 16:9:** miniaturas e vídeos incorporados do YouTube.
- **Álbuns fotográficos:** capas, grade de fotos e visualizador com navegação, fechamento e atalhos de teclado.
- **Layout responsivo:** desenvolvido com utilitários Tailwind CSS.

## Executar localmente

Não é necessário instalar dependências. Com Python 3 instalado, execute na pasta do projeto:

```bash
python3 -m http.server 8000
```

Abra [http://localhost:8000](http://localhost:8000) no navegador. O Tailwind CSS e as fontes são carregados por CDNs, então é necessária conexão com a internet para esses recursos.

## Atualizar o portfólio

As listas de conteúdo ficam em [`js/script.js`](./js/script.js).

### Vídeos 9:16

Edite `CONFIG_PORTFOLIO`. Os arquivos locais ficam dentro de `videos/`; informe o caminho, categoria, título e duração. Exemplo:

```js
{
  id: 13,
  title: 'Nome do projeto',
  category: 'Telecom',
  categoryLabel: 'Comercial',
  duration: '0:30',
  src: '/videos/telecom/projeto.mp4',
  fallbackSrc: 'https://exemplo.com/video-de-fallback.mp4'
}
```

### Vídeos 4:3 e 16:9

Adicione os links do YouTube em `CONFIG_WIDE_PORTFOLIO` e informe o formato:

```js
{
  title: 'Nome do projeto',
  format: '16:9',
  categoryLabel: 'Evento',
  youtubeUrl: 'https://youtu.be/ID_DO_VIDEO'
}
```

O campo `format` aceita `4:3` ou `16:9`.

### Álbuns de fotos

Crie uma pasta para cada álbum dentro de `imgs/albuns/` e adicione os caminhos da capa e das fotos ao array `CONFIG_ALBUNS`:

```js
{
  title: 'Casamento',
  description: 'Gabby e Gabriel',
  cover: 'imgs/albuns/casamento/capa.jpg',
  photos: [
    'imgs/albuns/casamento/foto-01.jpg',
    { src: 'imgs/albuns/casamento/foto-02.jpg', alt: 'Cerimônia ao ar livre' }
  ]
}
```

Cada álbum precisa ter um título e ao menos uma foto. A capa é opcional; se não for informada, a primeira foto será usada. No site, a miniatura abre a galeria; cada imagem abre o visualizador ampliado.

## Estrutura

```text
.
├── css/
│   └── styles.css
├── imgs/
├── js/
│   ├── script.js
│   └── tailwind.config.js
├── videos/
└── index.html
```

> **GitHub:** o projeto contém vídeos MP4 grandes. Arquivos acima de 100 MB precisam ser rastreados com Git LFS antes do envio.
