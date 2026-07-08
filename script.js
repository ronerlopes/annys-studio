(function () {
  'use strict';

  var header = document.getElementById('header');
  var menuBtn = document.getElementById('menuBtn');
  var mainNav = document.getElementById('mainNav');
  var scrollThreshold = 50;

  window.addEventListener('scroll', function () {
    if (window.scrollY > scrollThreshold) {
      header.classList.add('header--scrolled');
    } else {
      header.classList.remove('header--scrolled');
    }
  });

  menuBtn.addEventListener('click', function () {
    var isOpen = mainNav.classList.toggle('header__nav--open');
    menuBtn.classList.toggle('active');
    menuBtn.setAttribute('aria-expanded', isOpen);
  });

  var navLinks = mainNav.querySelectorAll('.header__nav-link');
  navLinks.forEach(function (link) {
    link.addEventListener('click', function () {
      mainNav.classList.remove('header__nav--open');
      menuBtn.classList.remove('active');
      menuBtn.setAttribute('aria-expanded', 'false');
    });
  });

  var track = document.getElementById('testimonialsTrack');
  var dots = document.querySelectorAll('.testimonials__dot');
  var prevBtn = document.getElementById('prevTestimonial');
  var nextBtn = document.getElementById('nextTestimonial');
  var slides = track.querySelectorAll('.testimonial-card');
  var current = 0;
  var total = slides.length;
  var autoSlide;

  function goTo(index) {
    if (index < 0) index = total - 1;
    if (index >= total) index = 0;
    current = index;
    track.style.transform = 'translateX(-' + (current * 100) + '%)';

    dots.forEach(function (dot, i) {
      var isActive = i === current;
      dot.classList.toggle('testimonials__dot--active', isActive);
      dot.setAttribute('aria-selected', isActive);
    });

    slides.forEach(function (slide, i) {
      slide.setAttribute('aria-hidden', i !== current);
    });
  }

  dots.forEach(function (dot) {
    dot.addEventListener('click', function () {
      goTo(parseInt(dot.dataset.index));
      resetAutoSlide();
    });
  });

  prevBtn.addEventListener('click', function () {
    goTo(current - 1);
    resetAutoSlide();
  });

  nextBtn.addEventListener('click', function () {
    goTo(current + 1);
    resetAutoSlide();
  });

  function startAutoSlide() {
    autoSlide = setInterval(function () {
      goTo(current + 1);
    }, 5000);
  }

  function resetAutoSlide() {
    clearInterval(autoSlide);
    startAutoSlide();
  }

  goTo(0);
  startAutoSlide();

  var faqItems = document.querySelectorAll('.faq__item');
  faqItems.forEach(function (item) {
    item.addEventListener('click', function () {
      faqItems.forEach(function (other) {
        if (other !== item && other.hasAttribute('open')) {
          other.removeAttribute('open');
        }
      });
    });
  });

  var animateCounters = function () {
    var counters = document.querySelectorAll('.hero__stat-number');
    counters.forEach(function (counter) {
      var target = parseInt(counter.dataset.count);
      var currentVal = 0;
      var increment = Math.ceil(target / 60);
      var timer = setInterval(function () {
        currentVal += increment;
        if (currentVal >= target) {
          currentVal = target;
          clearInterval(timer);
        }
        counter.textContent = target >= 1000
          ? (currentVal / 1000).toFixed(0) + '+'
          : currentVal + (counter.dataset.count === '97' ? '%' : '+');
      }, 30);
    });
  };

  var heroSection = document.querySelector('.hero');
  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        animateCounters();
        observer.disconnect();
      }
    });
  }, { threshold: 0.5 });

  if (heroSection) {
    var counters = document.querySelectorAll('.hero__stat-number');
    counters.forEach(function (c) { c.textContent = '0'; });
    observer.observe(heroSection);
  }

  var lightbox = document.createElement('div');
  lightbox.className = 'lightbox';
  lightbox.setAttribute('role', 'dialog');
  lightbox.setAttribute('aria-label', 'Visualização ampliada da imagem');
  lightbox.innerHTML =
    '<button class="lightbox__close" aria-label="Fechar">&times;</button>' +
    '<button class="lightbox__nav lightbox__nav--prev" aria-label="Anterior">&#8249;</button>' +
    '<button class="lightbox__nav lightbox__nav--next" aria-label="Próximo">&#8250;</button>' +
    '<div class="lightbox__content"><img class="lightbox__img" src="" alt=""></div>' +
    '<p class="lightbox__caption"></p>';
  document.body.appendChild(lightbox);

  var lightboxImg = lightbox.querySelector('.lightbox__img');
  var lightboxCaption = lightbox.querySelector('.lightbox__caption');
  var lightboxClose = lightbox.querySelector('.lightbox__close');
  var lightboxPrev = lightbox.querySelector('.lightbox__nav--prev');
  var lightboxNext = lightbox.querySelector('.lightbox__nav--next');
  var galleryImages = document.querySelectorAll('.gallery__item img');
  var currentIndex = 0;

  function openLightbox(index) {
    var imgs = Array.from(galleryImages);
    if (index < 0 || index >= imgs.length) return;
    currentIndex = index;
    var img = imgs[currentIndex];
    lightboxImg.src = img.src;
    lightboxImg.alt = img.alt;
    var figcaption = img.closest('.gallery__item').querySelector('figcaption');
    lightboxCaption.textContent = figcaption ? figcaption.textContent : '';
    lightbox.classList.add('lightbox--open');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    lightbox.classList.remove('lightbox--open');
    document.body.style.overflow = '';
  }

  function prevImage() {
    openLightbox(currentIndex - 1);
  }

  function nextImage() {
    openLightbox(currentIndex + 1);
  }

  galleryImages.forEach(function (img, i) {
    img.addEventListener('click', function () {
      openLightbox(i);
    });
    img.setAttribute('role', 'button');
    img.setAttribute('tabindex', '0');
  });

  lightboxClose.addEventListener('click', closeLightbox);
  lightboxPrev.addEventListener('click', prevImage);
  lightboxNext.addEventListener('click', nextImage);

  lightbox.addEventListener('click', function (e) {
    if (e.target === lightbox) closeLightbox();
  });

  document.addEventListener('keydown', function (e) {
    if (!lightbox.classList.contains('lightbox--open')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') prevImage();
    if (e.key === 'ArrowRight') nextImage();
  });
})();
