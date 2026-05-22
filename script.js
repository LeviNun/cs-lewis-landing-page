/**
 * C.S. LEWIS: OBRAS COMPLETAS - INTERATIVIDADE VANILLA JS
 * ==========================================================================
 */

document.addEventListener('DOMContentLoaded', () => {

    // 1. ESTADO GLOBAL & TEMA (CLARO/ESCURO)
    const themeToggle = document.getElementById('theme-toggle');
    
    // Função para definir o tema
    const setTheme = (theme) => {
        document.documentElement.setAttribute('data-theme', theme);
        localStorage.setItem('theme', theme);
    };

    // Inicialização do tema baseado nas preferências locais ou do sistema
    const savedTheme = localStorage.getItem('theme');
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    if (savedTheme) {
        setTheme(savedTheme);
    } else if (systemPrefersDark) {
        setTheme('dark');
    } else {
        setTheme('light');
    }

    // Event listener para alternar tema
    themeToggle.addEventListener('click', () => {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        setTheme(newTheme);
    });


    // 2. HEADER SCROLL EFFECT (STICKY HEADER)
    const header = document.getElementById('main-header');
    
    const handleHeaderScroll = () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    };
    
    window.addEventListener('scroll', handleHeaderScroll);
    handleHeaderScroll(); // Executar uma vez no carregamento inicial


    // 3. MENU MOBILE COLAÇÁVEL
    const mobileMenuToggle = document.getElementById('mobile-menu-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    const toggleMobileMenu = () => {
        const isOpen = navMenu.classList.toggle('open');
        mobileMenuToggle.setAttribute('aria-expanded', isOpen);
    };

    mobileMenuToggle.addEventListener('click', toggleMobileMenu);

    // Fechar menu ao clicar em qualquer link da navegação
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (navMenu.classList.contains('open')) {
                toggleMobileMenu();
            }
        });
    });


    // 4. INTERSECTION OBSERVER (SCROLL REVEAL)
    const revealElements = document.querySelectorAll('.reveal-on-scroll');
    
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('reveal-visible');
                observer.unobserve(entry.target); // Revelar apenas uma vez
            }
        });
    }, {
        threshold: 0.12, // Elemento entra 12% na tela
        rootMargin: '0px 0px -50px 0px' // Margem inferior sutil
    });

    revealElements.forEach(el => revealObserver.observe(el));


    // 5. CARROSSEL DE OBRAS DESTACADAS
    const track = document.getElementById('carousel-track');
    const wrapper = document.getElementById('carousel-wrapper');
    const prevBtn = document.getElementById('carousel-prev');
    const nextBtn = document.getElementById('carousel-next');
    const dotsContainer = document.getElementById('carousel-dots');
    
    let items = Array.from(track.children);
    let currentIndex = 0;
    
    // Obter número de itens visíveis baseado na largura da janela
    const getVisibleItemsCount = () => {
        const width = window.innerWidth;
        if (width >= 992) return 3; // Desktop
        if (width >= 480) return 2; // Tablet
        return 1; // Mobile
    };

    // Atualiza o tamanho e posicionamento dos itens do carrossel
    const updateCarouselLayout = () => {
        const visibleItems = getVisibleItemsCount();
        const itemWidth = wrapper.clientWidth / visibleItems;
        
        items.forEach(item => {
            item.style.flex = `0 0 ${100 / visibleItems}%`;
        });
        
        // Reposicionar o track baseado no índice atual
        const maxIndex = items.length - visibleItems;
        if (currentIndex > maxIndex) {
            currentIndex = maxIndex;
        }
        if (currentIndex < 0) {
            currentIndex = 0;
        }
        
        track.style.transform = `translateX(-${currentIndex * itemWidth}px)`;
        
        // Atualizar os dots de paginação
        setupPaginationDots(visibleItems);
    };

    // Criar e gerenciar os dots indicadores
    const setupPaginationDots = (visibleItems) => {
        dotsContainer.innerHTML = '';
        const pagesCount = items.length - visibleItems + 1;
        
        if (pagesCount <= 1) return; // Não mostrar se couber tudo

        for (let i = 0; i < pagesCount; i++) {
            const dot = document.createElement('button');
            dot.classList.add('carousel-dot');
            dot.setAttribute('aria-label', `Ir para página ${i + 1}`);
            if (i === currentIndex) {
                dot.classList.add('active');
            }
            
            dot.addEventListener('click', () => {
                currentIndex = i;
                updateCarouselLayout();
            });
            
            dotsContainer.appendChild(dot);
        }
    };

    // Eventos dos botões de Navegação
    nextBtn.addEventListener('click', () => {
        const visibleItems = getVisibleItemsCount();
        const maxIndex = items.length - visibleItems;
        
        if (currentIndex < maxIndex) {
            currentIndex++;
        } else {
            currentIndex = 0; // Volta para o início se chegar ao fim
        }
        updateCarouselLayout();
    });

    prevBtn.addEventListener('click', () => {
        const visibleItems = getVisibleItemsCount();
        const maxIndex = items.length - visibleItems;
        
        if (currentIndex > 0) {
            currentIndex--;
        } else {
            currentIndex = maxIndex; // Vai para o fim se clicar para voltar no início
        }
        updateCarouselLayout();
    });

    // Lógica para arrasto de mouse/toque de dedo no Mobile
    let startX = 0;
    let currentTranslate = 0;
    let isDragging = false;
    let startScrollX = 0;

    const dragStart = (e) => {
        isDragging = true;
        startX = (e.type === 'touchstart') ? e.touches[0].clientX : e.clientX;
        track.style.transition = 'none'; // Desabilita animação durante arrasto
        const itemWidth = wrapper.clientWidth / getVisibleItemsCount();
        startScrollX = -currentIndex * itemWidth;
    };

    const dragMove = (e) => {
        if (!isDragging) return;
        const currentX = (e.type === 'touchmove') ? e.touches[0].clientX : e.clientX;
        const diffX = currentX - startX;
        currentTranslate = startScrollX + diffX;
        
        // Limita o arrasto nas bordas
        const visibleItems = getVisibleItemsCount();
        const itemWidth = wrapper.clientWidth / visibleItems;
        const maxScroll = -(items.length - visibleItems) * itemWidth;
        
        if (currentTranslate > 0) {
            currentTranslate = diffX * 0.2; // Resistência elástica
        } else if (currentTranslate < maxScroll) {
            currentTranslate = maxScroll + (diffX * 0.2); // Resistência elástica
        }
        
        track.style.transform = `translateX(${currentTranslate}px)`;
    };

    const dragEnd = () => {
        if (!isDragging) return;
        isDragging = false;
        track.style.transition = 'transform 0.5s cubic-bezier(0.25, 1, 0.5, 1)';
        
        const visibleItems = getVisibleItemsCount();
        const itemWidth = wrapper.clientWidth / visibleItems;
        const scrollDelta = currentTranslate - startScrollX;
        
        // Se arrastar mais que 20% do tamanho do item, muda de slide
        if (scrollDelta < -itemWidth * 0.2 && currentIndex < items.length - visibleItems) {
            currentIndex++;
        } else if (scrollDelta > itemWidth * 0.2 && currentIndex > 0) {
            currentIndex--;
        }
        
        updateCarouselLayout();
    };

    // Eventos do Touch & Mouse
    wrapper.addEventListener('touchstart', dragStart, { passive: true });
    wrapper.addEventListener('touchmove', dragMove, { passive: true });
    wrapper.addEventListener('touchend', dragEnd);
    
    wrapper.addEventListener('mousedown', dragStart);
    wrapper.addEventListener('mousemove', dragMove);
    wrapper.addEventListener('mouseup', dragEnd);
    wrapper.addEventListener('mouseleave', dragEnd);

    // Ajustar em resize
    window.addEventListener('resize', updateCarouselLayout);
    
    // Iniciar Carrossel
    updateCarouselLayout();


    // 6. VALIDAÇÃO E INTERATIVIDADE DO FORMULÁRIO NEWSLETTER
    const newsletterForm = document.getElementById('newsletter-form');
    const newsletterEmail = document.getElementById('newsletter-email');
    const feedbackMsg = document.getElementById('newsletter-feedback');

    const validateEmail = (email) => {
        const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return regex.test(email.toLowerCase());
    };

    newsletterForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const emailVal = newsletterEmail.value.trim();
        
        // Reset de classes e mensagens
        feedbackMsg.className = 'feedback-msg';
        feedbackMsg.style.display = 'none';
        newsletterForm.classList.remove('shake');
        
        if (emailVal === '') {
            // Efeito tremor
            void newsletterForm.offsetWidth; // Trigger reflow para reiniciar animação
            newsletterForm.classList.add('shake');
            
            feedbackMsg.textContent = 'Por favor, insira o seu endereço de e-mail.';
            feedbackMsg.classList.add('error');
            feedbackMsg.style.display = 'block';
            return;
        }
        
        if (!validateEmail(emailVal)) {
            // Efeito tremor
            void newsletterForm.offsetWidth;
            newsletterForm.classList.add('shake');
            
            feedbackMsg.textContent = 'Por favor, insira um e-mail válido (ex: seuemail@dominio.com).';
            feedbackMsg.classList.add('error');
            feedbackMsg.style.display = 'block';
            return;
        }
        
        // Caso de sucesso simulado
        feedbackMsg.innerHTML = `
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="margin-right: 8px; flex-shrink:0;">
                <polyline points="20 6 9 17 4 12"></polyline>
            </svg>
            Inscrição realizada! Obrigado por se conectar com o legado de C.S. Lewis.
        `;
        feedbackMsg.classList.add('success');
        feedbackMsg.style.display = 'flex';
        
        // Limpar input
        newsletterEmail.value = '';
    });


    // 7. ACTIVE NAVIGATION ON SCROLL
    const sections = document.querySelectorAll('section, header');
    
    const handleActiveNav = () => {
        let scrollPosition = window.scrollY + 150; // Offset para detectar antes de encostar no topo

        sections.forEach(section => {
            if (section.id) {
                const sectionTop = section.offsetTop;
                const sectionHeight = section.offsetHeight;
                
                if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                    navLinks.forEach(link => {
                        link.classList.remove('active');
                        if (link.getAttribute('href') === `#${section.id}`) {
                            link.classList.add('active');
                        }
                    });
                }
            }
        });
    };

    window.addEventListener('scroll', handleActiveNav);
    handleActiveNav(); // Inicializar uma vez


    // 8. LIGHTBOX DA GALERIA DO COLECIONADOR
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxCaption = document.getElementById('lightbox-caption');
    const lightboxClose = document.getElementById('lightbox-close');
    const polaroidCards = document.querySelectorAll('.polaroid-card');

    const openLightbox = (card) => {
        const imgUrl = card.getAttribute('data-img');
        const captionText = card.getAttribute('data-caption');
        const imgAlt = card.querySelector('.polaroid-img').getAttribute('alt');

        lightboxImg.src = imgUrl;
        lightboxImg.alt = imgAlt;
        lightboxCaption.textContent = captionText;

        lightbox.style.display = 'flex';
        // Forçar reflow para ativar transição de opacidade
        void lightbox.offsetWidth; 
        
        lightbox.classList.add('open');
        document.body.classList.add('lightbox-open');
        lightbox.setAttribute('aria-hidden', 'false');
    };

    const closeLightbox = () => {
        lightbox.classList.remove('open');
        document.body.classList.remove('lightbox-open');
        lightbox.setAttribute('aria-hidden', 'true');
        
        // Esperar o fim da transição para ocultar a div
        setTimeout(() => {
            if (!lightbox.classList.contains('open')) {
                lightbox.style.display = 'none';
                lightboxImg.src = '';
                lightboxImg.alt = '';
                lightboxCaption.textContent = '';
            }
        }, 400); // 400ms bate com a transição de opacidade do CSS
    };

    polaroidCards.forEach(card => {
        card.addEventListener('click', () => openLightbox(card));
    });

    lightboxClose.addEventListener('click', closeLightbox);
    
    // Fechar ao clicar fora do conteúdo
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) {
            closeLightbox();
        }
    });

    // Fechar com tecla Escape
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && lightbox.classList.contains('open')) {
            closeLightbox();
        }
    });
});
