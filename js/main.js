/* =========================================================
   Skrip Interaksi Utama Portofolio
   ========================================================= */
document.addEventListener('DOMContentLoaded', () => {
  const data = window.PORTFOLIO_DATA || {};

  initLucideIcons();
  initAOS();
  initThemeToggle();
  initMobileNav();
  initActiveNavOnScroll();
  initTypingEffect(data.typingRoles || ['Data Analyst']);
  initProjectsSection(data.projects || []);
  initAccidentDemo(data.accidentDemo);
  initUlk1Simulator(data.ulk1Presets);
});

/* Render ikon Lucide */
function initLucideIcons() {
  if (window.lucide && typeof window.lucide.createIcons === 'function') {
    window.lucide.createIcons();
  }
}

/* Inisialisasi animasi scroll AOS */
function initAOS() {
  if (window.AOS && typeof window.AOS.init === 'function') {
    window.AOS.init({
      duration: 650,
      once: true,
      offset: 60,
      easing: 'ease-out-cubic'
    });
  }
}

/* Toggle Tema Gelap / Terang dengan penyimpanan localStorage */
function initThemeToggle() {
  const toggleBtn = document.getElementById('theme-toggle');
  const root = document.documentElement;
  const savedTheme = localStorage.getItem('portfolio-theme');

  if (savedTheme === 'light' || savedTheme === 'dark') {
    root.setAttribute('data-theme', savedTheme);
  }

  if (!toggleBtn) return;

  toggleBtn.addEventListener('click', () => {
    const current = root.getAttribute('data-theme') || 'dark';
    const next = current === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    localStorage.setItem('portfolio-theme', next);
    // Perbarui warna grafik Chart.js saat tema berubah
    document.dispatchEvent(new CustomEvent('themeChanged', { detail: { theme: next } }));
  });
}

/* Menu Hamburger untuk layar mobile */
function initMobileNav() {
  const hamburgerBtn = document.getElementById('hamburger-btn');
  const navLinks = document.getElementById('nav-links');
  if (!hamburgerBtn || !navLinks) return;

  const closeMenu = () => {
    navLinks.classList.remove('open');
    hamburgerBtn.setAttribute('aria-expanded', 'false');
  };

  hamburgerBtn.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    hamburgerBtn.setAttribute('aria-expanded', String(isOpen));
  });

  navLinks.querySelectorAll('.nav-link').forEach((link) => {
    link.addEventListener('click', closeMenu);
  });
}

/* Sorot menu navigasi aktif sesuai posisi scroll */
function initActiveNavOnScroll() {
  const sections = document.querySelectorAll('main section[id]');
  const navLinks = document.querySelectorAll('.nav-links .nav-link');
  if (!sections.length || !navLinks.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = entry.target.getAttribute('id');
        navLinks.forEach((link) => {
          link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
        });
      });
    },
    { rootMargin: '-35% 0px -55% 0px' }
  );

  sections.forEach((section) => observer.observe(section));
}

/* Efek Ketik (Typing Effect) pada peran di Hero */
function initTypingEffect(roles) {
  const target = document.getElementById('typing-text');
  if (!target || !roles.length) return;

  let roleIndex = 0;
  let charIndex = 0;
  let isDeleting = false;

  const tick = () => {
    const currentRole = roles[roleIndex];
    if (isDeleting) {
      charIndex -= 1;
    } else {
      charIndex += 1;
    }

    target.textContent = currentRole.slice(0, charIndex);

    let delay = isDeleting ? 45 : 85;
    if (!isDeleting && charIndex === currentRole.length) {
      delay = 1800;
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      delay = 350;
    }

    window.setTimeout(tick, delay);
  };

  tick();
}

/* =========================================================
   Proyek: Filter Otomatis, Render Grid & Modal Detail
   ========================================================= */
function initProjectsSection(projects) {
  const filterBar = document.getElementById('project-filters');
  const grid = document.getElementById('projects-grid');
  if (!filterBar || !grid || !projects.length) return;

  // Buat daftar kategori unik secara otomatis dari data proyek
  const categories = ['Semua', ...new Set(projects.map((item) => item.category))];
  let activeCategory = 'Semua';

  const renderFilters = () => {
    filterBar.innerHTML = categories
      .map(
        (cat) => `
        <button
          type="button"
          class="filter-btn ${cat === activeCategory ? 'active' : ''}"
          data-category="${cat}"
          role="tab"
          aria-selected="${cat === activeCategory}"
        >${cat}</button>
      `
      )
      .join('');

    filterBar.querySelectorAll('.filter-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeCategory = btn.dataset.category;
        renderFilters();
        renderProjects();
      });
    });
  };

  const renderProjects = () => {
    const filtered =
      activeCategory === 'Semua'
        ? projects
        : projects.filter((p) => p.category === activeCategory);

    grid.innerHTML = filtered
      .map(
        (project) => `
        <article class="project-card glass-card">
          <div class="project-thumb">
            <img
              src="${project.image}"
              alt="Pratinjau proyek ${project.title}"
              loading="lazy"
            />
            <span class="project-year-badge">${project.year}</span>
          </div>
          <div class="project-body">
            <span class="project-cat">${project.category}</span>
            <h3 class="project-title">${project.title}</h3>
            <p class="project-desc">${project.shortDesc}</p>
            <div class="project-tags">
              ${project.tech.map((t) => `<span class="tech-tag">${t}</span>`).join('')}
            </div>
            <button
              type="button"
              class="btn btn-secondary project-btn"
              data-project-id="${project.id}"
            >
              <i data-lucide="eye"></i>
              <span>Detail Proyek</span>
            </button>
          </div>
        </article>
      `
      )
      .join('');

    initLucideIcons();

    grid.querySelectorAll('.project-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const selected = projects.find((p) => p.id === btn.dataset.projectId);
        if (selected) openProjectModal(selected);
      });
    });
  };

  setupProjectModal();
  renderFilters();
  renderProjects();
}

function setupProjectModal() {
  const modal = document.getElementById('project-modal');
  const closeBtn = document.getElementById('modal-close');
  if (!modal || !closeBtn) return;

  const closeModal = () => {
    modal.hidden = true;
    document.body.style.overflow = '';
  };

  closeBtn.addEventListener('click', closeModal);
  modal.addEventListener('click', (event) => {
    if (event.target === modal) closeModal();
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !modal.hidden) closeModal();
  });
}

function openProjectModal(project) {
  const modal = document.getElementById('project-modal');
  if (!modal) return;

  const modalImg = document.getElementById('modal-image');
  modalImg.src = project.image;
  modalImg.alt = `Pratinjau proyek ${project.title}`;

  document.getElementById('modal-category').textContent = project.category;
  document.getElementById('modal-year').textContent = project.year;
  document.getElementById('modal-title').textContent = project.title;
  document.getElementById('modal-subtitle').textContent = project.subtitle;
  document.getElementById('modal-description').textContent = project.fullDesc;

  document.getElementById('modal-features').innerHTML = project.features
    .map((feat) => `<li>${feat}</li>`)
    .join('');

  document.getElementById('modal-tech').innerHTML = project.tech
    .map((t) => `<span class="chip">${t}</span>`)
    .join('');

  const actionsContainer = document.getElementById('modal-actions');
  const actionButtons = [];

  if (project.githubUrl) {
    actionButtons.push(`
      <a href="${project.githubUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>
        <span>Repositori GitHub (TODO)</span>
      </a>
    `);
  }

  if (project.demoUrl) {
    actionButtons.push(`
      <a href="${project.demoUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary">
        <i data-lucide="external-link"></i>
        <span>Lihat Demo (TODO)</span>
      </a>
    `);
  }

  actionsContainer.innerHTML = actionButtons.join('');
  modal.hidden = false;
  document.body.style.overflow = 'hidden';
  initLucideIcons();
}

/* =========================================================
   Demo 1: Grafik Chart.js Pola Kecelakaan Lalu Lintas
   ========================================================= */
function initAccidentDemo(demoData) {
  const canvas = document.getElementById('accident-demo-chart');
  const areaSelect = document.getElementById('demo-area-filter');
  const speedSelect = document.getElementById('demo-speed-filter');
  if (!canvas || !areaSelect || !speedSelect || !demoData || typeof window.Chart === 'undefined') {
    return;
  }

  const getChartColors = () => {
    const isLight = document.documentElement.getAttribute('data-theme') === 'light';
    return {
      text: isLight ? '#52525b' : '#a1a1aa',
      grid: isLight ? 'rgba(9, 9, 11, 0.08)' : 'rgba(255, 255, 255, 0.07)',
      line: isLight ? '#0d9488' : '#5eead4',
      fill: isLight ? 'rgba(13, 148, 136, 0.1)' : 'rgba(94, 234, 212, 0.1)'
    };
  };

  let colors = getChartColors();
  const initialProfile = demoData.profiles['all-all'];

  const chart = new window.Chart(canvas.getContext('2d'), {
    type: 'line',
    data: {
      labels: demoData.labels.map((h) => `${h}:00`),
      datasets: [
        {
          label: 'Indeks Frekuensi Kecelakaan (Simulasi)',
          data: initialProfile.values,
          borderColor: colors.line,
          backgroundColor: colors.fill,
          fill: true,
          tension: 0.35,
          borderWidth: 2.5,
          pointRadius: 3
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false }
      },
      scales: {
        x: {
          ticks: { color: colors.text, font: { size: 11 } },
          grid: { color: colors.grid }
        },
        y: {
          beginAtZero: true,
          max: 110,
          ticks: { color: colors.text, font: { size: 11 } },
          grid: { color: colors.grid }
        }
      }
    }
  });

  const updateChart = () => {
    const key = `${areaSelect.value}-${speedSelect.value}`;
    const profile = demoData.profiles[key] || demoData.profiles['all-all'];

    chart.data.datasets[0].data = profile.values;
    chart.update();

    document.getElementById('metric-morning').textContent = profile.morning;
    document.getElementById('metric-evening').textContent = profile.evening;
    document.getElementById('metric-severity').textContent = profile.severity;
  };

  areaSelect.addEventListener('change', updateChart);
  speedSelect.addEventListener('change', updateChart);

  document.addEventListener('themeChanged', () => {
    colors = getChartColors();
    chart.data.datasets[0].borderColor = colors.line;
    chart.data.datasets[0].backgroundColor = colors.fill;
    chart.options.scales.x.ticks.color = colors.text;
    chart.options.scales.x.grid.color = colors.grid;
    chart.options.scales.y.ticks.color = colors.text;
    chart.options.scales.y.grid.color = colors.grid;
    chart.update();
  });
}

/* =========================================================
   Demo 2: Simulator Prediksi Inhibitor ULK1 (GSO-SVM)
   ========================================================= */
function initUlk1Simulator(presets) {
  const sliderGso = document.getElementById('slider-gso');
  const sliderLogp = document.getElementById('slider-logp');
  const sliderHbond = document.getElementById('slider-hbond');
  const presetBtns = document.querySelectorAll('.preset-btn');

  if (!sliderGso || !sliderLogp || !sliderHbond || !presets) return;

  const valGso = document.getElementById('val-gso');
  const valLogp = document.getElementById('val-logp');
  const valHbond = document.getElementById('val-hbond');
  const predLabel = document.getElementById('prediction-label');
  const predBar = document.getElementById('prediction-bar');
  const predScore = document.getElementById('prediction-score');

  const evaluate = () => {
    const gso = Number(sliderGso.value);
    const logp = Number(sliderLogp.value) / 10;
    const hbond = Number(sliderHbond.value);

    valGso.textContent = (gso / 100).toFixed(2).replace('.', ',');
    valLogp.textContent = logp.toFixed(1).replace('.', ',');
    valHbond.textContent = `${hbond}%`;

    // Rumus simulasi skor gabungan sisi klien (bukan model backend asli)
    const logpOptimal = Math.max(0, 100 - Math.abs(logp - 3.2) * 22);
    const rawScore = gso * 0.5 + hbond * 0.32 + logpOptimal * 0.18;
    const clampedScore = Math.min(98, Math.max(8, rawScore));

    const isPositive = clampedScore >= 55;
    predLabel.textContent = isPositive ? 'Inhibitor ULK1 Aktif' : 'Non-Inhibitor';
    predLabel.className = `prediction-badge ${isPositive ? 'positive' : 'negative'}`;
    predBar.style.width = `${clampedScore.toFixed(1)}%`;
    predScore.textContent = `${clampedScore.toFixed(1).replace('.', ',')}%`;
  };

  [sliderGso, sliderLogp, sliderHbond].forEach((slider) => {
    slider.addEventListener('input', () => {
      presetBtns.forEach((btn) => btn.classList.remove('active'));
      evaluate();
    });
  });

  presetBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const preset = presets[btn.dataset.preset];
      if (!preset) return;
      presetBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      sliderGso.value = preset.gso;
      sliderLogp.value = preset.logp;
      sliderHbond.value = preset.hbond;
      evaluate();
    });
  });

  evaluate();
}
