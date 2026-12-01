document.getElementById('year').textContent = new Date().getFullYear();

const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');

navToggle.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('is-open');
  navToggle.setAttribute('aria-expanded', String(isOpen));
});

navLinks.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('is-open');
    navToggle.setAttribute('aria-expanded', 'false');
  });
});

const GITHUB_USER = 'keviendamico';

// GitHub linguist-ish colors for the language dot.
const LANGUAGE_COLORS = {
  Java: '#b07219',
  TypeScript: '#3178c6',
  JavaScript: '#f1e05a',
  HTML: '#e34c26',
  CSS: '#563d7c',
  Shell: '#89e051',
  Dockerfile: '#384d54',
  Python: '#3572A5',
};

function languageColor(language) {
  return LANGUAGE_COLORS[language] || '#8b949e';
}

const MAX_LANGS_SHOWN = 4;
const LANG_CACHE_TTL_MS = 24 * 60 * 60 * 1000;

function getCachedLanguages(repo) {
  try {
    const raw = localStorage.getItem(`gh-langs:${repo.full_name}`);
    if (!raw) return null;
    const { languages, ts } = JSON.parse(raw);
    if (Date.now() - ts > LANG_CACHE_TTL_MS) return null;
    return languages;
  } catch {
    return null;
  }
}

function setCachedLanguages(repo, languages) {
  try {
    localStorage.setItem(`gh-langs:${repo.full_name}`, JSON.stringify({ languages, ts: Date.now() }));
  } catch {
    // localStorage unavailable (e.g. private browsing) — caching is best-effort.
  }
}

// GitHub's repo list only exposes the primary language, so each repo's full
// language breakdown needs its own request. Cached in localStorage since
// unauthenticated requests are capped at 60/hour.
async function fetchRepoLanguages(repo) {
  const cached = getCachedLanguages(repo);
  if (cached) return cached;

  try {
    const res = await fetch(repo.languages_url);
    if (!res.ok) throw new Error(`GitHub API ${res.status}`);
    const data = await res.json();
    const languages = Object.keys(data).sort((a, b) => data[b] - data[a]);
    setCachedLanguages(repo, languages);
    return languages;
  } catch (err) {
    console.error(err);
    return repo.language ? [repo.language] : [];
  }
}

function renderLangDots(languages) {
  if (!languages || languages.length === 0) return '';
  const shown = languages.slice(0, MAX_LANGS_SHOWN);
  const dots = shown
    .map(
      (lang) => `
        <span class="project-card__lang">
          <span class="project-card__lang-dot" style="background:${languageColor(lang)}"></span>
          ${lang}
        </span>`
    )
    .join('');
  const extra = languages.length - shown.length;
  const extraBadge = extra > 0 ? `<span class="project-card__lang project-card__lang--extra">+${extra}</span>` : '';
  return `<span class="project-card__langs">${dots}${extraBadge}</span>`;
}

// Repos already presented in the "Progetti in evidenza" section are left out
// of the live grid so the same system doesn't appear twice.
const FEATURED_ELSEWHERE = (name) => name.startsWith('bff-') || name.startsWith('ecommerce-ms-') || name === 'ecommerce-monorepo-kafka';

// Multi-repo systems get collapsed into a single featured card instead of
// one near-identical card per repo.
const PROJECT_GROUPS = [
  {
    match: (name) => name.startsWith('ecommerce-spring-cloud'),
    title: 'E-commerce microservices (Spring Cloud)',
    description:
      'Java/Spring Cloud microservices stack for an e-commerce system: API Gateway, ' +
      'Discovery Server (Eureka), centralized Config Server, and order, product and ' +
      'inventory services communicating via OpenFeign with Resilience4j circuit breakers.',
  },
];

function buildGroupedProjects(repos) {
  const groups = PROJECT_GROUPS.map((g) => ({ ...g, repos: [] }));
  const singles = [];

  repos.forEach((repo) => {
    const group = groups.find((g) => g.match(repo.name));
    if (group) {
      group.repos.push(repo);
    } else {
      singles.push(repo);
    }
  });

  const featured = groups
    .filter((g) => g.repos.length > 0)
    .map((g) => ({
      featured: true,
      title: g.title,
      description: g.description,
      languages: Array.from(new Set(g.repos.flatMap((r) => r.languages || (r.language ? [r.language] : [])))),
      subRepos: g.repos.sort((a, b) => a.name.localeCompare(b.name)),
      pushed_at: g.repos.reduce(
        (latest, r) => (r.pushed_at > latest ? r.pushed_at : latest),
        g.repos[0].pushed_at
      ),
    }));

  return [...featured, ...singles].sort((a, b) => {
    const dateA = a.pushed_at;
    const dateB = b.pushed_at;
    return new Date(dateB) - new Date(dateA);
  });
}

// GitHub-style repository title: repo icon, name, visibility badge.
const REPO_ICON =
  '<svg class="repo-ico" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round" aria-hidden="true">' +
  '<path d="M3 2.5h8.5v9H4.25A1.25 1.25 0 0 0 3 12.75z"/><path d="M3 12.75A1.25 1.25 0 0 0 4.25 14H11.5"/><path d="M5.5 11.5v3l1-.6 1 .6v-3"/></svg>';

function renderRepoTitle(name) {
  return `<h3 class="project-card__title">${REPO_ICON}<span class="project-card__name">${name}</span><span class="repo-badge">Public</span></h3>`;
}

function renderFeaturedCard(project) {
  const subRepoLinks = project.subRepos
    .map((r) => `<li><a href="${r.html_url}" target="_blank" rel="noopener">${r.name.replace('ecommerce-', '')}</a></li>`)
    .join('');

  return `
    <div class="project-card project-card--featured">
      ${renderRepoTitle(project.title)}
      <p class="project-card__desc">${project.description}</p>
      <ul class="project-card__subrepos">${subRepoLinks}</ul>
      <div class="project-card__meta">
        ${renderLangDots(project.languages)}
        <span>${project.subRepos.length} repository</span>
        <a class="project-card__more" href="https://github.com/${GITHUB_USER}?tab=repositories" target="_blank" rel="noopener">Vedi tutti su GitHub →</a>
      </div>
    </div>
  `;
}

function renderRepoCard(repo) {
  const description = repo.description || 'No description available.';
  return `
    <a class="project-card" href="${repo.html_url}" target="_blank" rel="noopener">
      ${renderRepoTitle(repo.name)}
      <p class="project-card__desc">${description}</p>
      <div class="project-card__meta">
        ${renderLangDots(repo.languages)}
        ${repo.stargazers_count > 0 ? `<span>★ ${repo.stargazers_count}</span>` : ''}
      </div>
    </a>
  `;
}

// Snapshot generated at deploy time by scripts/fetch-projects.mjs.
async function fetchSnapshot() {
  const res = await fetch('data/projects.json', { cache: 'no-cache' });
  if (!res.ok) throw new Error(`Snapshot ${res.status}`);
  const { projects } = await res.json();
  return projects;
}

// Fallback for local development, when no snapshot has been generated.
async function fetchLive() {
  const res = await fetch(`https://api.github.com/users/${GITHUB_USER}/repos?per_page=100&sort=pushed`);
  if (!res.ok) throw new Error(`GitHub API ${res.status}`);
  return res.json();
}

async function loadProjects() {
  const grid = document.getElementById('projects-grid');
  try {
    const repos = await fetchSnapshot().catch(fetchLive);
    const visible = repos.filter((r) => !r.fork && !FEATURED_ELSEWHERE(r.name));

    if (visible.length === 0) {
      grid.innerHTML = '<p class="projects-status">Nessun repository pubblico trovato.</p>';
      return;
    }

    await Promise.all(
      visible.map(async (r) => {
        if (!r.languages) r.languages = await fetchRepoLanguages(r);
      })
    );

    const projects = buildGroupedProjects(visible);
    grid.innerHTML = projects
      .map((p) => (p.featured ? renderFeaturedCard(p) : renderRepoCard(p)))
      .join('');
  } catch (err) {
    grid.innerHTML = `
      <p class="projects-status">
        Non è stato possibile caricare i progetti da GitHub in questo momento.
        Puoi vederli direttamente su
        <a href="https://github.com/${GITHUB_USER}" target="_blank" rel="noopener">github.com/${GITHUB_USER}</a>.
      </p>
    `;
    console.error(err);
  }
}

loadProjects();

// The pipeline diagram animates only while it is on screen.
const pipelineFlow = document.getElementById('pipelineFlow');
if (pipelineFlow && 'IntersectionObserver' in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => pipelineFlow.classList.toggle('is-live', entry.isIntersecting));
    },
    { threshold: 0.35 }
  );
  observer.observe(pipelineFlow);
}

// Pipeline route tabs (WAI-ARIA tabs pattern, manual activation).
const flowTabs = Array.from(document.querySelectorAll('.flow__tab'));

function selectFlowTab(tab) {
  flowTabs.forEach((t) => {
    const selected = t === tab;
    t.setAttribute('aria-selected', String(selected));
    t.tabIndex = selected ? 0 : -1;
    document.getElementById(t.getAttribute('aria-controls')).hidden = !selected;
  });
  // Restart the token so it travels the newly shown route from the start.
  if (pipelineFlow && pipelineFlow.classList.contains('is-live')) {
    pipelineFlow.classList.remove('is-live');
    void pipelineFlow.offsetWidth;
    pipelineFlow.classList.add('is-live');
  }
}

flowTabs.forEach((tab, index) => {
  tab.addEventListener('click', () => selectFlowTab(tab));
  tab.addEventListener('keydown', (event) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
    if (!step) return;
    event.preventDefault();
    const next = flowTabs[(index + step + flowTabs.length) % flowTabs.length];
    next.focus();
    selectFlowTab(next);
  });
});

// Full project diagram viewer: lazy-loaded, zoomable, drag to pan.
const viewer = document.getElementById('flowViewer');
const openViewerButton = document.getElementById('openFullFlow');

if (viewer && openViewerButton && typeof viewer.showModal === 'function') {
  const stage = document.getElementById('flowViewerStage');
  const img = document.getElementById('flowViewerImg');
  const level = document.getElementById('flowViewerLevel');
  const SRC = 'img/projects/job-hunter-flow.svg';
  const NATURAL_WIDTH = 2500; // the diagram's viewBox width
  let fitScale = 1;
  let scale = 1;

  function applyScale(next, anchorX = stage.clientWidth / 2, anchorY = stage.clientHeight / 2) {
    const clamped = Math.min(Math.max(next, fitScale), 3);
    const ratio = clamped / scale;
    const x = stage.scrollLeft + anchorX;
    const y = stage.scrollTop + anchorY;
    scale = clamped;
    img.style.width = `${Math.round(NATURAL_WIDTH * scale)}px`;
    stage.scrollLeft = x * ratio - anchorX;
    stage.scrollTop = y * ratio - anchorY;
    level.textContent = `${Math.round(scale * 100)}%`;
  }

  function fit() {
    fitScale = Math.min(1, stage.clientWidth / NATURAL_WIDTH);
    scale = fitScale;
    applyScale(fitScale);
    stage.scrollTo(0, 0);
  }

  openViewerButton.addEventListener('click', () => {
    if (!img.getAttribute('src')) img.src = SRC;
    viewer.showModal();
    // Start readable rather than fitted: the full diagram is too dense at fit width.
    requestAnimationFrame(() => {
      fit();
      applyScale(Math.max(fitScale, 0.6), 0, 0);
      stage.scrollTo(0, 0);
    });
  });

  viewer.addEventListener('click', (event) => {
    if (event.target === viewer) viewer.close();
  });
  viewer.querySelector('[data-close]').addEventListener('click', () => viewer.close());
  viewer.querySelectorAll('[data-zoom]').forEach((button) => {
    button.addEventListener('click', () => {
      const action = button.dataset.zoom;
      if (action === 'fit') fit();
      else applyScale(scale * (action === 'in' ? 1.25 : 0.8));
    });
  });

  stage.addEventListener(
    'wheel',
    (event) => {
      if (!event.ctrlKey && !event.metaKey) return;
      event.preventDefault();
      const rect = stage.getBoundingClientRect();
      applyScale(scale * (event.deltaY < 0 ? 1.1 : 0.9), event.clientX - rect.left, event.clientY - rect.top);
    },
    { passive: false }
  );

  let drag = null;
  stage.addEventListener('pointerdown', (event) => {
    if (event.pointerType !== 'mouse') return; // touch keeps native scrolling
    drag = { x: event.clientX, y: event.clientY, left: stage.scrollLeft, top: stage.scrollTop };
    stage.classList.add('is-dragging');
    stage.setPointerCapture(event.pointerId);
  });
  stage.addEventListener('pointermove', (event) => {
    if (!drag) return;
    stage.scrollLeft = drag.left - (event.clientX - drag.x);
    stage.scrollTop = drag.top - (event.clientY - drag.y);
  });
  const endDrag = () => {
    drag = null;
    stage.classList.remove('is-dragging');
  };
  stage.addEventListener('pointerup', endDrag);
  stage.addEventListener('pointercancel', endDrag);
} else if (openViewerButton) {
  openViewerButton.addEventListener('click', () => window.open('img/projects/job-hunter-flow.svg', '_blank', 'noopener'));
}
