const themeButton = document.querySelector('.theme-toggle');
let theme = 'dark';
try { theme = localStorage.getItem('portfolio-theme') || 'dark'; } catch {}
function applyTheme() {
  document.documentElement.dataset.theme = theme;
  themeButton.setAttribute('aria-label', theme === 'dark' ? '밝은 테마로 전환' : '어두운 테마로 전환');
}
applyTheme();
themeButton.addEventListener('click', () => {
  theme = theme === 'dark' ? 'light' : 'dark';
  applyTheme();
  try { localStorage.setItem('portfolio-theme', theme); } catch {}
});
document.querySelector('[data-print]').addEventListener('click', () => window.print());

function revealImplementation() {
  const target = document.getElementById(location.hash.slice(1));
  if (target?.matches('details.implementation-case')) {
    target.open = true;
    target.scrollIntoView({ block: 'start' });
  }
}
window.addEventListener('hashchange', revealImplementation);
document.querySelectorAll('.implementation-index a').forEach(link => {
  link.addEventListener('click', () => {
    const detail = document.getElementById(link.hash.slice(1));
    if (detail) detail.open = true;
  });
});
revealImplementation();
window.addEventListener('beforeprint', () => {
  document.querySelectorAll('.implementation-case').forEach(detail => {
    detail.dataset.wasOpen = String(detail.open);
    detail.open = true;
  });
});
window.addEventListener('afterprint', () => {
  document.querySelectorAll('.implementation-case').forEach(detail => {
    detail.open = detail.dataset.wasOpen === 'true';
  });
});
document.querySelector('[data-copy-url]').addEventListener('click', async () => {
  const feedback = document.querySelector('.document-feedback');
  const url = location.href.split('#')[0];
  try { await navigator.clipboard.writeText(url); feedback.textContent = '프로젝트 링크를 복사했습니다.'; }
  catch { feedback.textContent = url; }
});
