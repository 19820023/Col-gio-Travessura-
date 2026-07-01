document.addEventListener('DOMContentLoaded', () => {

  /* ==========================================================================
     HEADER SCROLL EFFECT
     ========================================================================== */
  const header = document.getElementById('header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  /* ==========================================================================
     MOBILE MENU DRAWER
     ========================================================================== */
  const menuToggle = document.getElementById('menuToggle');
  const navMenu = document.getElementById('navMenu');
  const navLinks = document.querySelectorAll('.nav-link');

  menuToggle.addEventListener('click', () => {
    menuToggle.classList.toggle('active');
    navMenu.classList.toggle('active');
  });

  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      menuToggle.classList.remove('active');
      navMenu.classList.remove('active');
    });
  });

  /* ==========================================================================
     SCROLL SPY (ACTIVE LINK HIGHLIGHT)
     ========================================================================== */
  const sections = document.querySelectorAll('section[id]');
  window.addEventListener('scroll', () => {
    let scrollY = window.pageYOffset;
    
    sections.forEach(current => {
      const sectionHeight = current.offsetHeight;
      const sectionTop = current.offsetTop - 100;
      const sectionId = current.getAttribute('id');
      
      if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
        document.querySelector(`.nav-menu a[href*=${sectionId}]`)?.classList.add('active');
      } else {
        document.querySelector(`.nav-menu a[href*=${sectionId}]`)?.classList.remove('active');
      }
    });
  });

  /* ==========================================================================
     GOOGLE CARD "+3" DROPDOWN MENU & ACTIONS
     ========================================================================== */
  const moreActionsBtn = document.getElementById('moreActionsBtn');
  const moreActionsDropdown = document.getElementById('moreActionsDropdown');
  const shareBtn = document.getElementById('shareBtn');

  moreActionsBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    const isExpanded = moreActionsBtn.getAttribute('aria-expanded') === 'true';
    moreActionsBtn.setAttribute('aria-expanded', !isExpanded);
    moreActionsDropdown.classList.toggle('show');
  });

  // Close dropdown on click outside
  document.addEventListener('click', () => {
    moreActionsBtn.setAttribute('aria-expanded', 'false');
    moreActionsDropdown.classList.remove('show');
  });

  // Native share or clipboard copy
  shareBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    moreActionsDropdown.classList.remove('show');
    moreActionsBtn.setAttribute('aria-expanded', 'false');
    
    if (navigator.share) {
      navigator.share({
        title: 'Colégio Travessura',
        text: 'Conheça o Colégio Travessura, escola particular incrível no Belém, São Paulo!',
        url: window.location.origin + window.location.pathname
      }).catch(err => console.log('Erro ao compartilhar:', err));
    } else {
      navigator.clipboard.writeText(window.location.href)
        .then(() => {
          showFloatingToast('Link copiado para a área de transferência!');
        })
        .catch(err => {
          console.error('Falha ao copiar:', err);
        });
    }
  });

  // Floating Toast Helper
  function showFloatingToast(message) {
    const toast = document.createElement('div');
    toast.className = 'toast-notification';
    toast.textContent = message;
    
    // Add custom toast styles dynamically
    Object.assign(toast.style, {
      position: 'fixed',
      bottom: '100px',
      left: '50%',
      transform: 'translateX(-50%)',
      backgroundColor: 'rgba(94, 53, 177, 0.95)',
      color: '#fff',
      padding: '12px 24px',
      borderRadius: '30px',
      zIndex: '2000',
      fontSize: '0.9rem',
      fontWeight: '600',
      boxShadow: '0 4px 15px rgba(0,0,0,0.15)',
      pointerEvents: 'none',
      opacity: '0',
      transition: 'opacity 0.3s ease, bottom 0.3s ease'
    });

    document.body.appendChild(toast);
    
    // Trigger animation
    setTimeout(() => {
      toast.style.opacity = '1';
      toast.style.bottom = '110px';
    }, 50);

    // Fade out and remove
    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.bottom = '100px';
      setTimeout(() => {
        toast.remove();
      }, 300);
    }, 2500);
  }

  /* ==========================================================================
     INTERACTIVE TABS FOR "CICLO"
     ========================================================================== */
  const tabBtns = document.querySelectorAll('.tab-btn');
  const tabContents = document.querySelectorAll('.tab-content');

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const targetTab = btn.getAttribute('data-tab');
      
      tabBtns.forEach(b => b.classList.remove('active'));
      tabContents.forEach(c => c.classList.remove('active'));
      
      btn.classList.add('active');
      document.getElementById(targetTab).classList.add('active');
    });
  });

  /* ==========================================================================
     FILTERABLE GALLERY & LIGHTBOX LIGHTBOX
     ========================================================================== */
  const filterBtns = document.querySelectorAll('.filter-btn');
  const galleryItems = document.querySelectorAll('.gallery-item');
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const lightboxClose = document.getElementById('lightboxClose');
  const lightboxPrev = document.getElementById('lightboxPrev');
  const lightboxNext = document.getElementById('lightboxNext');

  let activeFilter = 'all';
  let filteredImages = [];
  let currentImageIndex = 0;

  // Set up initial list of images for lightbox
  function updateFilteredImages() {
    filteredImages = [];
    galleryItems.forEach(item => {
      if (activeFilter === 'all' || item.getAttribute('data-category') === activeFilter) {
        filteredImages.push({
          src: item.querySelector('img').src,
          alt: item.querySelector('img').alt,
          title: item.querySelector('.gallery-overlay span').textContent,
          category: item.querySelector('.gallery-overlay small').textContent
        });
      }
    });
  }
  updateFilteredImages();

  // Filter functionality
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      
      activeFilter = btn.getAttribute('data-filter');
      
      galleryItems.forEach(item => {
        const category = item.getAttribute('data-category');
        if (activeFilter === 'all' || category === activeFilter) {
          item.style.display = 'block';
          // Little entry animation
          item.style.animation = 'tabFadeIn 0.4s ease forwards';
        } else {
          item.style.display = 'none';
        }
      });
      
      updateFilteredImages();
    });
  });

  // Lightbox open
  galleryItems.forEach(item => {
    item.addEventListener('click', () => {
      const clickedImgSrc = item.querySelector('img').src;
      currentImageIndex = filteredImages.findIndex(img => img.src === clickedImgSrc);
      
      showLightbox();
    });
  });

  function showLightbox() {
    const imgData = filteredImages[currentImageIndex];
    if (!imgData) return;
    
    lightboxImg.src = imgData.src;
    lightboxImg.alt = imgData.alt;
    lightboxCaption.innerHTML = `${imgData.title} <br><small style="font-size: 0.8rem; font-weight: normal; opacity: 0.8;">${imgData.category}</small>`;
    
    lightbox.classList.add('active');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden'; // Stop background scrolling
  }

  function closeLightbox() {
    lightbox.classList.remove('active');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  function navigateLightbox(dir) {
    currentImageIndex += dir;
    if (currentImageIndex < 0) {
      currentImageIndex = filteredImages.length - 1;
    } else if (currentImageIndex >= filteredImages.length) {
      currentImageIndex = 0;
    }
    showLightbox();
  }

  lightboxClose.addEventListener('click', closeLightbox);
  lightboxPrev.addEventListener('click', () => navigateLightbox(-1));
  lightboxNext.addEventListener('click', () => navigateLightbox(1));
  
  // Close on backdrop click
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  // Keyboard navigation
  document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('active')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') navigateLightbox(-1);
    if (e.key === 'ArrowRight') navigateLightbox(1);
  });

  /* ==========================================================================
     TESTIMONIALS CAROUSEL
     ========================================================================== */
  const track = document.getElementById('testimonialsTrack');
  const slides = document.querySelectorAll('.testimonial-slide');
  const dots = document.querySelectorAll('.slider-dots .dot');
  const prevBtn = document.getElementById('sliderPrev');
  const nextBtn = document.getElementById('sliderNext');
  
  let currentSlideIndex = 0;
  let autoplayInterval;

  function updateCarousel() {
    track.style.transform = `translateX(-${currentSlideIndex * 100}%)`;
    
    dots.forEach(dot => dot.classList.remove('active'));
    dots[currentSlideIndex].classList.add('active');
  }

  function nextSlide() {
    currentSlideIndex = (currentSlideIndex + 1) % slides.length;
    updateCarousel();
  }

  function prevSlide() {
    currentSlideIndex = (currentSlideIndex - 1 + slides.length) % slides.length;
    updateCarousel();
  }

  // Click controls
  nextBtn.addEventListener('click', () => {
    nextSlide();
    resetAutoplay();
  });
  
  prevBtn.addEventListener('click', () => {
    prevSlide();
    resetAutoplay();
  });

  dots.forEach(dot => {
    dot.addEventListener('click', () => {
      currentSlideIndex = parseInt(dot.getAttribute('data-index'));
      updateCarousel();
      resetAutoplay();
    });
  });

  // Autoplay
  function startAutoplay() {
    autoplayInterval = setInterval(nextSlide, 5000);
  }

  function resetAutoplay() {
    clearInterval(autoplayInterval);
    startAutoplay();
  }

  startAutoplay();

  // Pause on hover
  track.addEventListener('mouseenter', () => clearInterval(autoplayInterval));
  track.addEventListener('mouseleave', startAutoplay);

  /* ==========================================================================
     FORM VALIDATION AND MOCK SUBMISSIONS
     ========================================================================== */
  
  // Secretaria Form
  const secretariaForm = document.getElementById('secretariaForm');
  const secFormFeedback = document.getElementById('secFormFeedback');

  secretariaForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const name = document.getElementById('secName').value;
    const phone = document.getElementById('secPhone').value;
    const email = document.getElementById('secEmail').value;
    const submitBtn = secretariaForm.querySelector('button[type="submit"]');
    
    if (!name || !phone || !email) {
      showFormFeedback(secFormFeedback, 'Por favor, preencha todos os campos obrigatórios.', 'error');
      return;
    }

    // Simulate loading state
    const originalText = submitBtn.textContent;
    submitBtn.textContent = 'Enviando solicitação...';
    submitBtn.disabled = true;

    setTimeout(() => {
      submitBtn.textContent = originalText;
      submitBtn.disabled = false;
      secretariaForm.reset();
      
      showFormFeedback(
        secFormFeedback, 
        `Obrigado, ${name.split(' ')[0]}! Sua solicitação de visita foi registrada. A secretaria enviará uma mensagem no número ${phone} em breve.`, 
        'success'
      );
    }, 1500);
  });

  // Contato Form → WhatsApp redirect
  const contatoForm    = document.getElementById('contatoForm');
  const conFormFeedback = document.getElementById('conFormFeedback');

  // School WhatsApp number (international format, no + or spaces)
  const SCHOOL_WHATSAPP = '5511354249224';

  contatoForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const name    = document.getElementById('conName').value.trim();
    const phone   = document.getElementById('conPhone').value.trim();
    const msg     = document.getElementById('conMsg').value.trim();
    const submitBtn = contatoForm.querySelector('button[type="submit"]');

    if (!name || !phone || !msg) {
      showFormFeedback(conFormFeedback, 'Por favor, preencha todos os campos.', 'error');
      return;
    }

    // Build the pre-filled WhatsApp message
    const text = encodeURIComponent(
      `Olá! Me chamo *${name}*.\n` +
      `Meu contato: ${phone}\n\n` +
      `Mensagem:\n${msg}`
    );

    const whatsappUrl = `https://wa.me/${SCHOOL_WHATSAPP}?text=${text}`;

    // Brief visual feedback then open WhatsApp
    submitBtn.disabled = true;
    submitBtn.style.opacity = '0.75';

    showFormFeedback(conFormFeedback, `Redirecionando para o WhatsApp... 📲`, 'success');

    setTimeout(() => {
      window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
      contatoForm.reset();
      submitBtn.disabled = false;
      submitBtn.style.opacity = '';
    }, 800);
  });

  function showFormFeedback(element, message, type) {
    element.textContent = message;
    element.className = `form-feedback ${type}`;
    
    // Auto-hide feedback after 8 seconds
    setTimeout(() => {
      element.style.display = 'none';
      element.className = 'form-feedback';
    }, 8000);
  }

  /* ==========================================================================
     INFORMATIVE POPUP MODALS (ESPAÇO ALUNOS)
     ========================================================================== */
  const infoModal = document.getElementById('infoModal');
  const modalTitle = document.getElementById('modalTitle');
  const modalBody = document.getElementById('modalBody');
  const modalCloseBtn = document.getElementById('modalCloseBtn');
  const modalConfirmBtn = document.getElementById('modalConfirmBtn');
  const openPortalBtn = document.getElementById('openPortalBtn');
  const mockActionBtns = document.querySelectorAll('.mock-btn');

  // Open helper
  function openModal(title, bodyHtml) {
    modalTitle.textContent = title;
    modalBody.innerHTML = bodyHtml;
    infoModal.classList.add('active');
    infoModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    infoModal.classList.remove('active');
    infoModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  modalCloseBtn.addEventListener('click', closeModal);
  modalConfirmBtn.addEventListener('click', closeModal);
  infoModal.addEventListener('click', (e) => {
    if (e.target === infoModal) closeModal();
  });

  // Modal contents data
  const modalData = {
    calendario: {
      title: 'Calendário Escolar Letivo',
      body: `
        <p>Abaixo estão as principais datas previstas para o atual ano letivo do <strong>Colégio Travessura</strong>:</p>
        <ul style="list-style: none; padding: 0;">
          <li style="margin-bottom: 10px; display: flex; align-items: center; gap: 8px;">
            <span style="background-color: var(--primary-blue); color: white; padding: 4px 10px; border-radius: 4px; font-size: 0.8rem; font-weight: bold;">02 FEV</span>
            <span>Início do 1º Semestre Letivo</span>
          </li>
          <li style="margin-bottom: 10px; display: flex; align-items: center; gap: 8px;">
            <span style="background-color: var(--primary-pink); color: white; padding: 4px 10px; border-radius: 4px; font-size: 0.8rem; font-weight: bold;">16-18 FEV</span>
            <span>Recesso de Carnaval</span>
          </li>
          <li style="margin-bottom: 10px; display: flex; align-items: center; gap: 8px;">
            <span style="background-color: var(--primary-blue); color: white; padding: 4px 10px; border-radius: 4px; font-size: 0.8rem; font-weight: bold;">08-12 MAI</span>
            <span>Semana do Acolhimento e Reunião de Pais</span>
          </li>
          <li style="margin-bottom: 10px; display: flex; align-items: center; gap: 8px;">
            <span style="background-color: var(--primary-pink); color: white; padding: 4px 10px; border-radius: 4px; font-size: 0.8rem; font-weight: bold;">30 JUN</span>
            <span>Término do 1º Semestre (Início das férias de Julho)</span>
          </li>
          <li style="margin-bottom: 10px; display: flex; align-items: center; gap: 8px;">
            <span style="background-color: var(--primary-blue); color: white; padding: 4px 10px; border-radius: 4px; font-size: 0.8rem; font-weight: bold;">27 JUL</span>
            <span>Retorno das Aulas (2º Semestre Letivo)</span>
          </li>
          <li style="margin-bottom: 10px; display: flex; align-items: center; gap: 8px;">
            <span style="background-color: var(--primary-pink); color: white; padding: 4px 10px; border-radius: 4px; font-size: 0.8rem; font-weight: bold;">10 OUT</span>
            <span>Mostra Cultural Travessura</span>
          </li>
          <li style="margin-bottom: 10px; display: flex; align-items: center; gap: 8px;">
            <span style="background-color: var(--primary-blue); color: white; padding: 4px 10px; border-radius: 4px; font-size: 0.8rem; font-weight: bold;">16 DEZ</span>
            <span>Encerramento do Ano Letivo e Festa de Formatura</span>
          </li>
        </ul>
        <div style="margin-top: 15px; text-align: center;">
          <a href="#" class="btn-secondary" style="font-size: 0.85rem;" onclick="event.preventDefault(); alert('Download do PDF simulado iniciado!')">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" style="margin-right: 5px;"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
            Baixar Calendário Completo (PDF)
          </a>
        </div>
      `
    },
    uniforme: {
      title: 'Fornecedores de Uniforme Oficial',
      body: `
        <p>Os uniformes do <strong>Colégio Travessura</strong> são obrigatórios para a Educação Infantil e Ensino Fundamental. Podem ser adquiridos nos fornecedores autorizados credenciados:</p>
        <div style="margin-top: 15px; border-bottom: 1px solid #eee; padding-bottom: 15px;">
          <h4 style="color: var(--primary-blue); font-size: 1rem; margin-bottom: 5px;">1. Malharia Belém e Confecções</h4>
          <p style="font-size: 0.85rem; color: var(--text-muted); margin-bottom: 4px;"><strong>Endereço:</strong> Rua Fernandes Vieira, 142 - Belém, SP</p>
          <p style="font-size: 0.85rem; color: var(--text-muted); margin-bottom: 4px;"><strong>Telefone:</strong> (11) 2694-8833</p>
          <p style="font-size: 0.85rem; color: var(--text-muted);">Atendimento de Segunda a Sábado.</p>
        </div>
        <div style="margin-top: 15px;">
          <h4 style="color: var(--primary-pink-hover); font-size: 1rem; margin-bottom: 5px;">2. Uniformes & Cia - Loja Autorizada</h4>
          <p style="font-size: 0.85rem; color: var(--text-muted); margin-bottom: 4px;"><strong>Endereço:</strong> Av. Celso Garcia, 1890 - Belém, SP</p>
          <p style="font-size: 0.85rem; color: var(--text-muted); margin-bottom: 4px;"><strong>WhatsApp:</strong> (11) 98844-3322</p>
          <p style="font-size: 0.85rem; color: var(--text-muted);">Opção de compra online com entrega direto na secretaria da escola.</p>
        </div>
      `
    },
    materiais: {
      title: 'Lista de Materiais por Ciclo',
      body: `
        <p>As listas de materiais escolares para o atual ano letivo estão disponíveis para download individual de acordo com o ciclo e o ano da criança:</p>
        <ul style="list-style: none; padding: 0; margin-top: 15px;">
          <li style="margin-bottom: 12px; display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid #eee; padding-bottom: 8px;">
            <div>
              <span style="font-weight: bold; color: var(--text-dark);">Berçário</span>
              <p style="font-size: 0.8rem; color: var(--text-muted); margin: 0;">Lista de higiene e estímulos básicos</p>
            </div>
            <a href="#" style="color: var(--primary-blue); font-size: 0.85rem; font-weight: bold;" onclick="event.preventDefault(); alert('Lista do Berçário simulada!')">Download (PDF)</a>
          </li>
          <li style="margin-bottom: 12px; display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid #eee; padding-bottom: 8px;">
            <div>
              <span style="font-weight: bold; color: var(--text-dark);">Educação Infantil (Mini-Grupo ao Infantil II)</span>
              <p style="font-size: 0.8rem; color: var(--text-muted); margin: 0;">Lista de materiais artísticos e lúdicos</p>
            </div>
            <a href="#" style="color: var(--primary-blue); font-size: 0.85rem; font-weight: bold;" onclick="event.preventDefault(); alert('Lista da Infantil simulada!')">Download (PDF)</a>
          </li>
          <li style="margin-bottom: 12px; display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid #eee; padding-bottom: 8px;">
            <div>
              <span style="font-weight: bold; color: var(--text-dark);">Ensino Fundamental (1º ao 5º Ano)</span>
              <p style="font-size: 0.8rem; color: var(--text-muted); margin: 0;">Lista de cadernos, livros didáticos e estojo</p>
            </div>
            <a href="#" style="color: var(--primary-blue); font-size: 0.85rem; font-weight: bold;" onclick="event.preventDefault(); alert('Lista do Fundamental simulada!')">Download (PDF)</a>
          </li>
        </ul>
      `
    },
    portal: {
      title: 'Portal do Aluno - Informativo',
      body: `
        <div style="text-align: center; padding: 10px 0;">
          <div style="background-color: var(--accent-purple-light); color: var(--accent-purple); width: 60px; height: 60px; border-radius: 50%; display: inline-flex; align-items: center; justify-content: center; margin-bottom: 15px;">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
          </div>
          <h4 style="margin-bottom: 10px; font-size: 1.1rem; color: var(--text-dark);">Acesso Seguro ao Portal do Aluno</h4>
          <p style="font-size: 0.9rem; color: var(--text-muted); margin-bottom: 15px; line-height: 1.5;">
            O portal escolar é restrito para pais e alunos regularmente matriculados no <strong>Colégio Travessura</strong>. Nele, você pode acessar boletins de notas, registro de frequência, circulares da diretoria e financeiro.
          </p>
          <div style="background-color: var(--bg-clean); border-radius: 8px; padding: 12px; font-size: 0.85rem; text-align: left; color: var(--text-dark); border-left: 4px solid var(--accent-purple); margin-bottom: 20px;">
            <strong>Acesso Inicial:</strong> O login (CPF do responsável) e a senha provisória são enviados para o e-mail cadastrado no momento da matrícula escolar.
          </div>
          <p style="font-size: 0.85rem; color: var(--text-muted);">
            Dúvidas ou problemas com acesso? Ligue para a secretaria no telefone <br><strong>(11) 3542-4922</strong> ou envie uma mensagem no WhatsApp.
          </p>
        </div>
      `
    }
  };

  // Button hooks
  mockActionBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const type = btn.getAttribute('data-modal');
      const data = modalData[type];
      if (data) {
        openModal(data.title, data.body);
      }
    });
  });

  openPortalBtn.addEventListener('click', () => {
    const data = modalData.portal;
    openModal(data.title, data.body);
  });

});
