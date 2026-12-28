import { readFile, writeFile, mkdir } from 'node:fs/promises';
import vm from 'node:vm';

const context = { window: {} };
vm.runInNewContext(await readFile('dist/portfolio.config.js', 'utf8'), context);
const config = context.window.portfolio;
const base = 'https://kimyoungwook.vercel.app';
const escape = value => String(value || '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const isHttps = url => /^https:\/\//.test(url || '');
const shortSha = url => (url.match(/\/commit\/([0-9a-f]{7})/) || [])[1];
// 커밋 링크는 해시를 그대로 보여 줘서 근거가 무엇인지 바로 알 수 있게 함
const commitLink = (url, label = '커밋') => isHttps(url) ? `<a class="commit" href="${escape(url)}" target="_blank" rel="noopener noreferrer">${shortSha(url) ? `${label} ${shortSha(url)}` : escape(label)}</a>` : '';
const external = (url, label) => isHttps(url) ? `<a href="${escape(url)}" target="_blank" rel="noopener noreferrer">${escape(label)}</a>` : '';
const asset = (src, prefix) => prefix + src.replace(/^\.\//, '');
const firstImage = project => (project.media || []).find(m => m.type === 'image');
const meta = project => [project.period, project.collaboration, project.platform].filter(Boolean).map(escape).join(' · ');
const playHref = (project, prefix) => project.playUrl ? prefix + project.playUrl.replace(/^\.\//, '') : '';

const head = ({ title, description, canonical, image, prefix }) => `<!doctype html>
<html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escape(title)}</title><meta name="description" content="${escape(description)}">
<meta property="og:title" content="${escape(title)}"><meta property="og:description" content="${escape(description)}"><meta property="og:image" content="${escape(image)}"><meta property="og:url" content="${canonical}"><meta property="og:locale" content="ko_KR"><meta name="twitter:card" content="summary_large_image">
<link rel="canonical" href="${canonical}"><link rel="icon" href="${prefix}favicon.svg" type="image/svg+xml"><link rel="stylesheet" href="${prefix}style.css"></head>`;

const figure = (m, prefix) => `<figure class="${m.wide ? 'wide' : ''}${m.portrait ? 'portrait' : ''}">${m.type === 'video' ? `<video src="${escape(asset(m.src, prefix))}"${m.poster ? ` poster="${escape(asset(m.poster, prefix))}"` : ''} controls muted loop playsinline preload="metadata" aria-label="${escape(m.alt)}"></video>` : `<a href="${escape(asset(m.src, prefix))}" target="_blank" rel="noopener noreferrer"><img src="${escape(asset(m.src, prefix))}" alt="${escape(m.alt)}" loading="lazy" decoding="async"></a>`}<figcaption>${escape(m.caption)}</figcaption></figure>`;

// 웹과 게임 포트폴리오를 따로 보낼 수 있게 나눴다. track이 없으면 둘 다 보여 주는 원래 메인 페이지
const homeOf = track => track ? `${track}.html` : 'index.html';
const siteHeader = (prefix, track) => `<header class="site-header"><a class="site-name" href="${prefix}${homeOf(track)}">김영욱</a><nav aria-label="주 메뉴"><a href="${prefix}${homeOf(track)}#work">프로젝트</a><a href="${prefix}${homeOf(track)}#log">개발 기록</a><a href="${prefix}${homeOf(track)}#career">경력</a><a href="${escape(config.github)}" target="_blank" rel="noopener noreferrer">GitHub</a></nav></header>`;
const pdfLink = (prefix, t) => `<a href="${asset(t.pdf, prefix)}" download>${escape(t.name)} 요약 PDF</a>`;
const siteFooter = (prefix, track) => `<footer class="site-footer"><span>김영욱 (Pinut1) · ${track ? escape(config.tracks[track].name) : '웹 · 백엔드 · Unity'}</span><a href="mailto:${escape(config.email)}">${escape(config.email)}</a><a href="${escape(config.github)}" target="_blank" rel="noopener noreferrer">GitHub</a>${(track ? [config.tracks[track]] : Object.values(config.tracks)).map(t => pdfLink(prefix, t)).join('')}</footer>`;

await mkdir('dist/projects', { recursive: true });

// ── 프로젝트 상세 페이지 ─────────────────────────────
for (const project of config.projects) {
  const media = (project.media || []).filter(m => ['image', 'video'].includes(m.type));
  const cover = firstImage(project);
  const caseStudy = project.caseStudy;
  const network = project.networkCase;
  const overview = project.implementationOverview;
  const cases = project.implementationCases || [];
  const play = playHref(project, '../');
  const track = Object.keys(config.tracks).find(t => config.tracks[t].group === project.group);
  const html = `${head({ title: `${project.title} | 김영욱 포트폴리오`, description: `${project.summary} 담당: ${project.roleSummary}`, canonical: `${base}/projects/${project.id}`, image: cover ? `${base}/${cover.src.replace(/^\.\//, '')}` : `${base}/assets/portfolio-share.png`, prefix: '../' })}
<body>${siteHeader('../', track)}
<main class="page doc">
<p class="crumb"><a href="../${homeOf(track)}#work">← ${escape(config.tracks[track].name)} 프로젝트 목록</a></p>
<h1>${escape(project.title)}</h1>
<p class="lead">${escape(project.summary)}</p>
<p class="meta">${meta(project)}<br>담당: ${escape(project.roleSummary)}</p>
<p class="actions">${isHttps(project.liveUrl) ? `<a class="button" href="${escape(project.liveUrl)}" target="_blank" rel="noopener noreferrer">라이브 데모 열기</a>` : ''}${play ? `<a class="button" href="${play}">브라우저에서 바로 플레이</a>` : ''}${isHttps(project.url) ? `<a class="button secondary" href="${escape(project.url)}" target="_blank" rel="noopener noreferrer">GitHub 저장소</a>` : ''}</p>
${project.tldr ? `<section class="summary"><ul>${project.tldr.map(t => `<li>${escape(t)}</li>`).join('')}</ul></section>` : ''}
${project.tryIt ? `<section><h2>써 보는 순서</h2><ol>${project.tryIt.map(t => `<li>${escape(t)}</li>`).join('')}</ol></section>` : ''}
${media.length ? `<section><h2>화면</h2><div class="shots">${media.map(m => figure(m, '../')).join('')}</div></section>` : ''}
<section><h2>프로젝트</h2><p>${escape(project.description)}</p><ul>${project.features.map(f => `<li>${escape(f)}</li>`).join('')}</ul></section>
<section id="contributions"><h2>내가 한 일</h2>${project.evidenceNote ? `<p class="note">${escape(project.evidenceNote)}</p>` : ''}${project.contributions.map(c => `<div class="entry"><h3>${escape(c.title)}</h3><p>${escape(c.detail)} ${commitLink(c.url)}</p></div>`).join('')}</section>
${caseStudy && !network ? `<section><h2>${escape(caseStudy.title)}</h2><dl class="case">${[['문제', caseStudy.problem], ['어떻게', caseStudy.approach], ['결과', caseStudy.result]].map(([k, v]) => `<dt>${k}</dt><dd>${escape(v)}</dd>`).join('')}</dl><p>${commitLink(caseStudy.url, '근거 커밋')}</p></section>` : ''}
${network ? `<section id="network-case"><h2>${escape(network.title)}</h2><p>${escape(network.intro)}</p><ol>${network.steps.map(s => `<li><strong>${escape(s.title)}</strong> — ${escape(s.detail)}</li>`).join('')}</ol><h3>고민한 점</h3>${network.decisions.map(d => `<div class="entry"><h4>${escape(d.title)}</h4><p>${escape(d.detail)}</p></div>`).join('')}<p class="file">${escape(network.sample.file)}</p><pre><code>${escape(network.sample.code)}</code></pre><p>${escape(network.sample.explanation)}</p><h3>확인한 상황</h3><ul>${network.checks.map(c => `<li><strong>${escape(c.scenario)}</strong> — ${escape(c.expected)}</li>`).join('')}</ul><p class="note">${escape(network.verification)} ${commitLink(network.url, '근거 커밋')}</p></section>` : ''}
${cases.length ? `<section id="implementation"><h2>코드</h2><p class="note">공개 저장소의 커밋 시점 코드입니다. 제목을 누르면 펼쳐집니다.</p>${cases.map((s, i) => `<details id="implementation-${escape(s.id)}"${i === 0 ? ' open' : ''}><summary>${escape(s.title)}</summary><p class="file">${escape(s.file)} · ${s.lineStart}–${s.lineEnd}행 · ${external(s.sourceUrl, '원본')} · ${commitLink(s.url)}</p><pre><code>${escape(s.code)}</code></pre><ol>${s.steps.map(step => `<li>${escape(step)}</li>`).join('')}</ol><p><strong>왜 이렇게 했나</strong> ${escape(s.reason)}</p><p class="note">${escape(s.limit)}</p></details>`).join('')}</section>` : ''}
${overview ? `<section><h2>${escape(overview.title)}</h2><p>${escape(overview.intro)}</p>${overview.steps.map(s => `<div class="entry"><h3>${escape(s.title)}</h3><p>${escape(s.detail)}</p></div>`).join('')}<p class="note">${escape(overview.boundary)}</p></section>` : ''}
<section><h2>다른 프로젝트</h2><ul class="plain">${config.projects.filter(p => p.id !== project.id && p.group === project.group).map(p => `<li><a href="./${p.id}.html">${escape(p.title)}</a><br>${escape(p.summary)}</li>`).join('')}</ul></section>
</main>${siteFooter('../', track)}<script src="../project.js" defer></script></body></html>
`;
  await writeFile(`dist/projects/${project.id}.html`, html);
}

// ── 메인 페이지 ─────────────────────────────────────
const project = id => config.projects.find(p => p.id === id);
const RECENT_LOGS = 8;
const logItem = ([date, tag, text, url]) => `<li><time>${escape(date)}</time><span class="tag">${escape(tag)}</span><span>${escape(text)}${url ? ` ${url.includes('/commit/') ? commitLink(url) : `<a href="${escape(url.replace(base, '.'))}">보기</a>`}` : ''}</span></li>`;
const smallItem = p => `<li><a href="./projects/${p.id}.html">${escape(p.title)}</a> ${escape(p.summary)} ${isHttps(p.url) ? external(p.url, 'GitHub') : ''}</li>`;
const moreItem = m => `<li><strong>${escape(m.title)}</strong> ${escape(m.text)} ${m.links.map(([label, url]) => external(url, label)).join(' · ')}</li>`;
const group = (id, title) => {
  const all = config.projects.filter(p => p.group === id);
  const small = [...all.filter(p => p.small).map(smallItem), ...config.more.filter(m => m.group === id).map(moreItem)];
  return `<h3 class="group">${title}</h3>${all.filter(p => !p.small).map(workItem).join('')}${small.length ? `<ul class="plain small">${small.join('')}</ul>` : ''}`;
};
const workItem = project => {
  const cover = project.cover || firstImage(project);
  const play = playHref(project, './');
  return `<article class="work-item${cover ? '' : ' no-thumb'}">${cover ? `<a class="thumb" href="./projects/${project.id}.html"><img src="${escape(asset(cover.src, './'))}" alt="${escape(cover.alt)}" loading="lazy" decoding="async"></a>` : ''}<div><h4><a href="./projects/${project.id}.html">${escape(project.title)}</a></h4><p class="meta">${meta(project)}</p><p>${escape(project.summary)}</p><ul>${project.contributions.slice(0, 3).map(c => `<li>${escape(c.title)} ${commitLink(c.url)}</li>`).join('')}</ul><p class="links"><a href="./projects/${project.id}.html">자세히 보기</a>${isHttps(project.liveUrl) ? ` · ${external(project.liveUrl, '라이브 데모')}` : ''}${play ? ` · <a href="${play}">바로 플레이</a>` : ''}${isHttps(project.url) ? ` · ${external(project.url, 'GitHub')}` : ''}</p></div></article>`;
};
const home = track => {
  const view = track ? config.tracks[track] : config;
  const { main, side } = view.featured;
  const mainProject = project(main.project), sideProject = project(side.project);
  const mainHref = isHttps(mainProject.liveUrl) ? mainProject.liveUrl : playHref(mainProject, './');
  const mainLabel = isHttps(mainProject.liveUrl) ? '라이브 데모 열기' : '브라우저에서 바로 플레이';
  const sideDemo = isHttps(sideProject.liveUrl) ? `${external(sideProject.liveUrl, '라이브 데모')} · ` : sideProject.playUrl ? `<a href="${playHref(sideProject, './')}">브라우저에서 플레이</a> · ` : '';
  const timeline = track ? config.timeline.filter(([, tag]) => view.logs.includes(tag)) : config.timeline;
  const older = timeline.slice(RECENT_LOGS);
  const chooser = track ? '' : `<p class="actions">${Object.entries(config.tracks).map(([id, t]) => `<a class="button" href="./${id}.html">${escape(t.name)} 포트폴리오</a>`).join('')}</p>`;
  const work = track ? group(view.group, escape(view.name)) : `${group('web', '웹 · 백엔드')}${group('unity', 'Unity · 게임 · VR')}`;
  return `${head({ title: `김영욱 포트폴리오 | ${track ? view.name : '웹 · 백엔드 · Unity'}`, description: view.intro[0], canonical: `${base}/${track || ''}`, image: `${base}/assets/portfolio-share.png`, prefix: './' })}
<body>${siteHeader('./', track)}
<main class="page">
<section class="intro"><h1>${escape(view.headline)}</h1>${view.intro.map(p => `<p>${escape(p)}</p>`).join('')}${chooser}<p class="links"><a href="mailto:${escape(config.email)}">${escape(config.email)}</a> · ${external(config.github, 'GitHub')}</p></section>
<section class="featured"><h2>바로 써 볼 수 있는 것</h2>
<article class="lead-demo"><a href="${escape(mainHref)}" target="_blank" rel="noopener noreferrer"><img src="${escape(asset(main.image, './'))}" alt="${escape(main.alt)}"></a><h3>${escape(mainProject.title)}</h3><p class="meta">${escape(mainProject.period)} · 1인 · 공개 데모 · ${escape(mainProject.tags.join(', '))}</p><p>${escape(main.text)}</p><p class="actions"><a class="button" href="${escape(mainHref)}" target="_blank" rel="noopener noreferrer">${mainLabel}</a><a class="button secondary" href="./projects/${mainProject.id}.html">어떻게 만들었나</a></p></article>
<article class="side-demo"><img src="${escape(asset(firstImage(sideProject).src, './'))}" alt="${escape(firstImage(sideProject).alt)}" loading="lazy"><div><h3>${escape(sideProject.title)}</h3><p>${escape(side.text)}</p><p class="links">${sideDemo}<a href="./projects/${sideProject.id}.html">자세히</a></p></div></article></section>
<section id="work"><h2>프로젝트</h2>${work}</section>
<section id="how"><h2>AI와 일하는 방식</h2><dl class="career">${view.howIWork.map(([k, v]) => `<dt>${escape(k)}</dt><dd>${escape(v)}</dd>`).join('')}</dl></section>
<section id="log"><h2>개발 기록</h2><p class="note">날짜는 커밋 기록 기준입니다.</p><ol class="log">${timeline.slice(0, RECENT_LOGS).map(logItem).join('')}</ol>${older.length ? `<details><summary>이전 기록 ${older.length}개</summary><ol class="log">${older.map(logItem).join('')}</ol></details>` : ''}</section>
<section id="career"><h2>경력 · 교육</h2><dl class="career">${config.career.map(([when, what, detail]) => `<dt>${escape(when)}</dt><dd><strong>${escape(what)}</strong><br>${escape(detail)}</dd>`).join('')}</dl></section>
</main>${siteFooter('./', track)}</body></html>
`;
};
for (const track of [undefined, ...Object.keys(config.tracks)]) await writeFile(`dist/${homeOf(track)}`, home(track));

const urls = ['/', ...Object.keys(config.tracks).map(t => `/${t}`), ...config.projects.map(p => `/projects/${p.id}`)];
await writeFile('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls.map(url => `<url><loc>${base}${url}</loc></url>`).join('')}</urlset>\n`);
console.log(`Generated index, web, game, ${config.projects.length} project pages and sitemap.`);
