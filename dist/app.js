const config = window.portfolio;
const projects = document.querySelector('#projects');
const dialog = document.querySelector('#project-dialog');
let lastTrigger;
let activeProject;
const pageTitle = document.title;
const escapeHtml = value => String(value).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const safePublicUrl = value => /^https?:\/\//i.test(value || '');
const usableMedia = project => (project.media || []).filter(item => ['image', 'video'].includes(item.type) && /^(?:https?:\/\/|\.\/assets\/)/i.test(item.src || ''));
const art = project => {
  const cover = usableMedia(project).find(item => item.type === 'image');
  if (cover) return `<div class="project-art project-cover"><img src="${escapeHtml(cover.src)}" alt="${escapeHtml(cover.alt || project.subtitle)}" loading="lazy"><span class="art-label">${escapeHtml(cover.label || 'PROJECT SCREENSHOT')}</span></div>`;
  const type = project.art;
  const title = escapeHtml(project.coverTitle || (type === 'game' ? 'WAYFARER' : 'Make it. / Mean it.'));
  const caption = escapeHtml(project.coverCaption || 'IDEA → EXPERIENCE');
  return `<div class="project-art art-${type} visual-${escapeHtml(project.visual || 'default')}" aria-hidden="true">${type === 'xr' ? '<div class="room-grid"></div><div class="portal"><span></span></div><span class="art-label">SIMULATION / IMMERSION</span><span class="art-number">01</span>' : type === 'game' ? `<div class="game-sun"></div><div class="terrain terrain-back"></div><div class="terrain terrain-front"></div><div class="tower"></div><span class="game-title">${title.replace(' / ', '<br>')}<span>${caption}</span></span><span class="art-label">CONCEPT VISUAL / GAME DEVELOPMENT</span>` : `<div class="browser-mock"><div class="mock-bar">● ● ● <span>INTERACTIVE WEB</span></div><div class="mock-body"><small>${caption}</small><strong>${title.replace(' / ', '<br>')}</strong><div class="mock-line"></div><div class="mock-tiles"><i></i><i></i><i></i></div></div></div><span class="art-label">CONCEPT VISUAL / WEB EXPERIENCE</span>`}</div>`;
};
let currentFilter = 'all';
function render(filter = 'all') {
  const query = document.querySelector('#project-search').value.trim().toLocaleLowerCase();
  const matches = config.projects.filter(p => (filter === 'all' || p.category === filter) && [p.title, p.subtitle, p.description, p.roleSummary, ...p.tags].join(' ').toLocaleLowerCase().includes(query));
  projects.innerHTML = matches.map(p => `<a class="project-card" href="./projects/${escapeHtml(p.id)}.html" data-id="${escapeHtml(p.id)}" aria-label="${escapeHtml(p.title)} 담당 역할과 코드 보기">${art(p)}<div class="project-meta"><span>${escapeHtml(p.label)}</span><span>${escapeHtml(p.year)}</span></div><div class="project-heading"><div><h3>${escapeHtml(p.title)}</h3><p>${escapeHtml(p.subtitle)}</p></div><span class="project-arrow">↗</span></div><p class="card-summary">${escapeHtml(p.summary || '')}</p><p class="card-role"><span>담당</span>${escapeHtml(p.roleSummary || '')}</p><p class="card-outcome">${escapeHtml(p.outcome || '')}</p><div class="tags">${p.tags.map(t => `<span>${escapeHtml(t)}</span>`).join('')}</div><span class="card-detail-link">담당 역할 · 문제 해결${p.codeSample ? ' · 코드 발췌' : ''} ↗</span></a>`).join('');
  document.querySelector('#project-results').textContent = `${String(matches.length).padStart(2, '0')} PROJECTS`;
  document.querySelector('#project-empty').hidden = matches.length > 0;
}
render();
document.querySelectorAll('[data-project-count]').forEach(el => el.textContent = String(config.projects.length).padStart(2, '0'));
document.querySelector('#project-search').addEventListener('input', () => render(currentFilter));
document.querySelectorAll('[data-github]').forEach(link => { link.href = config.github; });
document.querySelector('[data-brand]').textContent = config.brand;
document.querySelector('.hero-bottom > p').textContent = config.heroDescription;
document.querySelector('.about-copy .lead').textContent = config.aboutLead;
document.querySelector('.about-copy > p:not(.lead)').textContent = config.aboutText;
document.querySelectorAll('[data-filter]').forEach(button => button.addEventListener('click', () => {
  document.querySelectorAll('[data-filter]').forEach(b => { b.classList.toggle('active', b === button); b.setAttribute('aria-pressed', String(b === button)); });
  currentFilter = button.dataset.filter;
  render(currentFilter);
}));
function openProject(project, trigger = null, updateHash = true) {
  if (!project) return;
  activeProject = project;
  document.querySelector('#dialog-page').href = `./projects/${encodeURIComponent(project.id)}.html`;
  lastTrigger = trigger;
  if (updateHash) history.pushState(null, '', `#project/${encodeURIComponent(project.id)}`);
  document.title = `${project.subtitle} — ${pageTitle}`;
  document.querySelector('#dialog-title').textContent = project.subtitle;
  document.querySelector('#dialog-category').textContent = project.label;
  document.querySelector('#dialog-status').textContent = project.status;
  document.querySelector('#dialog-description').textContent = project.description;
  document.querySelector('#project-facts').replaceChildren(...[['참여 형태', project.collaboration], ['참여 기간', project.period], ['플랫폼', project.platform], ['담당 분야', project.roleSummary]].filter(([, value]) => value).flatMap(([label, value]) => [Object.assign(document.createElement('dt'), { textContent: label }), Object.assign(document.createElement('dd'), { textContent: value })]));
  document.querySelector('#dialog-tags').replaceChildren(...project.tags.map(t => Object.assign(document.createElement('span'), { textContent: t })));
  document.querySelector('#dialog-art').innerHTML = art(project);
  const coverCaption = document.querySelector('#dialog-cover-caption');
  coverCaption.textContent = usableMedia(project).find(item => item.type === 'image')?.caption || '';
  coverCaption.hidden = !coverCaption.textContent;
  const dialogCover = document.querySelector('#dialog-art img');
  if (dialogCover) dialogCover.loading = 'eager';
  document.querySelector('#dialog-features').replaceChildren(...(project.features || []).map(text => Object.assign(document.createElement('li'), { textContent: text })));
  const gallery = document.querySelector('#dialog-gallery');
  const coverSource = usableMedia(project).find(item => item.type === 'image')?.src;
  gallery.replaceChildren(...usableMedia(project).filter(item => item.type !== 'image' || item.src !== coverSource).map(item => {
    const figure = document.createElement('figure');
    const media = document.createElement(item.type === 'video' ? 'video' : 'img');
    media.src = item.src;
    if (item.type === 'video') { media.controls = true; media.preload = 'metadata'; media.playsInline = true; media.setAttribute('aria-label', item.alt || project.subtitle); }
    else { media.alt = item.alt || project.subtitle; media.loading = 'lazy'; }
    if (item.type === 'image') {
      const original = Object.assign(document.createElement('a'), { href: item.src, target: '_blank', rel: 'noopener noreferrer' });
      original.setAttribute('aria-label', `${item.alt || project.subtitle} 원본 크기로 보기`);
      original.append(media);
      figure.append(original);
    } else figure.append(media);
    if (item.caption) figure.append(Object.assign(document.createElement('figcaption'), { textContent: item.caption }));
    return figure;
  }));
  gallery.hidden = !gallery.children.length;
  const contributions = document.querySelector('#dialog-contributions');
  contributions.hidden = !(project.contributions || []).length;
  document.querySelector('#dialog-role').textContent = project.roleSummary || '';
  contributions.querySelector('.evidence-note').textContent = project.evidenceNote || 'Pinut1 계정의 공개 커밋에서 확인한 작업 기록입니다.';
  document.querySelector('#contribution-list').replaceChildren(...(project.contributions || []).map(item => {
    const entry = document.createElement('article');
    entry.className = 'contribution-entry';
    entry.append(Object.assign(document.createElement('h4'), { textContent: item.title }), Object.assign(document.createElement('p'), { textContent: item.detail }));
    if (safePublicUrl(item.url)) {
      const source = Object.assign(document.createElement('a'), { textContent: '작업 기록 ↗', href: item.url, target: '_blank', rel: 'noopener noreferrer', className: 'evidence-link' });
      source.setAttribute('aria-label', `${item.title} 작업 기록 보기`);
      entry.append(source);
    }
    return entry;
  }));
  const caseStudy = project.caseStudy;
  document.querySelector('#dialog-case').hidden = !caseStudy;
  document.querySelector('#case-title').textContent = caseStudy?.title || '';
  document.querySelector('#case-content').replaceChildren(...(caseStudy ? [['문제', caseStudy.problem], ['접근', caseStudy.approach], ['반영한 변화', caseStudy.result]].flatMap(([label, content]) => [Object.assign(document.createElement('dt'), { textContent: label }), Object.assign(document.createElement('dd'), { textContent: content })]) : []));
  const caseSource = document.querySelector('#case-source');
  caseSource.hidden = !safePublicUrl(caseStudy?.url);
  if (!caseSource.hidden) caseSource.href = caseStudy.url; else caseSource.removeAttribute('href');
  const sample = project.codeSample;
  document.querySelector('#dialog-code').hidden = !sample;
  document.querySelector('#code-file').textContent = sample?.file || '';
  document.querySelector('#code-excerpt').textContent = sample?.code || '';
  document.querySelector('#code-explanation').textContent = sample?.explanation || '';
  const codeSource = document.querySelector('#code-source');
  codeSource.hidden = !safePublicUrl(sample?.url);
  if (!codeSource.hidden) codeSource.href = sample.url; else codeSource.removeAttribute('href');
  const link = document.querySelector('#dialog-link');
  const safeUrl = /^https?:\/\//i.test(project.url);
  link.hidden = !safeUrl;
  if (safeUrl) link.href = project.url; else link.removeAttribute('href');
  link.textContent = project.url?.startsWith('https://github.com/') ? 'GitHub 소스 보기 ↗' : '프로젝트 방문 ↗';
  const demoLink = document.querySelector('#dialog-demo');
  const safeDemo = /^https?:\/\//i.test(project.demoUrl || '');
  demoLink.hidden = !safeDemo;
  if (safeDemo) demoLink.href = project.demoUrl; else demoLink.removeAttribute('href');
  if (!dialog.open) dialog.showModal();
  dialog.scrollTop = 0;
  document.body.classList.add('modal-open');
}

function syncProjectRoute() {
  const project = config.projects.find(p => location.hash === `#project/${encodeURIComponent(p.id)}`);
  if (project) openProject(project, document.querySelector(`[data-id="${project.id}"]`), false);
  else if (dialog.open) closeProject();
}
window.addEventListener('hashchange', syncProjectRoute);
syncProjectRoute();
document.querySelector('#dialog-close').addEventListener('click', closeProject);
dialog.addEventListener('cancel', event => { event.preventDefault(); closeProject(); });
let backdropPressed = false;
function outsideDialog(event) {
  const rect = dialog.getBoundingClientRect();
  return event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom;
}
dialog.addEventListener('pointerdown', event => { backdropPressed = event.target === dialog && outsideDialog(event); });
dialog.addEventListener('click', event => {
  if (backdropPressed && event.target === dialog && outsideDialog(event)) closeProject();
  backdropPressed = false;
});
function finishProjectClose() {
  if (dialog.open) return;
  dialog.querySelectorAll('video').forEach(video => video.pause());
  document.body.classList.remove('modal-open');
  document.title = pageTitle;
  if (location.hash.startsWith('#project/')) history.replaceState(null, '', `${location.pathname}${location.search}#work`);
  lastTrigger?.focus({ preventScroll: true });
  activeProject = null;
}
function closeProject() {
  dialog.close();
  finishProjectClose();
}
dialog.addEventListener('close', finishProjectClose);
const themeToggle = document.querySelector('.theme-toggle');
let theme = 'dark';
try { theme = localStorage.getItem('portfolio-theme') || 'dark'; } catch {}
function setTheme(value) { document.documentElement.dataset.theme = value; themeToggle.setAttribute('aria-label', value === 'dark' ? '밝은 테마로 전환' : '어두운 테마로 전환'); }
setTheme(theme);
themeToggle.addEventListener('click', () => { theme = theme === 'dark' ? 'light' : 'dark'; setTheme(theme); try { localStorage.setItem('portfolio-theme', theme); } catch {} });
let toastTimeout;
function toast(message) { const el = document.querySelector('#toast'); el.textContent = message; el.classList.add('visible'); clearTimeout(toastTimeout); toastTimeout = setTimeout(() => el.classList.remove('visible'), 4500); }
document.querySelector('#project-share').addEventListener('click', async () => {
  if (!activeProject) return;
  const url = new URL(`./projects/${encodeURIComponent(activeProject.id)}`, location.href).href;
  try { await navigator.clipboard.writeText(url); toast('프로젝트 링크를 복사했습니다.'); }
  catch { toast(url); }
});
const contactButton = document.querySelector('#contact-button');
if (config.email) { contactButton.firstChild.textContent = '이메일 복사 '; document.querySelector('#contact-caption').textContent = config.email; }
else { contactButton.hidden = true; document.querySelector('#contact-caption').textContent = 'GITHUB / @PINUT1'; }
contactButton.addEventListener('click', async () => {
  if (!config.email) { toast('연락처를 준비 중입니다. 공개 후 이곳에서 확인할 수 있습니다.'); return; }
  try { await navigator.clipboard.writeText(config.email); toast('이메일 주소를 복사했습니다.'); } catch { toast(`이메일: ${config.email}`); }
});
document.querySelector('#year').textContent = new Date().getFullYear();
