
/*
  MAYANK MAJUMDAR — PORTFOLIO JAVASCRIPT
*/

// PERSONAL DETAILS

const CONTACT_EMAIL = 'officialmayank269@gmail.com';
const CONTACT_PHONE = '+91 8349877510';
const CONTACT_PHONE_DIGITS = '918349877510';

const GMAIL_COMPOSE_URL =
  'https://mail.google.com/mail/?view=cm&fs=1&to=officialmayank269%40gmail.com&su=Portfolio%20Enquiry&body=Hello%20Mayank%2C';

// INTRO ANIMATION

const introOverlay = document.querySelector('.intro-overlay');
const introName = document.querySelector('.intro-name-text');
const prefersReducedMotion = window.matchMedia(
  '(prefers-reduced-motion: reduce)'
).matches;

if (introOverlay && introName) {
  let shouldShowIntro = true;

  try {
    shouldShowIntro =
      window.sessionStorage.getItem('mayankxsec-intro-shown') !== 'true';

    if (shouldShowIntro) {
      window.sessionStorage.setItem('mayankxsec-intro-shown', 'true');
    }
  } catch (error) {
    console.warn(
      'Unable to save the welcome animation state for this tab.',
      error
    );
  }

  if (prefersReducedMotion || !shouldShowIntro) {
    introOverlay.remove();
  } else {
    const fullName = "Welcome to Mayank's Advanced Web Page";
    let visibleCharacters = 0;

    document.body.classList.add('intro-is-active');

    function typeIntroName() {
      visibleCharacters += 1;
      introName.textContent = fullName.slice(0, visibleCharacters);

      if (visibleCharacters < fullName.length) {
        window.setTimeout(typeIntroName, 60);
        return;
      }

      window.setTimeout(() => {
        introOverlay.classList.add('is-leaving');
        window.setTimeout(() => {
          introOverlay.remove();
          document.body.classList.remove('intro-is-active');
        }, 1100);
      }, 450);
    }

    window.setTimeout(typeIntroName, 950);
  }
}


// 1. MOBILE NAVIGATION

const menuToggle = document.querySelector('.menu-toggle');
const mainNav = document.querySelector('.main-nav');
const navLinks = document.querySelectorAll('.nav-link');

function closeMenu() {
  if (!menuToggle || !mainNav) return;

  menuToggle.setAttribute('aria-expanded', 'false');
  menuToggle.setAttribute('aria-label', 'Open navigation');
  mainNav.classList.remove('open');
}

if (menuToggle && mainNav) {

  menuToggle.addEventListener('click', () => {

    const isOpen =
      menuToggle.getAttribute('aria-expanded') === 'true';

    menuToggle.setAttribute(
      'aria-expanded',
      String(!isOpen)
    );

    menuToggle.setAttribute(
      'aria-label',
      isOpen ? 'Open navigation' : 'Close navigation'
    );

    mainNav.classList.toggle('open', !isOpen);
  });

  navLinks.forEach(link => {
    link.addEventListener('click', closeMenu);
  });

  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') closeMenu();
  });

  document.addEventListener('click', event => {
    if (
      !mainNav.contains(event.target) &&
      !menuToggle.contains(event.target)
    ) {
      closeMenu();
    }
  });
}

// WHATSAPP NUMBER PICKER

const whatsappPicker = document.querySelector('.whatsapp-picker');
const whatsappToggle = document.querySelector('.whatsapp-link');
const whatsappMenu = document.querySelector('.whatsapp-menu');

function closeWhatsAppMenu(returnFocus = false) {
  if (!whatsappToggle || !whatsappMenu) return;

  whatsappToggle.setAttribute('aria-expanded', 'false');
  whatsappMenu.hidden = true;

  if (returnFocus) whatsappToggle.focus();
}

if (whatsappPicker && whatsappToggle && whatsappMenu) {
  whatsappToggle.addEventListener('click', () => {
    const isOpen = whatsappToggle.getAttribute('aria-expanded') === 'true';
    whatsappToggle.setAttribute('aria-expanded', String(!isOpen));
    whatsappMenu.hidden = isOpen;

    if (!isOpen) {
      whatsappMenu.querySelector('a')?.focus();
    }
  });

  whatsappMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => closeWhatsAppMenu(true));
  });

  document.addEventListener('keydown', event => {
    if (
      event.key === 'Escape' &&
      whatsappToggle.getAttribute('aria-expanded') === 'true'
    ) {
      closeWhatsAppMenu(true);
    }
  });

  document.addEventListener('click', event => {
    if (!whatsappPicker.contains(event.target)) {
      closeWhatsAppMenu();
    }
  });
}


// 2. HEADER SCROLL EFFECT

const siteHeader = document.querySelector('.site-header');
const backToTop = document.querySelector('.back-to-top');

const sections = document.querySelectorAll('main section[id]');

function handleScroll() {

  const scrollY = window.scrollY;

  siteHeader?.classList.toggle(
    'scrolled',
    scrollY > 24
  );

  backToTop?.classList.toggle(
    'visible',
    scrollY > 550
  );

  let currentSection = 'home';

  sections.forEach(section => {
    if (scrollY >= section.offsetTop - 170) {
      currentSection = section.id;
    }
  });

  navLinks.forEach(link => {

    const active =
      link.getAttribute('href') === `#${currentSection}`;

    link.classList.toggle('active', active);
  });
}

window.addEventListener('scroll', handleScroll, {
  passive: true
});

handleScroll();


// HERO ROLE TYPEWRITER

const heroTypingRole = document.querySelector('.hero-typing-role');
const heroTypingPrefix = document.querySelector('.hero-typing-prefix');
const heroRoles = [
  'Ethical Hacker',
  'Problem Solver',
  'Secure Developer',
  'Full Stack Developer'
];

if (heroTypingRole && heroTypingPrefix) {
  const initialRoleIndex = heroRoles.indexOf(heroTypingRole.textContent.trim());
  let roleIndex = initialRoleIndex >= 0 ? initialRoleIndex : 0;
  let isDeleting = false;

  heroTypingRole.textContent = heroRoles[roleIndex];
  heroTypingPrefix.textContent = roleIndex === 0 ? "I'm an " : "I'm a ";

  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    function updateHeroRole() {
      const currentText = heroTypingRole.textContent || '';
      const currentRole = heroRoles[roleIndex];

      if (!isDeleting && currentText === currentRole) {
        isDeleting = true;
        window.setTimeout(updateHeroRole, 1600);
        return;
      }

      if (isDeleting && currentText.length === 0) {
        isDeleting = false;
        roleIndex = (roleIndex + 1) % heroRoles.length;
        heroTypingPrefix.textContent = roleIndex === 0 ? "I'm an " : "I'm a ";
      }

      const nextRole = heroRoles[roleIndex];
      heroTypingRole.textContent = isDeleting
        ? nextRole.slice(0, currentText.length - 1)
        : nextRole.slice(0, currentText.length + 1);

      window.setTimeout(updateHeroRole, isDeleting ? 45 : 85);
    }

    window.setTimeout(updateHeroRole, 1800);
  }
}


// 3. SCROLL REVEAL ANIMATION

const revealElements = document.querySelectorAll('.reveal');

if ('IntersectionObserver' in window) {

  const revealObserver = new IntersectionObserver(
    (entries, observer) => {

      entries.forEach(entry => {

        if (entry.isIntersecting) {

          entry.target.classList.add('is-visible');

          observer.unobserve(entry.target);
        }
      });

    },
    {
      threshold: 0.12,
      rootMargin: '0px 0px -35px 0px'
    }
  );

  revealElements.forEach(element => {
    revealObserver.observe(element);
  });

} else {

  revealElements.forEach(element => {
    element.classList.add('is-visible');
  });
}


// 4. PROJECT FILTER SYSTEM

const filterButtons =
  document.querySelectorAll('.filter-button');

const projectCards =
  document.querySelectorAll('.project-card');

projectCards.forEach((card, index) => {
  card.style.setProperty(
    '--project-reveal-delay',
    `${index * 180}ms`
  );

  card.addEventListener('transitionend', event => {
    if (
      event.target === card &&
      event.propertyName === 'transform' &&
      card.classList.contains('is-visible')
    ) {
      card.style.removeProperty('--project-reveal-delay');
    }
  });
});

filterButtons.forEach(button => {

  button.addEventListener('click', () => {

    const selectedFilter = button.dataset.filter || 'all';

    // Update active filter

    filterButtons.forEach(item => {

      const isActive = item === button;

      item.classList.toggle('active', isActive);

      item.setAttribute(
        'aria-pressed',
        String(isActive)
      );
    });

    // Show matching projects

    projectCards.forEach(card => {

      const matches =
        selectedFilter === 'all' ||
        card.dataset.category === selectedFilter;

      card.classList.toggle('is-hidden', !matches);
    });

  });

});

// PHOTO GALLERY

const galleryGrid = document.querySelector('#galleryGrid');
const galleryCount = document.querySelector('#galleryCount');
const galleryFilters = document.querySelectorAll('.gallery-filter');
const galleryPreviewDialog =
  document.querySelector('#galleryPreviewDialog');
const galleryPreviewTitle =
  document.querySelector('#galleryPreviewTitle');
const galleryPreviewImage =
  document.querySelector('#galleryPreviewImage');
const galleryPreviewDownload =
  document.querySelector('#galleryPreviewDownload');
const galleryPreviewClose =
  document.querySelector('#galleryPreviewClose');
const galleryZoomOut =
  document.querySelector('#galleryZoomOut');
const galleryZoomReset =
  document.querySelector('#galleryZoomReset');
const galleryZoomIn =
  document.querySelector('#galleryZoomIn');
const galleryZoomLevel =
  document.querySelector('#galleryZoomLevel');

let galleryZoom = 1;

function updateGalleryZoom() {
  if (
    !galleryPreviewImage ||
    !galleryZoomOut ||
    !galleryZoomIn ||
    !galleryZoomLevel
  ) return;

  const zoomPercent = Math.round(galleryZoom * 100);
  galleryPreviewImage.style.width = `${zoomPercent}%`;
  galleryPreviewImage.style.height = `${zoomPercent}%`;
  galleryZoomLevel.textContent = `${zoomPercent}%`;
  galleryZoomOut.disabled = galleryZoom <= 0.5;
  galleryZoomIn.disabled = galleryZoom >= 3;
}

function openGalleryPhoto(image, title) {
  if (
    !galleryPreviewDialog ||
    !galleryPreviewTitle ||
    !galleryPreviewImage ||
    !galleryPreviewDownload
  ) return;

  const source = image.currentSrc || image.src;
  galleryZoom = 1;
  galleryPreviewTitle.textContent = title;
  galleryPreviewImage.src = source;
  galleryPreviewImage.alt = image.alt;
  galleryPreviewDownload.href = source;
  galleryPreviewDownload.download =
    source.split('/').pop() || 'gallery-photo.jpg';
  updateGalleryZoom();
  galleryPreviewDialog.showModal();
}

galleryPreviewClose?.addEventListener('click', () => {
  galleryPreviewDialog?.close();
});

galleryPreviewDialog?.addEventListener('click', event => {
  if (event.target === galleryPreviewDialog) {
    galleryPreviewDialog.close();
  }
});

galleryPreviewDialog?.addEventListener('close', () => {
  galleryPreviewImage?.removeAttribute('src');
});

galleryZoomOut?.addEventListener('click', () => {
  galleryZoom = Math.max(0.5, galleryZoom - 0.25);
  updateGalleryZoom();
});

galleryZoomReset?.addEventListener('click', () => {
  galleryZoom = 1;
  updateGalleryZoom();
});

galleryZoomIn?.addEventListener('click', () => {
  galleryZoom = Math.min(3, galleryZoom + 0.25);
  updateGalleryZoom();
});

const galleryCategories = [
  {
    id: 'portraits',
    title: 'Portraits',
    description: 'Portrait of Mayank Majumdar',
    folder: 'portraits',
    prefix: 'portrait',
    count: 15
  },
  {
    id: 'campuslife',
    title: 'Campus life',
    description: 'Campus life at Presidency University, Bengaluru',
    folder: 'campuslife',
    prefix: 'campuslife',
    count: 4
  },
  {
    id: 'creativity',
    title: 'Creative',
    description: 'Creative photography by Mayank Majumdar',
    folder: 'creativity',
    prefix: 'creativity',
    count: 12
  }
];

if (galleryGrid && galleryCount) {
  const galleryCards = [];

  galleryCategories.forEach(category => {
    for (let index = 1; index <= category.count; index += 1) {
      const photoNumber = String(index).padStart(2, '0');
      const figure = document.createElement('figure');
      const previewButton = document.createElement('button');
      const image = document.createElement('img');
      const caption = document.createElement('figcaption');
      const categoryLabel = document.createElement('span');
      const photoLabel = document.createElement('strong');

      figure.className = 'gallery-card';
      figure.dataset.galleryCategory = category.id;
      previewButton.className = 'gallery-photo-trigger';
      previewButton.type = 'button';
      previewButton.setAttribute(
        'aria-label',
        `Preview ${category.title} photo ${photoNumber}`
      );
      image.src = `${category.folder}/${category.prefix}-${photoNumber}.jpg`;
      image.alt = `${category.description} photo ${index}`;
      image.loading = 'lazy';
      image.decoding = 'async';
      previewButton.append(image);
      previewButton.addEventListener('click', () => {
        openGalleryPhoto(image, `${category.title} — Photo ${photoNumber}`);
      });
      caption.className = 'gallery-card-caption';
      categoryLabel.textContent = category.title;
      photoLabel.textContent = `Photo ${photoNumber}`;
      caption.append(categoryLabel, photoLabel);
      figure.append(previewButton, caption);
      galleryGrid.append(figure);
      galleryCards.push(figure);
    }
  });

  function filterGallery(selectedCategory) {
    let visibleCount = 0;

    galleryCards.forEach(card => {
      const matches =
        selectedCategory === 'all' ||
        card.dataset.galleryCategory === selectedCategory;
      card.hidden = !matches;
      if (matches) visibleCount += 1;
    });

    galleryCount.textContent = `${visibleCount} photos`;
  }

  galleryFilters.forEach(button => {
    button.addEventListener('click', () => {
      galleryFilters.forEach(filter => {
        const isActive = filter === button;
        filter.classList.toggle('is-active', isActive);
        filter.setAttribute('aria-pressed', String(isActive));
      });

      filterGallery(button.dataset.galleryFilter || 'all');
    });
  });

  filterGallery('all');
}

// 5. SKILL PROFICIENCY CHART

const skillCards =
  document.querySelectorAll('.skill-card');

const skillChartGrid =
  document.querySelector('#skillChartGrid');

const skillsSection =
  document.querySelector('#skills');

if (skillsSection) {
  const reduceMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches;

  skillsSection.querySelectorAll('.progress > span').forEach((fill, index) => {
    fill.style.setProperty(
      '--skill-delay',
      `${Math.min(index, 14) * 35}ms`
    );
  });

  if (reduceMotion || !('IntersectionObserver' in window)) {
    skillsSection.classList.add('skills-animated');
  } else {
    skillsSection.classList.add('skills-animating');

    const skillAnimationObserver = new IntersectionObserver(
      (entries, observer) => {
        if (entries.some(entry => entry.isIntersecting)) {
          requestAnimationFrame(() => {
            skillsSection.classList.add('skills-animated');
          });
          observer.disconnect();
        }
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -12% 0px'
      }
    );

    skillAnimationObserver.observe(skillsSection);
  }
}

if (skillChartGrid && skillCards.length > 0) {

  const chartScale = document.createElement('div');
  chartScale.className = 'skill-chart-scale';
  chartScale.setAttribute('aria-hidden', 'true');
  ['0%', '50%', '100%'].forEach((value) => {
    const tickLabel = document.createElement('span');
    tickLabel.textContent = value;
    chartScale.appendChild(tickLabel);
  });
  skillChartGrid.before(chartScale);

  const chartItems = Array.from(skillCards, (card, index) => {
    const name = card.dataset.name || '';
    const value = Number(card.dataset.value);
    const chartItem = document.createElement('button');
    const label = document.createElement('span');
    const percentage = document.createElement('span');
    const line = document.createElement('span');
    const fill = document.createElement('span');
    const point = document.createElement('span');

    chartItem.type = 'button';
    chartItem.className = 'skill-chart-item';
    chartItem.setAttribute('aria-pressed', String(index === 0));
    chartItem.setAttribute('aria-label', `${name}: ${value}%`);
    label.textContent = name;
    percentage.className = 'skill-chart-value';
    percentage.textContent = `${value}%`;
    line.className = 'skill-chart-line';
    line.setAttribute('aria-hidden', 'true');
    fill.className = 'skill-chart-line-fill';
    point.className = 'skill-chart-line-point';
    fill.style.setProperty('--level', `${value}%`);
    fill.style.setProperty(
      '--skill-delay',
      `${Math.min(index, 14) * 35}ms`
    );
    point.style.setProperty('--level', `${value}%`);
    point.style.setProperty(
      '--skill-delay',
      `${Math.min(index, 14) * 35}ms`
    );

    line.append(fill, point);
    chartItem.append(label, percentage, line);
    skillChartGrid.append(chartItem);

    return chartItem;
  });

  function selectSkill(selectedIndex) {
    skillCards.forEach((card, index) => {
      const isSelected = index === selectedIndex;
      card.classList.toggle('active', isSelected);
      card.setAttribute('aria-pressed', String(isSelected));
      chartItems[index].classList.toggle('active', isSelected);
      chartItems[index].setAttribute('aria-pressed', String(isSelected));
    });
  }

  skillCards.forEach((card, index) => {
    card.addEventListener('click', () => selectSkill(index));
  });

  chartItems.forEach((item, index) => {
    item.addEventListener('click', () => selectSkill(index));
  });

  selectSkill(0);
}


// 6. FAQ ACCORDION

const faqItems = document.querySelectorAll('.faq-item');

faqItems.forEach(item => {

  item.addEventListener('toggle', () => {

    if (!item.open) return;

    faqItems.forEach(otherItem => {

      if (otherItem !== item) {
        otherItem.open = false;
      }

    });

  });

});


// 7. CONTACT DETAILS

const emailText =
  document.querySelector('[data-email-text]');

const emailLink =
  document.querySelector('[data-email-link]');

const phoneLink =
  document.querySelector('[data-phone-link]');

const whatsappCta =
  document.querySelector('.whatsapp-cta');

const copyEmailButton =
  document.querySelector('[data-copy-email]');

const copyPhoneButton =
  document.querySelector('[data-copy-phone]');

const toast = document.querySelector('.toast');

let toastTimer;


// Set email address

if (emailText) {
  emailText.textContent = CONTACT_EMAIL;
  emailText.href = `mailto:${CONTACT_EMAIL}`;
}

// Set Gmail link

if (emailLink) {
  emailLink.href = GMAIL_COMPOSE_URL;
}

// Set WhatsApp link

if (phoneLink) {
  phoneLink.textContent = CONTACT_PHONE;

  phoneLink.href =
    `https://wa.me/${CONTACT_PHONE_DIGITS}`;
}

if (whatsappCta) {
  whatsappCta.href =
    `https://wa.me/${CONTACT_PHONE_DIGITS}`;
}


// 8. TOAST NOTIFICATION

function showToast(message) {

  if (!toast) return;

  toast.textContent = message;

  toast.classList.add('show');

  window.clearTimeout(toastTimer);

  toastTimer = window.setTimeout(() => {
    toast.classList.remove('show');
  }, 2400);
}


// 8. COPY TO CLIPBOARD

async function copyToClipboard(value, successMessage) {

  try {

    if (!navigator.clipboard || !window.isSecureContext) {
      throw new Error('Clipboard unavailable');
    }

    await navigator.clipboard.writeText(value);

    showToast(successMessage);

  } catch (error) {

    showToast(`${value} — select and copy manually.`);

  }
}


// Copy email

copyEmailButton?.addEventListener('click', () => {

  copyToClipboard(
    CONTACT_EMAIL,
    'Email address copied!'
  );

});


// Copy phone number

copyPhoneButton?.addEventListener('click', () => {

  copyToClipboard(
    CONTACT_PHONE,
    'Phone number copied!'
  );

});


// 9. AUTOMATIC COPYRIGHT YEAR

const yearElement = document.querySelector('[data-year]');

if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}

// 10. CERTIFICATE PREVIEW

const certificateDialog =
  document.querySelector('.certificate-dialog');
const certificateDialogTitle =
  document.querySelector('#certificate-dialog-title');
const certificateDialogPreview =
  document.querySelector('.certificate-dialog-preview');
const certificateDialogDownload =
  document.querySelector('.certificate-dialog-download');
const certificateDialogClose =
  document.querySelector('.certificate-dialog-close');

document.querySelectorAll('.certificate-zoom-trigger').forEach(button => {
  button.addEventListener('click', () => {
    if (
      !certificateDialog ||
      !certificateDialogTitle ||
      !certificateDialogPreview ||
      !certificateDialogDownload
    ) return;

    const source = button.dataset.certificateSrc;
    const preview = button.dataset.certificatePreview;
    const title = button.dataset.certificateTitle;

    if (!source || !preview || !title) return;

    certificateDialogTitle.textContent = title;
    certificateDialogPreview.src = preview;
    certificateDialogPreview.alt = `Enlarged preview of ${title}`;
    certificateDialogDownload.href = source;
    certificateDialog.showModal();
  });
});

certificateDialogClose?.addEventListener('click', () => {
  certificateDialog?.close();
});

certificateDialog?.addEventListener('click', event => {
  if (event.target === certificateDialog) {
    certificateDialog.close();
  }
});

certificateDialog?.addEventListener('close', () => {
  if (certificateDialogPreview) certificateDialogPreview.removeAttribute('src');
});

// 11. FEATURED EVENT PHOTO PREVIEW

const eventPhotoDialog =
  document.querySelector('#eventPhotoDialog');
const eventPhotoTitle =
  document.querySelector('#eventPhotoTitle');
const eventPhotoPreview =
  document.querySelector('#eventPhotoPreview');
const eventPhotoDownload =
  document.querySelector('#eventPhotoDownload');
const eventPhotoClose =
  document.querySelector('#eventPhotoClose');

function openEventPhoto(image) {
  if (
    !eventPhotoDialog ||
    !eventPhotoTitle ||
    !eventPhotoPreview ||
    !eventPhotoDownload
  ) return;

  const source = image.currentSrc || image.src;
  eventPhotoTitle.textContent = image.alt;
  eventPhotoPreview.src = source;
  eventPhotoPreview.alt = image.alt;
  eventPhotoDownload.href = source;
  eventPhotoDownload.download = source.split('/').pop() || 'event-photo';
  eventPhotoDialog.showModal();
}

document.querySelectorAll('.event-feature-photo img').forEach(image => {
  image.addEventListener('click', () => openEventPhoto(image));
  image.addEventListener('keydown', event => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      openEventPhoto(image);
    }
  });
});

eventPhotoClose?.addEventListener('click', () => {
  eventPhotoDialog?.close();
});

eventPhotoDialog?.addEventListener('click', event => {
  if (event.target === eventPhotoDialog) {
    eventPhotoDialog.close();
  }
});

// 12. SAMSUNG EVENT MEDIA GRIDS

const eventPhotoGrid =
  document.querySelector('#eventPhotoGrid');
const eventPhotoCount =
  document.querySelector('#eventPhotoCount');
function bindEventPhotoPreview(image) {
  image.addEventListener('click', () => openEventPhoto(image));
  image.addEventListener('keydown', event => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      openEventPhoto(image);
    }
  });
}

if (eventPhotoGrid && eventPhotoCount) {
  const eventPhotoTotal = 25;
  eventPhotoCount.textContent = `${eventPhotoTotal} photos`;

  for (let index = 1; index <= eventPhotoTotal; index += 1) {
    const item = {
      src: `images/samsungevent (${index}).jpeg`,
      title: `Samsung AI Masterclass event photo ${index}`
    };
    const card = document.createElement('article');
    const frame = document.createElement('div');
    const caption = document.createElement('div');
    const label = document.createElement('span');
    const downloads = document.createElement('div');

    card.className = 'event-media-card';
    frame.className = 'event-media-frame';
    caption.className = 'event-media-card-caption';
    label.textContent = `Photo ${String(index).padStart(2, '0')}`;
    downloads.className = 'event-media-downloads';
    caption.append(label, downloads);

    const image = document.createElement('img');
    const unavailable = document.createElement('p');
    const download = document.createElement('a');

    image.className = 'event-media-image';
    image.src = item.src;
    image.alt = item.title;
    image.loading = 'lazy';
    image.tabIndex = 0;
    image.setAttribute('role', 'button');
    image.setAttribute('aria-haspopup', 'dialog');
    image.setAttribute('aria-label', `View larger photo: ${item.title}`);
    bindEventPhotoPreview(image);

    unavailable.className = 'event-media-error';
    unavailable.textContent = 'Photo unavailable';
    unavailable.hidden = true;
    image.addEventListener('error', () => {
      unavailable.hidden = false;
    });

    download.href = item.src;
    download.download = item.src.split('/').pop() || 'event-photo';
    download.textContent = 'Download ↓';
    downloads.append(download);
    frame.append(image, unavailable);
    card.append(frame, caption);
    eventPhotoGrid.append(card);
  }
}


// 10. POINTER INTERACTION

const canHover = window.matchMedia(
  '(hover: hover) and (pointer: fine)'
).matches;

if (canHover) {

  document.addEventListener(
    'pointermove',
    event => {

      document.documentElement.style.setProperty(
        '--pointer-x',
        `${event.clientX}px`
      );

      document.documentElement.style.setProperty(
        '--pointer-y',
        `${event.clientY}px`
      );

    },
    { passive: true }
  );

}

// WEBSITE STUDIO

const websiteType = document.querySelector('#website-type');
const selectedWebsite = document.querySelector('#selected-website');
const estimatedBudget = document.querySelector('#estimated-budget');
const featureAddonSummary = document.querySelector('#feature-addon-summary');
const includedFeaturesList = document.querySelector('#included-features');
const addonFeatureSelection = document.querySelector('#addon-feature-selection');
const addonFeaturesTitle = document.querySelector('#addon-features-title');
const FEATURE_ADDON_PRICE = 5000;
let selectedWebsiteBudget = '';

const EXTRA_WEBSITE_FEATURES = [
  'Modern Animations',
  'Admin Dashboard',
  'AI Integration',
  'Payment Gateway',
  'User Authentication',
  'Custom Design',
  'Forms & Lead Capture',
  'Ad Conversion Tracking',
  'Professional Content',
  'WhatsApp Button / Notifications',
  'WordPress Editing',
  'Product Catalog Setup',
  'QR Code Payments',
  'Shipping Setup',
  'Discount Coupons & Offers',
  'Performance Optimization',
  'Advanced Product Filters',
  'Inventory Management',
  'Shopping Cart & Checkout'
];

const websiteFeaturePackages = {
  'Portfolio / Static Website': {
    included: [
      'Responsive Design',
      'Modern Animations',
      'Custom Design',
      'Forms & Lead Capture',
      'Professional Content',
      'Performance Optimization'
    ]
  },
  'Blog / Content Website': {
    included: [
      'Responsive Design',
      'WordPress Editing',
      'Professional Content',
      'Forms & Lead Capture',
      'Custom Design',
      'Performance Optimization'
    ]
  },
  'Business Website': {
    included: [
      'Responsive Design',
      'Custom Design',
      'Forms & Lead Capture',
      'WhatsApp Button / Notifications',
      'Professional Content',
      'Ad Conversion Tracking',
      'Performance Optimization'
    ]
  },
  'E-commerce Store': {
    included: [
      'Responsive Design',
      'Product Catalog Setup',
      'Shopping Cart & Checkout',
      'Payment Gateway',
      'QR Code Payments',
      'Shipping Setup'
    ]
  },
  'SaaS / Web Application': {
    included: [
      'Responsive Design',
      'Admin Dashboard',
      'User Authentication',
      'AI Integration',
      'Custom Design',
      'Forms & Lead Capture',
      'Performance Optimization'
    ]
  },
  '1-Page Landing Website': {
    included: [
      'Responsive Design',
      'Modern Animations',
      'Custom Design',
      'Forms & Lead Capture',
      'Professional Content',
      'Performance Optimization'
    ]
  },
  'Basic Business Website (3–4 Pages)': {
    included: [
      'Responsive Design',
      'Custom Design',
      'Forms & Lead Capture',
      'WhatsApp Button / Notifications',
      'Professional Content',
      'Ad Conversion Tracking',
      'Performance Optimization'
    ]
  },
  'Basic Online Store': {
    included: [
      'Responsive Design',
      'Product Catalog Setup',
      'Shopping Cart & Checkout',
      'Payment Gateway',
      'QR Code Payments',
      'Shipping Setup'
    ]
  },
  'Professional Brand Store': {
    included: [
      'Responsive Design',
      'Product Catalog Setup',
      'Shopping Cart & Checkout',
      'Payment Gateway',
      'Shipping Setup',
      'WhatsApp Button / Notifications',
      'Discount Coupons & Offers',
      'Performance Optimization',
      'Custom Design'
    ]
  },
  'Fully Custom E-commerce Store': {
    included: [
      'Responsive Design',
      'Admin Dashboard',
      'Product Catalog Setup',
      'Shopping Cart & Checkout',
      'Payment Gateway',
      'User Authentication',
      'Inventory Management',
      'Advanced Product Filters',
      'Custom Design',
      'Performance Optimization'
    ]
  }
};

function formatIndianRupees(amount) {
  return `₹${new Intl.NumberFormat('en-IN', {
    maximumFractionDigits: 0
  }).format(amount)}`;
}

function getEstimatedBudget(baseBudget, featureCount) {
  if (!baseBudget) return 'Select a website';

  const amounts = baseBudget.match(/\d[\d,]*/g);
  if (!amounts || amounts.length === 0) return baseBudget;

  const addOnTotal = featureCount * FEATURE_ADDON_PRICE;
  const minimum = Number(amounts[0].replace(/,/g, '')) + addOnTotal;
  const hasRange = amounts.length > 1;
  const maximum = hasRange
    ? Number(amounts[1].replace(/,/g, '')) + addOnTotal
    : null;
  const openEnded = /\+\s*$/.test(baseBudget);

  if (!hasRange) {
    return `${formatIndianRupees(minimum)}${openEnded ? '+' : ''}`;
  }

  return `${formatIndianRupees(minimum)}–${formatIndianRupees(maximum)}${openEnded ? '+' : ''}`;
}

function refreshWebsiteEstimate() {
  const selectedFeatureCount = Array.from(
    addonFeatureSelection?.querySelectorAll('input[name="features"]:checked') || []
  )
    .filter(feature => feature.checked).length;
  const addOnTotal = selectedFeatureCount * FEATURE_ADDON_PRICE;

  if (estimatedBudget) {
    estimatedBudget.textContent = getEstimatedBudget(
      selectedWebsiteBudget,
      selectedFeatureCount
    );
  }

  if (featureAddonSummary) {
    featureAddonSummary.textContent =
      `Feature add-ons (${selectedFeatureCount} × ₹5,000): ${formatIndianRupees(addOnTotal)}`;
  }
}

function renderWebsiteFeatures(type) {
  if (!includedFeaturesList || !addonFeatureSelection) return;

  const selectedPackage = websiteFeaturePackages[type];
  includedFeaturesList.replaceChildren();
  addonFeatureSelection.replaceChildren();
  if (addonFeaturesTitle) {
    addonFeaturesTitle.textContent = 'Extra Features';
  }

  if (!selectedPackage) {
    const includedMessage = document.createElement('li');
    includedMessage.className = 'feature-empty';
    includedMessage.textContent = 'Select a website package to see included features.';
    includedFeaturesList.append(includedMessage);

    const addonMessage = document.createElement('p');
    addonMessage.className = 'feature-empty';
    addonMessage.textContent = 'Select a website package to see available add-ons.';
    addonFeatureSelection.append(addonMessage);
    return;
  }

  selectedPackage.included.forEach(feature => {
    const item = document.createElement('li');
    item.textContent = feature;
    includedFeaturesList.append(item);
  });

  EXTRA_WEBSITE_FEATURES
    .filter(feature => !selectedPackage.included.includes(feature))
    .forEach(feature => {
      const label = document.createElement('label');
      const input = document.createElement('input');
      const text = document.createElement('span');

      label.className = 'feature-option';
      input.type = 'checkbox';
      input.name = 'features';
      input.value = feature;
      text.textContent = feature;
      label.append(input, text);
      addonFeatureSelection.append(label);
    });
}

function updateWebsitePlanner(type, budget) {
  if (websiteType && type) {
    websiteType.value = type;
  }

  renderWebsiteFeatures(type);
  selectedWebsiteBudget = budget;

  if (selectedWebsite) {
    selectedWebsite.textContent = type || 'Not selected yet';
  }

  refreshWebsiteEstimate();
}

document.querySelectorAll('.studio-select').forEach(button => {
  button.addEventListener('click', () => {
    const type = button.dataset.website || '';
    const budget = button.dataset.budget || '';
    updateWebsitePlanner(type, budget);
    document.querySelector('#project-planner')?.scrollIntoView({
      behavior: 'smooth',
      block: 'start'
    });
  });
});

websiteType?.addEventListener('change', () => {
  const selectedOption = websiteType.options[websiteType.selectedIndex];
  updateWebsitePlanner(
    websiteType.value,
    selectedOption?.dataset.budget || ''
  );
});

addonFeatureSelection?.addEventListener('change', refreshWebsiteEstimate);
