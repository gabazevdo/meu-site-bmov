    /**
     * ========================================================================
     * CONFIGURAÇÃO DOS SEUS VÍDEOS (PASTA "videos/")
     * ========================================================================
     * Como usar:
     * 1. Crie uma pasta chamada "videos" no mesmo diretório deste arquivo index.html.
     * 2. Coloque seus arquivos .mp4 verticais (9:16) lá dentro (ex: video1.mp4).
     * 3. Edite a lista abaixo com o título, categoria, caminho do vídeo em "src"
     *    e o caminho da capa WebP em "poster".
     *
     * Obs: Os links "fallbackSrc" abaixo são apenas vídeos de demonstração online
     * para você visualizar o layout funcionando antes de colocar seus arquivos locais.
     */
    const CONFIG_PORTFOLIO = [
      {
        id: 1,
        title: 'Riviera Montoril',
        category: 'wellness',
        categoryLabel: 'Beleza & Wellness',
        duration: '1:19',
        src: 'videos/montoril/4k-para caption.mp4',
        poster: 'imgs/video-covers/riviera-montoril.webp',
        fallbackSrc: 'https://assets.mixkit.co/videos/preview/mixkit-man-filming-with-a-professional-camera-34487-large.mp4'
      },{
        id: 2,
        title: 'Algo me chama atenção',
        category: 'wellness',
        categoryLabel: 'Beleza & Wellness',
        duration: '1:46',
        src: 'videos/montoril/react-video-instagram-platisma.mp4',
        poster: 'imgs/video-covers/algo-me-chama-atencao.webp',
        fallbackSrc: 'https://assets.mixkit.co/videos/preview/mixkit-man-filming-with-a-professional-camera-34487-large.mp4'
      },{
        id: 3,
        title: 'GM Telecom',
        category: 'Telecom',
        categoryLabel: 'Telecom',
        duration: '0:21',
        src: 'videos/GM/gm-01.mp4',
        poster: 'imgs/video-covers/gm-01.webp',
        fallbackSrc: 'https://assets.mixkit.co/videos/preview/mixkit-man-filming-with-a-professional-camera-34487-large.mp4'
      },
      {
        id: 4,
        title: 'GM Telecom',
        category: 'Telecom',
        categoryLabel: 'Telecom',
        duration: '0:35',
        src: 'videos/GM/gm-03.mp4',
        poster: 'imgs/video-covers/gm-03.webp',
        fallbackSrc: 'https://assets.mixkit.co/videos/preview/mixkit-dj-playing-music-at-a-nightclub-43435-large.mp4'
      },
      {
        id: 5,
        title: 'Chapa Forte Madeiras',
        category: 'Madereira',
        categoryLabel: 'Madereira',
        duration: '0:28',
        src: 'videos/chapa/cf-03.mp4',
        poster: 'imgs/video-covers/cf-03.webp',
        fallbackSrc: 'https://assets.mixkit.co/videos/preview/mixkit-boxer-training-with-a-punching-bag-43528-large.mp4'
      },
      {
        id: 6,
        title: 'Chapa Forte Madeiras',
        category: 'Madereira',
        categoryLabel: 'Madereira',
        duration: '0:39',
        src: 'videos/chapa/cf-01.mp4',
        poster: 'imgs/video-covers/cf-01.webp',
        fallbackSrc: 'https://assets.mixkit.co/videos/preview/mixkit-bride-and-groom-walking-together-on-the-beach-42685-large.mp4'
      },
      {
        id: 7,
        title: 'Easy Connection',
        category: 'Telecom',
        categoryLabel: 'Telecom',
        duration: '0:26',
        src: 'videos/easy/ec-01.mp4',
        poster: 'imgs/video-covers/easy-connection-ec-01.webp',
        fallbackSrc: 'https://assets.mixkit.co/videos/preview/mixkit-boxer-training-with-a-punching-bag-43528-large.mp4'
      },
      {
        id: 8,
        title: 'Easy Connection',
        category: 'Telecom',
        categoryLabel: 'Telecom',
        duration: '0:42',
        src: 'videos/easy/ec-02.mp4',
        poster: 'imgs/video-covers/easy-connection-ec-02.webp',
        fallbackSrc: 'https://assets.mixkit.co/videos/preview/mixkit-bride-and-groom-walking-together-on-the-beach-42685-large.mp4'
      },
      {
        id: 9,
        title: 'Mega Azul Piscinas',
        category: 'piscinas',
        categoryLabel: 'Piscinas',
        duration: '0:16',
        src: 'videos/mega/ma-01.mp4',
        poster: 'imgs/video-covers/mega-azul-ma-01.webp',
        fallbackSrc: 'https://assets.mixkit.co/videos/preview/mixkit-close-up-of-a-camera-lens-34489-large.mp4'
      },
      {
        id: 10,
        title: 'Mega Azul Piscinas',
        category: 'piscinas',
        categoryLabel: 'Piscinas',
        duration: '0:21',
        src: 'videos/mega/ma-03.mp4',
        poster: 'imgs/video-covers/mega-azul-ma-03.webp',
        fallbackSrc: 'https://assets.mixkit.co/videos/preview/mixkit-chef-preparing-a-dish-in-a-restaurant-kitchen-43474-large.mp4'
      },
      {
        id: 11,
        title: 'T4T Networking',
        category: 'Telecom',
        categoryLabel: 'Telecom',
        duration: '0:30',
        src: 'videos/t4t/tn-04.mp4',
        poster: 'imgs/video-covers/t4t-tn-04.webp',
        fallbackSrc: 'https://assets.mixkit.co/videos/preview/mixkit-businessman-walking-in-a-modern-building-42742-large.mp4'
      },
      {
        id: 12,
        title: 'T4T Networking',
        category: 'Telecom',
        categoryLabel: 'Telecom',
        duration: '0:34',
        src: 'videos/t4t/tn-02.mp4',
        poster: 'imgs/video-covers/t4t-tn-02.webp',
        fallbackSrc: 'https://assets.mixkit.co/videos/preview/mixkit-neon-lights-in-a-city-at-night-42677-large.mp4'
      }
    ];

    /**
     * Adicione os vídeos do YouTube com o formato correspondente.
     */
    const CONFIG_WIDE_PORTFOLIO = [
       { title: 'Natal Montoril', format: '4:3', categoryLabel: 'Comercial', youtubeUrl: 'https://youtu.be/4AfD_AJy1r4' },
       { title: 'Cacau Show', format: '4:3', categoryLabel: 'Evento', youtubeUrl: 'https://youtu.be/f-7ljTTdQu4' },
       { title: 'Gabby e Gabriel', format: '16:9', categoryLabel: 'Casamento', youtubeUrl: 'https://youtu.be/bq05E8ieg6I' }
    ];

    /**
     * Adicione cada álbum com sua capa e os caminhos das fotografias.
     */
    const CONFIG_ALBUNS = [
      /**
        { title: 'Montoril', description: 'Fotografia Clínica Montoril', cover: 'imgs/albuns/casamento/capa.jpg', photos: ['imgs/albuns/casamento/foto-01.jpg', 'imgs/albuns/casamento/foto-02.jpg'] },
        { title: 'Aniversario', description: 'Sophie e Pietro', cover: 'imgs/albuns/casamento/capa.jpg', photos: ['imgs/albuns/casamento/foto-01.jpg', 'imgs/albuns/casamento/foto-02.jpg'] },
        { title: 'Igreja', description: 'Nazareno Barueri', cover: 'imgs/albuns/casamento/capa.jpg', photos: ['imgs/albuns/casamento/foto-01.jpg', 'imgs/albuns/casamento/foto-02.jpg'] },
        { title: 'Casamento', description: 'Gabby e Gabriel', cover: 'imgs/albuns/casamento/capa.jpg', photos: ['imgs/albuns/casamento/foto-01.jpg', 'imgs/albuns/casamento/foto-02.jpg'] }
        */
     ];
    

    // Estado atual da aplicação
    const activeVideos = [...CONFIG_PORTFOLIO];
    let currentFilter = 'todos';
    let filteredVideos = [...activeVideos];
    let currentModalIndex = 0;

    // Elementos DOM
    const portfolioGrid = document.getElementById('portfolioGrid');
    const videoCounter = document.getElementById('videoCounter');
    const filterButtons = document.querySelectorAll('.filter-btn');
    const widePortfolioStatus = document.getElementById('widePortfolioStatus');
    const portfolioGrid43 = document.getElementById('portfolioGrid43');
    const portfolioGrid169 = document.getElementById('portfolioGrid169');

    // Elementos do Modal
    const videoModal = document.getElementById('videoModal');
    const modalVideoPlayer = document.getElementById('modalVideoPlayer');
    const modalTitle = document.getElementById('modalTitle');
    const modalCategory = document.getElementById('modalCategory');
    const closeModalBtn = document.getElementById('closeModalBtn');
    const prevVideoBtn = document.getElementById('prevVideoBtn');
    const nextVideoBtn = document.getElementById('nextVideoBtn');
    const prevVideoMobileBtn = document.getElementById('prevVideoMobileBtn');
    const nextVideoMobileBtn = document.getElementById('nextVideoMobileBtn');

    // Elementos do player 4:3 / 16:9
    const wideVideoModal = document.getElementById('wideVideoModal');
    const wideModalFrame = document.getElementById('wideModalFrame');
    const wideModalYoutubeFrame = document.getElementById('wideModalYoutubeFrame');
    const wideModalTitle = document.getElementById('wideModalTitle');
    const wideModalFormat = document.getElementById('wideModalFormat');
    const closeWideModalBtn = document.getElementById('closeWideModalBtn');

    /**
     * Renderiza os cards de vídeo 9:16 no grid
     */
    function renderPortfolio() {
      const supportsHoverPreview = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
      filteredVideos = currentFilter === 'todos'
        ? activeVideos
        : activeVideos.filter(item => item.category === currentFilter);

      videoCounter.textContent = `Exibindo ${filteredVideos.length} ${filteredVideos.length === 1 ? 'vídeo' : 'vídeos'}`;
      portfolioGrid.innerHTML = '';

      if (filteredVideos.length === 0) {
        portfolioGrid.innerHTML = `
          <div class="col-span-full text-center py-16 bg-graphite border border-slateborder rounded-2xl">
            <p class="text-offwhite font-semibold">Nenhum vídeo encontrado nesta categoria.</p>
            <p class="text-xs text-muted mt-1">Selecione outra categoria para ver mais trabalhos.</p>
          </div>
        `;
        return;
      }

      filteredVideos.forEach((video, index) => {
        const card = document.createElement('article');
        card.className = 'video-card rounded-2xl overflow-hidden cursor-pointer group relative flex flex-col';
        card.setAttribute('tabindex', '0');
        card.setAttribute('role', 'button');
        card.setAttribute('aria-label', `Assistir ${video.title}`);

        card.innerHTML = `
          <div class="relative portfolio-thumbnail w-full bg-black overflow-hidden">
            ${supportsHoverPreview
              ? `<video class="card-video w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                       poster="${video.poster}"
                       muted
                       loop
                       playsinline
                       preload="none">
                   <source src="${video.src}" type="video/mp4" />
                   ${video.fallbackSrc ? `<source src="${video.fallbackSrc}" type="video/mp4" />` : ''}
                 </video>`
              : `<img class="w-full h-full object-cover"
                      src="${video.poster}"
                      alt=""
                      loading="lazy"
                      decoding="async" />`}

            <!-- Gradiente escuro para leitura do texto -->
            <div class="absolute inset-0 bg-gradient-to-t from-black/90 via-black/15 to-black/30 pointer-events-none"></div>

            <!-- Tag superior -->
            <div class="absolute top-3 left-3 right-3 flex items-center justify-between pointer-events-none">
              <span class="px-2.5 py-1 rounded-lg bg-black/65 backdrop-blur-md text-[10px] font-semibold uppercase tracking-wider text-mustard border border-white/10">
                ${video.categoryLabel}
              </span>
              <span class="px-2 py-0.5 rounded-md bg-black/65 backdrop-blur-md text-[11px] font-mono text-offwhite">
                ${video.duration || '9:16'}
              </span>
            </div>

            <!-- Botão Play Central -->
            <div class="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div class="w-12 h-12 rounded-full bg-obsidian/80 group-hover:bg-mustard text-offwhite group-hover:text-obsidian border border-white/20 flex items-center justify-center transition-all duration-300 shadow-lg group-hover:scale-110">
                <svg class="w-5 h-5 translate-x-0.5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M8 5v14l11-7z" />
                </svg>
              </div>
            </div>

            <!-- Título na base do card 9:16 -->
            <div class="absolute bottom-3.5 left-3.5 right-3.5 pointer-events-none">
              <h3 class="text-sm sm:text-base font-bold text-offwhite leading-snug line-clamp-2 group-hover:text-mustard transition-colors">
                ${video.title}
              </h3>
              <p class="text-[11px] text-muted mt-1 flex items-center gap-1.5">
                <span>Toque para assistir em tela cheia</span>
              </p>
            </div>
          </div>
        `;

        if (supportsHoverPreview) {
          const videoEl = card.querySelector('.card-video');

          // Fallback automático se o arquivo local "videos/videoX.mp4" ainda não existir na pasta
          videoEl.addEventListener('error', () => {
            if (video.fallbackSrc && videoEl.src !== video.fallbackSrc) {
              videoEl.src = video.fallbackSrc;
            }
          }, true);

          card.addEventListener('mouseenter', () => {
            videoEl.play().catch(() => {});
          });

          card.addEventListener('mouseleave', () => {
            videoEl.pause();
            videoEl.currentTime = 0;
          });
        }

        // Abrir player fullscreen ao clicar ou pressionar Enter
        card.addEventListener('click', () => openVideoModal(index));
        card.addEventListener('keydown', (e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            openVideoModal(index);
          }
        });

        portfolioGrid.appendChild(card);
      });
    }

    function escapeHtml(value) {
      return String(value).replace(/[&<>"']/g, character => ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;'
      })[character]);
    }

    function renderWidePortfolio() {
      const videos = CONFIG_WIDE_PORTFOLIO.map(video => ({
        ...video,
        youtubeId: getYouTubeVideoId(video.youtubeUrl)
      })).filter(video => video.youtubeId && ['4:3', '16:9'].includes(video.format));
      const grids = {
        '4:3': portfolioGrid43,
        '16:9': portfolioGrid169
      };

      Object.entries(grids).forEach(([format, grid]) => {
        const formatVideos = videos.filter(video => video.format === format);
        grid.innerHTML = '';

        if (formatVideos.length === 0) {
          grid.innerHTML = `
            <div class="col-span-full wide-portfolio-empty rounded-2xl p-7 sm:p-9 text-center">
              <p class="text-sm font-semibold text-offwhite">Nenhum vídeo ${format} adicionado ainda.</p>
              <p class="text-xs text-muted mt-2">Adicione um link do YouTube ao array <code>CONFIG_WIDE_PORTFOLIO</code> em <code>js/script.js</code>.</p>
            </div>
          `;
          return;
        }

        formatVideos.forEach(video => {
          const card = document.createElement('article');
          const aspectClass = format === '4:3' ? 'aspect-wide-4-3' : 'aspect-wide-16-9';
          card.className = 'video-card rounded-2xl overflow-hidden cursor-pointer group relative';
          card.setAttribute('tabindex', '0');
          card.setAttribute('role', 'button');
          card.setAttribute('aria-label', `Assistir ${video.title}, formato ${format}`);
          card.innerHTML = `
            <div class="relative ${aspectClass} w-full bg-black overflow-hidden">
              <img class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                   src="https://img.youtube.com/vi/${video.youtubeId}/hqdefault.jpg"
                   alt="Miniatura do vídeo ${escapeHtml(video.title)}"
                   loading="lazy" />
              <div class="absolute inset-0 bg-gradient-to-t from-black/90 via-black/10 to-black/25 pointer-events-none"></div>
              <div class="absolute top-3 left-3 right-3 flex items-center justify-between pointer-events-none">
                <span class="px-2.5 py-1 rounded-lg bg-black/65 backdrop-blur-md text-[10px] font-semibold uppercase tracking-wider text-mustard border border-white/10">
                  ${escapeHtml(video.categoryLabel || 'Portfólio')}
                </span>
                <span class="px-2 py-0.5 rounded-md bg-black/65 backdrop-blur-md text-[11px] font-mono text-offwhite">
                  ${format}
                </span>
              </div>
              <div class="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div class="w-12 h-12 rounded-full bg-obsidian/80 group-hover:bg-mustard text-offwhite group-hover:text-obsidian border border-white/20 flex items-center justify-center transition-all duration-300 shadow-lg group-hover:scale-110">
                  <svg class="w-5 h-5 translate-x-0.5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </div>
              </div>
              <div class="absolute bottom-3.5 left-3.5 right-3.5 pointer-events-none">
                <h4 class="text-sm sm:text-base font-bold text-offwhite leading-snug line-clamp-2 group-hover:text-mustard transition-colors">
                  ${escapeHtml(video.title)}
                </h4>
                <p class="text-[11px] text-muted mt-1">${escapeHtml(video.duration || 'Assistir no YouTube')}</p>
              </div>
            </div>
          `;

          card.addEventListener('click', () => openWideVideoModal(video));
          card.addEventListener('keydown', event => {
            if (event.key === 'Enter' || event.key === ' ') {
              event.preventDefault();
              openWideVideoModal(video);
            }
          });
          grid.appendChild(card);
        });
      });

      const invalidVideosCount = CONFIG_WIDE_PORTFOLIO.length - videos.length;
      widePortfolioStatus.textContent = invalidVideosCount > 0
        ? `${invalidVideosCount} vídeo(s) ignorado(s): confira o link do YouTube e o formato 4:3 ou 16:9 em js/script.js.`
        : 'Os vídeos são carregados diretamente do YouTube.';
    }

    function initializePhotoAlbums() {
      const videoSection = document.getElementById('portfolio-horizontal');
      const photoSection = document.createElement('section');
      photoSection.id = 'portfolio-albuns';
      photoSection.className = 'py-20 sm:py-28';
      photoSection.innerHTML = `
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div id="photoAlbumListView">
            <div class="mb-10">
              <span class="text-xs font-semibold uppercase tracking-[0.2em] text-mustard">Fotografia</span>
              <h2 class="text-3xl sm:text-4xl font-bold text-offwhite mt-2">Álbuns Fotográficos</h2>
              <p class="text-sm sm:text-base text-muted mt-2 max-w-2xl">Momentos e histórias registrados em imagens.</p>
            </div>
            <div id="photoAlbumGrid" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6"></div>
          </div>

          <div id="photoAlbumDetailView" class="hidden">
            <button id="backToPhotoAlbumsBtn" type="button" class="inline-flex items-center gap-2 text-sm font-medium text-mustard hover:text-mustardhover transition-colors mb-6">
              <span aria-hidden="true">←</span> Voltar aos álbuns
            </button>
            <div class="mb-8">
              <span class="text-xs font-semibold uppercase tracking-[0.2em] text-mustard">Álbum</span>
              <h3 id="photoAlbumTitle" class="text-2xl sm:text-3xl font-bold text-offwhite mt-2"></h3>
              <p id="photoAlbumDescription" class="text-sm text-muted mt-2"></p>
            </div>
            <div id="photoGrid" class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-5"></div>
          </div>
        </div>
      `;
      videoSection.insertAdjacentElement('afterend', photoSection);

      const lightbox = document.createElement('div');
      lightbox.id = 'photoLightbox';
      lightbox.className = 'hidden fixed inset-0 z-[60] bg-black/95 backdrop-blur-lg flex items-center justify-center p-4';
      lightbox.setAttribute('role', 'dialog');
      lightbox.setAttribute('aria-modal', 'true');
      lightbox.setAttribute('aria-labelledby', 'photoLightboxCaption');
      lightbox.innerHTML = `
        <button id="closePhotoLightboxBtn" type="button" aria-label="Fechar foto"
                class="absolute top-4 right-4 sm:top-6 sm:right-6 z-10 w-11 h-11 rounded-full bg-graphite hover:bg-mustard hover:text-obsidian text-offwhite border border-slateborder flex items-center justify-center transition-colors">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24" aria-hidden="true">
            <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
        <div class="w-full max-w-6xl flex flex-col items-center">
          <img id="photoLightboxImage" class="max-w-full max-h-[72vh] object-contain rounded-xl" alt="" />
          <div class="w-full flex items-center justify-between gap-4 mt-4">
            <button id="previousPhotoBtn" type="button" aria-label="Foto anterior"
                    class="w-11 h-11 shrink-0 rounded-full bg-graphite hover:bg-mustard hover:text-obsidian text-offwhite border border-slateborder transition-colors">←</button>
            <div class="min-w-0 text-center">
              <p id="photoLightboxCounter" class="text-xs font-mono text-mustard"></p>
              <p id="photoLightboxCaption" class="text-sm text-offwhite mt-1 truncate"></p>
            </div>
            <button id="nextPhotoBtn" type="button" aria-label="Próxima foto"
                    class="w-11 h-11 shrink-0 rounded-full bg-graphite hover:bg-mustard hover:text-obsidian text-offwhite border border-slateborder transition-colors">→</button>
          </div>
        </div>
      `;
      document.body.appendChild(lightbox);

      const albumListView = photoSection.querySelector('#photoAlbumListView');
      const albumDetailView = photoSection.querySelector('#photoAlbumDetailView');
      const albumGrid = photoSection.querySelector('#photoAlbumGrid');
      const albumTitle = photoSection.querySelector('#photoAlbumTitle');
      const albumDescription = photoSection.querySelector('#photoAlbumDescription');
      const photoGrid = photoSection.querySelector('#photoGrid');
      const backButton = photoSection.querySelector('#backToPhotoAlbumsBtn');
      const lightboxImage = lightbox.querySelector('#photoLightboxImage');
      const lightboxCaption = lightbox.querySelector('#photoLightboxCaption');
      const lightboxCounter = lightbox.querySelector('#photoLightboxCounter');
      const closeButton = lightbox.querySelector('#closePhotoLightboxBtn');
      const previousButton = lightbox.querySelector('#previousPhotoBtn');
      const nextButton = lightbox.querySelector('#nextPhotoBtn');

      let activeAlbumPhotos = [];
      let activePhotoIndex = 0;
      let lightboxTrigger = null;
      let previousBodyOverflow = '';

      function getPhotoSource(source) {
        if (typeof source !== 'string' || !source.trim()) return '';

        try {
          const parsedSource = new URL(source, document.baseURI);
          return ['http:', 'https:', 'file:'].includes(parsedSource.protocol) ? source : '';
        } catch {
          return '';
        }
      }

      function getAlbumPhotos(album) {
        if (!Array.isArray(album.photos)) return [];

        return album.photos.map((photo, index) => {
          const source = typeof photo === 'string' ? photo : photo?.src;
          const src = getPhotoSource(source);
          if (!src) return null;

          const alt = typeof photo === 'object' && photo.alt
            ? photo.alt
            : `${album.title} - foto ${index + 1}`;
          return { src, alt };
        }).filter(Boolean);
      }

      function renderAlbums() {
        const albums = CONFIG_ALBUNS.map(album => ({
          ...album,
          photos: getAlbumPhotos(album)
        })).filter(album => album.title && album.photos.length > 0);

        albumGrid.innerHTML = '';
        if (albums.length === 0) {
          albumGrid.innerHTML = `
            <div class="col-span-full rounded-2xl bg-graphite border border-slateborder p-8 sm:p-10 text-center">
              <p class="text-sm font-semibold text-offwhite">Nenhum álbum cadastrado ainda.</p>
              <p class="text-xs text-muted mt-2">Logo logo teremos atualizações.</p>
            </div>
          `;
          return;
        }

        albums.forEach(album => {
          const cover = getPhotoSource(album.cover) || album.photos[0].src;
          const albumCard = document.createElement('button');
          albumCard.type = 'button';
          albumCard.className = 'video-card group overflow-hidden rounded-2xl text-left';
          albumCard.setAttribute('aria-label', `Abrir álbum ${album.title}`);
          albumCard.innerHTML = `
            <div class="relative aspect-[4/3] overflow-hidden bg-graphite">
              <img src="${escapeHtml(cover)}" alt="${escapeHtml(album.title)}" loading="lazy"
                   class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
              <div class="absolute inset-0 bg-gradient-to-t from-black/90 via-black/10 to-transparent"></div>
              <div class="absolute bottom-4 left-4 right-4">
                <h3 class="text-lg font-bold text-offwhite group-hover:text-mustard transition-colors">${escapeHtml(album.title)}</h3>
                <p class="text-xs text-muted mt-1">${album.photos.length} ${album.photos.length === 1 ? 'foto' : 'fotos'}</p>
              </div>
            </div>
          `;
          albumCard.addEventListener('click', () => openAlbum(album));
          albumGrid.appendChild(albumCard);
        });
      }

      function openAlbum(album) {
        activeAlbumPhotos = album.photos;
        albumTitle.textContent = album.title;
        albumDescription.textContent = album.description || '';
        albumDescription.classList.toggle('hidden', !album.description);
        photoGrid.innerHTML = '';

        activeAlbumPhotos.forEach((photo, index) => {
          const photoButton = document.createElement('button');
          photoButton.type = 'button';
          photoButton.className = 'video-card group overflow-hidden rounded-xl text-left';
          photoButton.setAttribute('aria-label', `Ampliar foto ${index + 1}: ${photo.alt}`);
          photoButton.innerHTML = `
            <img src="${escapeHtml(photo.src)}" alt="${escapeHtml(photo.alt)}" loading="lazy"
                 class="aspect-square w-full object-cover transition-transform duration-500 group-hover:scale-105" />
          `;
          photoButton.addEventListener('click', () => openPhoto(index, photoButton));
          photoGrid.appendChild(photoButton);
        });

        albumListView.classList.add('hidden');
        albumDetailView.classList.remove('hidden');
      }

      function updateLightbox() {
        const photo = activeAlbumPhotos[activePhotoIndex];
        if (!photo) return;

        lightboxImage.src = photo.src;
        lightboxImage.alt = photo.alt;
        lightboxCaption.textContent = photo.alt;
        lightboxCounter.textContent = `${activePhotoIndex + 1} / ${activeAlbumPhotos.length}`;
        previousButton.classList.toggle('hidden', activeAlbumPhotos.length < 2);
        nextButton.classList.toggle('hidden', activeAlbumPhotos.length < 2);
      }

      function openPhoto(index, trigger) {
        activePhotoIndex = index;
        lightboxTrigger = trigger;
        previousBodyOverflow = document.body.style.overflow;
        updateLightbox();
        lightbox.classList.remove('hidden');
        document.body.style.overflow = 'hidden';
        closeButton.focus();
      }

      function closeLightbox() {
        lightbox.classList.add('hidden');
        lightboxImage.removeAttribute('src');
        document.body.style.overflow = previousBodyOverflow;
        if (lightboxTrigger?.isConnected) lightboxTrigger.focus();
      }

      function showPreviousPhoto() {
        activePhotoIndex = (activePhotoIndex - 1 + activeAlbumPhotos.length) % activeAlbumPhotos.length;
        updateLightbox();
      }

      function showNextPhoto() {
        activePhotoIndex = (activePhotoIndex + 1) % activeAlbumPhotos.length;
        updateLightbox();
      }

      backButton.addEventListener('click', () => {
        albumDetailView.classList.add('hidden');
        albumListView.classList.remove('hidden');
      });
      closeButton.addEventListener('click', closeLightbox);
      previousButton.addEventListener('click', showPreviousPhoto);
      nextButton.addEventListener('click', showNextPhoto);
      lightbox.addEventListener('click', event => {
        if (event.target === lightbox) closeLightbox();
      });
      document.addEventListener('keydown', event => {
        if (lightbox.classList.contains('hidden')) return;
        if (event.key === 'Escape') closeLightbox();
        if (event.key === 'ArrowLeft') showPreviousPhoto();
        if (event.key === 'ArrowRight') showNextPhoto();
      });

      renderAlbums();
    }

    function getYouTubeVideoId(url) {
      try {
        const parsedUrl = new URL(url);
        if (parsedUrl.protocol !== 'https:') return '';
        const host = parsedUrl.hostname.replace(/^www\./, '');
        let videoId = '';

        if (host === 'youtu.be') {
          videoId = parsedUrl.pathname.split('/').filter(Boolean)[0] || '';
        } else if (['youtube.com', 'm.youtube.com', 'youtube-nocookie.com'].includes(host)) {
          if (parsedUrl.pathname === '/watch') {
            videoId = parsedUrl.searchParams.get('v') || '';
          } else {
            videoId = parsedUrl.pathname.match(/^\/(?:embed|shorts|live)\/([^/]+)/)?.[1] || '';
          }
        }

        return /^[\w-]{11}$/.test(videoId) ? videoId : '';
      } catch {
        return '';
      }
    }

    function openWideVideoModal(video) {
      wideModalTitle.textContent = video.title;
      wideModalFormat.textContent = `${video.categoryLabel || 'Portfólio'} • ${video.format}`;
      wideModalFrame.classList.toggle('aspect-wide-4-3', video.format === '4:3');
      wideModalFrame.classList.toggle('aspect-wide-16-9', video.format === '16:9');
      wideModalYoutubeFrame.src = `https://www.youtube-nocookie.com/embed/${video.youtubeId}?autoplay=1&rel=0`;
      wideVideoModal.classList.remove('hidden');
      document.body.style.overflow = 'hidden';
    }

    function closeWideVideoModal() {
      wideModalYoutubeFrame.src = 'about:blank';
      wideVideoModal.classList.add('hidden');
      document.body.style.overflow = '';
    }

    closeWideModalBtn.addEventListener('click', closeWideVideoModal);
    wideVideoModal.addEventListener('click', event => {
      if (event.target === wideVideoModal) closeWideVideoModal();
    });
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && !wideVideoModal.classList.contains('hidden')) {
        closeWideVideoModal();
      }
    });

    /**
     * Filtros de categoria
     */
    filterButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        filterButtons.forEach(b => {
          b.classList.remove('active', 'bg-mustard', 'text-obsidian', 'font-semibold');
          b.classList.add('bg-graphite', 'text-muted', 'font-medium', 'border', 'border-slateborder');
        });

        btn.classList.add('active', 'bg-mustard', 'text-obsidian', 'font-semibold');
        btn.classList.remove('bg-graphite', 'text-muted', 'font-medium', 'border', 'border-slateborder');

        currentFilter = btn.dataset.filter;
        renderPortfolio();
      });
    });

    /**
     * Controle do Lightbox / Player Fullscreen 9:16
     */
    function openVideoModal(index) {
      currentModalIndex = index;
      updateModalContent();
      videoModal.classList.remove('hidden');
      document.body.style.overflow = 'hidden';
    }

    function updateModalContent() {
      const item = filteredVideos[currentModalIndex];
      if (!item) return;

      modalTitle.textContent = item.title;
      modalCategory.textContent = item.categoryLabel;

      modalVideoPlayer.pause();
      modalVideoPlayer.src = item.src;
      modalVideoPlayer.muted = false;

      // Caso o arquivo local ainda não exista na pasta, usa o vídeo de demonstração
      modalVideoPlayer.onerror = () => {
        if (item.fallbackSrc && modalVideoPlayer.src !== item.fallbackSrc) {
          modalVideoPlayer.src = item.fallbackSrc;
          modalVideoPlayer.play().catch(() => {});
        }
      };

      modalVideoPlayer.play().catch(() => {
        // Caso o navegador exija interação para som, inicia mutado
        modalVideoPlayer.muted = true;
        modalVideoPlayer.play().catch(() => {});
      });
    }

    function closeVideoModal() {
      modalVideoPlayer.pause();
      modalVideoPlayer.removeAttribute('src');
      modalVideoPlayer.load();
      videoModal.classList.add('hidden');
      document.body.style.overflow = '';
    }

    function showNextVideo() {
      currentModalIndex = (currentModalIndex + 1) % filteredVideos.length;
      updateModalContent();
    }

    function showPrevVideo() {
      currentModalIndex = (currentModalIndex - 1 + filteredVideos.length) % filteredVideos.length;
      updateModalContent();
    }

    closeModalBtn.addEventListener('click', closeVideoModal);
    nextVideoBtn.addEventListener('click', showNextVideo);
    prevVideoBtn.addEventListener('click', showPrevVideo);
    nextVideoMobileBtn.addEventListener('click', showNextVideo);
    prevVideoMobileBtn.addEventListener('click', showPrevVideo);

    // Fechar ao clicar fora do vídeo
    videoModal.addEventListener('click', (e) => {
      if (e.target === videoModal) {
        closeVideoModal();
      }
    });

    // Atalhos de teclado no modal (ESC, Setas)
    document.addEventListener('keydown', (e) => {
      if (videoModal.classList.contains('hidden')) return;
      if (e.key === 'Escape') closeVideoModal();
      if (e.key === 'ArrowRight') showNextVideo();
      if (e.key === 'ArrowLeft') showPrevVideo();
    });

    /**
     * Controle de Som do Showreel no Topo
     */
    const heroShowreelVideo = document.getElementById('heroShowreelVideo');
    const toggleHeroMute = document.getElementById('toggleHeroMute');

    toggleHeroMute.addEventListener('click', () => {
      heroShowreelVideo.muted = !heroShowreelVideo.muted;
      toggleHeroMute.textContent = heroShowreelVideo.muted ? 'Ativar Som' : 'Mutar';
    });

    /**
     * Menu Mobile Toggle
     */
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const mobileMenu = document.getElementById('mobileMenu');
    const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');

    mobileMenuBtn.addEventListener('click', () => {
      mobileMenu.classList.toggle('hidden');
    });

    mobileNavLinks.forEach(link => {
      link.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
      });
    });

    // Inicializa a grade ao carregar a página
    renderPortfolio();
    renderWidePortfolio();
    initializePhotoAlbums();
