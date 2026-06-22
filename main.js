// --- Initialize Smooth Scroll (Lenis) ---
const lenis = new Lenis({
  duration: 1.2,
  easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
  direction: 'vertical',
  gestureDirection: 'vertical',
  smooth: true,
  mouseMultiplier: 1,
  smoothTouch: false,
  touchMultiplier: 2,
  infinite: false,
});

// Connect Lenis to GSAP ScrollTrigger
lenis.on('scroll', ScrollTrigger.update);

gsap.ticker.add((time) => {
  lenis.raf(time * 1000);
});
gsap.ticker.lagSmoothing(0);

// --- Header Dynamic Scrolled State & Active Navigation Links ---
const header = document.getElementById('header');
const navLinks = document.querySelectorAll('header nav a');
const anchorSections = document.querySelectorAll('section[id]');

window.addEventListener('scroll', () => {
  // Scrolled state
  if (window.scrollY > 50) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }

  // Active Link Highlight
  let current = '';
  const scrollPos = window.scrollY + 120; // offset trigger
  
  anchorSections.forEach(section => {
    if (scrollPos >= section.offsetTop) {
      current = section.getAttribute('id');
    }
  });
  
  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === `#${current}`) {
      link.classList.add('active');
    }
  });
});

// --- Booking Modal Actions ---
const bookingModal = document.getElementById('booking-modal');
const openBookingBtns = document.querySelectorAll('.open-booking');
const closeBookingBtn = document.getElementById('close-booking');
const consultationForm = document.getElementById('consultation-form');

openBookingBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    bookingModal.classList.add('active');
    lenis.stop(); // Disable scroll
  });
});

const closeModal = () => {
  bookingModal.classList.remove('active');
  lenis.start(); // Enable scroll
};

closeBookingBtn.addEventListener('click', closeModal);
bookingModal.addEventListener('click', (e) => {
  if (e.target === bookingModal) {
    closeModal();
  }
});

consultationForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('booking-name').value;
  const phone = document.getElementById('booking-phone').value;
  
  alert(`Thank you, ${name}! We have received your consultation request. Our clinic desk will call you at ${phone} to confirm your appointment.`);
  closeModal();
  consultationForm.reset();
});

// --- GSAP Animations & Interactions ---
gsap.registerPlugin(ScrollTrigger);

// Page load entrance animations (failsafe execution check)
const initHeroEntrance = () => {
  const tl = gsap.timeline();
  
  // Hero text lines slide-up reveal (safe from formatting/wrapping bugs)
  tl.to('.hero-headline span i', {
    y: 0,
    duration: 1.4,
    ease: 'power4.out',
    stagger: 0.15
  });
  
  // Hero items fade-in
  tl.from('.hero-pills, .hero-subheadline, .hero .btn-primary, .hero-footer', {
    opacity: 0,
    y: 25,
    duration: 0.8,
    ease: 'power3.out',
    stagger: 0.08
  }, '-=0.8');
  
  // Hero main image scale-down entry
  tl.from('#hero-img', {
    scale: 1.25,
    duration: 1.8,
    ease: 'power4.out'
  }, '-=1.4');
};

if (document.readyState === 'loading') {
  window.addEventListener('DOMContentLoaded', initHeroEntrance);
} else {
  initHeroEntrance();
}

// Subtle Parallax & scale zoom-out on Hero Image
gsap.fromTo('#hero-img', 
  { yPercent: -15, scale: 1.15 },
  {
    yPercent: 15,
    scale: 1.0,
    ease: 'none',
    scrollTrigger: {
      trigger: '.hero',
      start: 'top top',
      end: 'bottom top',
      scrub: true
    }
  }
);

// General Parallax for Grid Images
document.querySelectorAll('.parallax-img').forEach(img => {
  gsap.to(img, {
    yPercent: 8,
    ease: 'none',
    scrollTrigger: {
      trigger: img.parentElement,
      start: 'top bottom',
      end: 'bottom top',
      scrub: true
    }
  });
});

// Mask Image Reveal Animation
document.querySelectorAll('.reveal-img').forEach(container => {
  gsap.from(container, {
    clipPath: 'inset(100% 0% 0% 0%)',
    duration: 1.4,
    ease: 'power4.out',
    scrollTrigger: {
      trigger: container,
      start: 'top 85%',
      toggleActions: 'play none none none'
    }
  });
});

// --- Horizontal Scroll & Drift Parallax for Treatments & Concerns (Desktop Only) ---
window.addEventListener('load', () => {
  // --- Treatments Elements ---
  const track = document.querySelector('.treatments-horizontal-track');
  const container = document.querySelector('.treatments-sticky-container');
  const element = document.querySelector('.treatments-sticky-element');
  
  if (track && container && element) {
    const setContainerHeight = () => {
      if (window.innerWidth > 1024) {
        const scrollDistance = track.scrollWidth - window.innerWidth;
        container.style.height = `${window.innerHeight + scrollDistance}px`;
      } else {
        container.style.height = 'auto';
      }
    };
    setContainerHeight();
    window.addEventListener('resize', setContainerHeight);
  }

  // --- Concerns Elements ---
  const concernsTrack = document.querySelector('.concerns-horizontal-track');
  const concernsContainer = document.querySelector('.concerns-sticky-container');
  const concernsElement = document.querySelector('.concerns-sticky-element');

  if (concernsTrack && concernsContainer && concernsElement) {
    const setConcernsHeight = () => {
      if (window.innerWidth > 1024) {
        const scrollDistance = concernsTrack.scrollWidth - window.innerWidth;
        concernsContainer.style.height = `${window.innerHeight + scrollDistance}px`;
      } else {
        concernsContainer.style.height = 'auto';
      }
    };
    setConcernsHeight();
    window.addEventListener('resize', setConcernsHeight);
  }

  // --- ScrollTrigger MatchMedia Setup ---
  let mm = gsap.matchMedia();

  mm.add("(min-width: 1025px)", () => {
    // 1. Treatments horizontal scroll
    if (track && container && element) {
      const scrollTween = gsap.to(track, {
        x: () => -(track.scrollWidth - window.innerWidth),
        ease: 'none',
        scrollTrigger: {
          trigger: container,
          start: 'top top',
          end: 'bottom bottom',
          scrub: true,
          pin: element,
          invalidateOnRefresh: true
        }
      });

      // Drift parallax
      document.querySelectorAll('.treatment-card').forEach(card => {
        const img = card.querySelector('.parallax-img-horizontal');
        if (img) {
          gsap.fromTo(img, 
            { xPercent: -15 },
            { 
              xPercent: 15,
              ease: 'none',
              scrollTrigger: {
                trigger: card,
                containerAnimation: scrollTween,
                start: 'left right',
                end: 'right left',
                scrub: true
              }
            }
          );
        }
      });

      // Hover scale micro-interactions for treatment cards
      document.querySelectorAll('.treatment-card').forEach(card => {
        const img = card.querySelector('.parallax-img-horizontal');
        if (img) {
          card.addEventListener('mouseenter', () => {
            gsap.to(img, { scale: 1.1, duration: 0.8, ease: 'power2.out' });
          });
          card.addEventListener('mouseleave', () => {
            gsap.to(img, { scale: 1.0, duration: 0.8, ease: 'power2.out' });
          });
        }
      });
    }

    // 2. Concerns horizontal scroll
    if (concernsTrack && concernsContainer && concernsElement) {
      gsap.to(concernsTrack, {
        x: () => -(concernsTrack.scrollWidth - window.innerWidth),
        ease: 'none',
        scrollTrigger: {
          trigger: concernsContainer,
          start: 'top top',
          end: 'bottom bottom',
          scrub: true,
          pin: concernsElement,
          invalidateOnRefresh: true
        }
      });

      // Concerns progress bar horizontal link
      gsap.to('.concerns-progress-bar', {
        scaleX: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: concernsContainer,
          start: 'top top',
          end: 'bottom bottom',
          scrub: true
        }
      });
    }
  });

  // Doctor narrative text reveal
  gsap.from('.doctor-info .section-subtitle, .doctor-quote, .doctor-bio p, .doctor-details-grid', {
    opacity: 0,
    y: 20,
    duration: 1.2,
    ease: 'power3.out',
    stagger: 0.15,
    scrollTrigger: {
      trigger: '.doctor-grid',
      start: 'top 80%',
      once: true
    }
  });

  // Count-up numbers function for trust metrics
  document.querySelectorAll('.count-up').forEach(counter => {
    const target = parseFloat(counter.getAttribute('data-value'));
    const decimals = parseInt(counter.getAttribute('data-decimals')) || 0;
    const obj = { val: 0 };
    
    gsap.to(obj, {
      val: target,
      duration: 2.0,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: counter,
        start: 'top 95%',
        once: true
      },
      onUpdate: () => {
        counter.innerText = obj.val.toFixed(decimals);
      }
    });
  });

  // Global window resize trigger refresh
  window.addEventListener('resize', () => {
    ScrollTrigger.refresh();
  });

  // Refresh ScrollTrigger to ensure all dimensions are correct
  ScrollTrigger.refresh();
});

// --- Before / After Interactive Slider ---
const baSlider = document.getElementById('ba-slider');
if (baSlider) {
  let isDragging = false;
  
  const updateSlider = (clientX) => {
    const rect = baSlider.getBoundingClientRect();
    const x = clientX - rect.left;
    let percentage = (x / rect.width) * 100;
    
    // Bounds check
    if (percentage < 0) percentage = 0;
    if (percentage > 100) percentage = 100;
    
    baSlider.style.setProperty('--position', percentage);
  };
  
  baSlider.addEventListener('mousedown', (e) => {
    isDragging = true;
    updateSlider(e.clientX);
  });
  
  window.addEventListener('mousemove', (e) => {
    if (!isDragging) return;
    updateSlider(e.clientX);
  });
  
  window.addEventListener('mouseup', () => {
    isDragging = false;
  });
  
  // Touch event support
  baSlider.addEventListener('touchstart', (e) => {
    isDragging = true;
    updateSlider(e.touches[0].clientX);
  });
  
  window.addEventListener('touchmove', (e) => {
    if (!isDragging) return;
    updateSlider(e.touches[0].clientX);
  });
  
  window.addEventListener('touchend', () => {
    isDragging = false;
  });
}

// --- Reviews Testimonial Carousel ---
const slides = document.querySelectorAll('.review-slide');
const prevBtn = document.getElementById('prev-review');
const nextBtn = document.getElementById('next-review');
let activeSlide = 0;

if (slides.length > 0) {
  const changeSlide = (index) => {
    slides.forEach((slide, i) => {
      if (i === index) {
        slide.classList.add('active');
      } else {
        slide.classList.remove('active');
      }
    });
  };
  
  nextBtn.addEventListener('click', () => {
    activeSlide = (activeSlide + 1) % slides.length;
    changeSlide(activeSlide);
  });
  
  prevBtn.addEventListener('click', () => {
    activeSlide = (activeSlide - 1 + slides.length) % slides.length;
    changeSlide(activeSlide);
  });
}

// --- Why Us Accordion Toggle ---
const accHeaders = document.querySelectorAll('.why-acc-header');
accHeaders.forEach(header => {
  header.addEventListener('click', () => {
    const item = header.parentElement;
    const body = item.querySelector('.why-acc-body');
    const isActive = item.classList.contains('active');
    
    // Close other panels
    document.querySelectorAll('.why-acc-item').forEach(accItem => {
      accItem.classList.remove('active');
      accItem.querySelector('.why-acc-body').style.height = '0';
    });
    
    // Toggle current
    if (!isActive) {
      item.classList.add('active');
      body.style.height = body.scrollHeight + 'px';
    }
  });
});
