import { readFile, writeFile, mkdir } from 'node:fs/promises';
import vm from 'node:vm';

const context = { window: {} };
vm.runInNewContext(await readFile('dist/portfolio.config.js', 'utf8'), context);
const config = context.window.portfolio;
const base = 'https://my-portfolio-delta-fawn-25.vercel.app';
const escape = value => String(value || '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const external = (url, label) => /^https:\/\//.test(url || '') ? `<a class="evidence-link" href="${escape(url)}" target="_blank" rel="noopener noreferrer">${escape(label)} ↗</a>` : '';
const mediaUrl = src => '../' + src.replace(/^\.\//, '');
await mkdir('dist/projects', { recursive: true });

for (const [index, project] of config.projects.entries()) {
  const hasSource = /^https:\/\//.test(project.url || '');
  const media = (project.media || []).filter(m => ['image', 'video'].includes(m.type));
  const firstImage = media.find(m => m.type === 'image');
  const title = `${project.title} | Pinut1 Unity 개발 포트폴리오`;
  const sections = [...(project.tldr ? [['tldr','30초 요약']] : []), ['overview','프로젝트 개요'],['contributions','본인 담당·기여'], ...(project.caseStudy ? [['case-study','문제 해결']] : []), ...(project.codeSample ? [['implementation','코드 발췌']] : []), ...(media.length ? [['media','이미지·자료']] : [])];
  const image = firstImage ? base + '/' + firstImage.src.replace(/^\.\//,'') : base + '/assets/portfolio-share.png';
  const facts = [['참여 형태',project.collaboration],['참여 기간',project.period],['플랫폼',project.platform],['담당 분야',project.roleSummary]];
  const caseStudy = project.caseStudy;
  const sample = project.codeSample;
  const implementations = project.implementationCases || [];
  const overview = project.implementationOverview;
  if (overview) sections.splice(project.tldr ? 3 : 2, 0, ['implementation-overview', '구현 업무 흐름']);
  const implementationHtml = implementations.length ? `<section id="implementation"><p class="detail-kicker">HOW IT WORKS / C#</p><h2>기능별 구현 코드</h2><p>공개 커밋에서 가져온 코드입니다. 제목을 누르면 동작 순서와 이렇게 만든 이유가 나옵니다.</p><nav class="implementation-index" aria-label="구현 기능 목록">${implementations.map(s=>`<a href="#implementation-${escape(s.id)}">${escape(s.title)}</a>`).join('')}</nav>${implementations.map((s,i)=>`<details class="implementation-case" id="implementation-${escape(s.id)}"${i===0?' open':''}><summary><strong>${escape(s.title)}</strong><span>${escape(s.purpose)}</span></summary><div class="implementation-content"><p class="code-file">${escape(s.file)} · L${s.lineStart}–${s.lineEnd}</p><pre class="code-block"><code>${escape(s.code)}</code></pre><div class="implementation-links">${external(s.sourceUrl,'이 코드의 원본 위치')}${external(s.url,'변경 커밋')}</div><h3>어떻게 동작하나요?</h3><ol>${s.steps.map(step=>`<li>${escape(step)}</li>`).join('')}</ol><h3>이렇게 구현한 이유</h3><p>${escape(s.reason)}</p><h3>범위와 고려할 점</h3><p class="code-note">${escape(s.limit)}</p></div></details>`).join('')}</section>` : sample ? `<section id="implementation"><p class="detail-kicker">CODE EXCERPT</p><h2>변경 코드로 보는 구현</h2><p class="code-file">${escape(sample.file)}</p><pre class="code-block"><code>${escape(sample.code)}</code></pre><p>${escape(sample.explanation)}</p>${external(sample.url,'커밋 전체 보기')}</section>` : '';
  const network = project.networkCase;
  if (network) sections.splice(project.tldr ? 4 : 3, 0, ['network-case', '네트워크 심화']);
  const html = `<!doctype html>
<html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escape(title)}</title><meta name="description" content="${escape(project.summary + ' ' + project.outcome)}">
<meta property="og:type" content="article"><meta property="og:title" content="${escape(title)}"><meta property="og:description" content="${escape(project.summary + ' 담당: ' + project.roleSummary)}"><meta property="og:image" content="${escape(image)}"><meta property="og:url" content="${base}/projects/${project.id}"><meta property="og:locale" content="ko_KR"><meta name="twitter:card" content="summary_large_image">
<link rel="canonical" href="${base}/projects/${project.id}"><link rel="icon" href="../favicon.svg" type="image/svg+xml"><link rel="stylesheet" href="../style.css"><link rel="stylesheet" href="../project.css"><script src="../project.js" defer></script></head>
<body><a class="skip" href="#overview">본문으로 건너뛰기</a>
<header class="header document-header"><a class="document-brand" href="../index.html">PINUT1 <span>/ UNITY CLIENT</span></a><nav aria-label="주 메뉴"><a href="../index.html#work">전체 프로젝트</a><a href="../assets/portfolio-summary.pdf" download>요약 PDF ↓</a></nav><button class="theme-toggle" aria-label="테마 전환">◐</button></header>
<main class="project-document"><div class="document-intro"><p class="detail-kicker">${escape(project.label)} / ${escape(project.year)}</p><h1>${escape(project.title)}</h1><p class="document-subtitle">${escape(project.subtitle)}</p><p class="document-summary">${escape(project.summary)}</p><p class="document-status">${escape(project.status)}</p><div class="document-actions">${project.playUrl ? `<a class="play-action" href="../${escape(project.playUrl.replace(/^\.\//, ''))}">브라우저에서 바로 플레이 ▶</a>` : ''}${external(project.url,'GitHub 저장소')}<button type="button" data-copy-url>페이지 링크 복사</button><button type="button" data-print>인쇄 / PDF 저장</button></div></div>
<div class="document-layout"><aside class="document-toc" aria-label="페이지 목차"><span>ON THIS PAGE</span><nav>${sections.map(([id,label]) => `<a href="#${id}">${label}</a>`).join('')}</nav><a class="back-link" href="../index.html#work">← 프로젝트 목록</a></aside><article class="document-body">
${project.tldr ? `<section id="tldr" class="document-tldr"><p class="detail-kicker">30-SECOND SUMMARY</p><h2>30초 요약</h2><ol>${project.tldr.map(t=>`<li>${escape(t)}</li>`).join('')}</ol></section>` : ''}
<section id="overview"><h2>프로젝트 개요</h2><dl class="project-facts">${facts.filter(([,v])=>v).map(([k,v])=>`<dt>${escape(k)}</dt><dd>${escape(v)}</dd>`).join('')}</dl><p>${escape(project.description)}</p><p class="scope-label">프로젝트 전체 구성</p><ul>${project.features.map(f=>`<li>${escape(f)}</li>`).join('')}</ul><div class="tags">${project.tags.map(t=>`<span>${escape(t)}</span>`).join('')}</div></section>
<section id="contributions"><p class="detail-kicker">MY CONTRIBUTION</p><h2>본인 담당 · 기여 내용</h2><p class="evidence-note">${escape(project.evidenceNote || '아래는 공개 커밋으로 확인할 수 있는 구현 사례입니다.')}</p>${project.contributions.map(c=>`<article class="contribution-entry"><h3>${escape(c.title)}</h3><p>${escape(c.detail)}</p>${external(c.url,'작업 커밋 보기')}</article>`).join('')}</section>
${caseStudy ? `<section id="case-study"><p class="detail-kicker">PROBLEM → SOLUTION</p><h2>${escape(caseStudy.title)}</h2><dl class="case-grid">${[['문제',caseStudy.problem],['접근',caseStudy.approach],['반영한 변화',caseStudy.result]].map(([k,v])=>`<dt>${k}</dt><dd>${escape(v)}</dd>`).join('')}</dl>${external(caseStudy.url,'변경 내용 보기')}</section>` : ''}
${network ? `<section id="network-case"><p class="detail-kicker">NETWORK DEEP DIVE</p><h2>${escape(network.title)}</h2><p>${escape(network.intro)}</p><p class="evidence-note">${escape(network.basis)}</p>${external(network.url,'근거 커밋 · 변경 코드 보기')}<h3 class="network-heading">복구 흐름</h3><ol class="network-flow">${network.steps.map(s=>`<li><h4>${escape(s.title)}</h4><p>${escape(s.detail)}</p></li>`).join('')}</ol><h3 class="network-heading">설계 선택과 고려한 점</h3>${network.decisions.map(d=>`<article class="contribution-entry"><h4>${escape(d.title)}</h4><p>${escape(d.detail)}</p></article>`).join('')}<h3 class="network-heading">결과 재적용과 보상 처리를 나누는 코드</h3><p class="code-file">${escape(network.sample.file)}</p><pre class="code-block"><code>${escape(network.sample.code)}</code></pre><p>${escape(network.sample.explanation)}</p><h3 class="network-heading">추가 실행 검증 시나리오</h3><p class="verification-note">${escape(network.verification)}</p><div class="network-checks">${network.checks.map(c=>`<article><span class="check-status">코드로 확인</span><h4>${escape(c.scenario)}</h4><p>${escape(c.expected)}</p></article>`).join('')}</div></section>` : ''}
${implementationHtml}
${overview ? `<section id="implementation-overview"><p class="detail-kicker">IMPLEMENTATION / PUBLIC SCOPE</p><h2>${escape(overview.title)}</h2><p>${escape(overview.intro)}</p>${overview.steps.map(s=>`<article class="contribution-entry"><h3>${escape(s.title)}</h3><p>${escape(s.detail)}</p></article>`).join('')}<p class="code-note">${escape(overview.boundary)}</p></section>` : ''}
${media.length ? `<section id="media"><p class="detail-kicker">PROJECT MEDIA</p><h2>이미지 · 프로젝트 자료</h2><p class="media-help">이미지를 선택하면 원본 크기로 열립니다.</p><div class="document-gallery">${media.map((m,i)=>m.type === 'video' ? `<figure class="media-video"><video src="${escape(mediaUrl(m.src))}"${m.poster ? ` poster="${escape(mediaUrl(m.poster))}"` : ''} autoplay muted loop playsinline preload="metadata" aria-label="${escape(m.alt)}"></video><figcaption><span>${escape(m.label || 'GAMEPLAY CLIP')}</span>${escape(m.caption)}</figcaption></figure>` : `<figure><a href="${escape(mediaUrl(m.src))}" target="_blank" rel="noopener noreferrer" aria-label="${escape(m.alt)} 원본 크기로 보기"><img src="${escape(mediaUrl(m.src))}" alt="${escape(m.alt)}" loading="lazy" decoding="async"></a><figcaption><span>${escape(m.label || 'PROJECT SCREENSHOT')}</span>${escape(m.caption)}</figcaption></figure>`).join('')}</div></section>` : ''}
<section class="document-next"><h2>다른 프로젝트</h2><div>${config.projects.filter(p=>p.id!==project.id).map(p=>`<a href="./${p.id}.html">${escape(p.title)} ↗</a>`).join('')}</div></section>
</article></div></main><footer class="section-wrap"><span>Pinut1 / Unity 클라이언트 개발</span><a href="${escape(config.github)}" target="_blank" rel="noopener noreferrer">GitHub ↗</a><a href="#">맨 위로 ↑</a></footer><p class="document-feedback" role="status" aria-live="polite"></p></body></html>`;
  await writeFile(`dist/projects/${project.id}.html`, html);
}
const urls = ['/', ...config.projects.map(p=>`/projects/${p.id}`)];
await writeFile('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls.map(url=>`<url><loc>${base}${url}</loc></url>`).join('')}</urlset>\n`);
console.log(`Generated ${config.projects.length} standalone project pages and sitemap.`);
