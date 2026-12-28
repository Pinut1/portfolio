import { readFile, access } from 'node:fs/promises';
import vm from 'node:vm';
import { createHash } from 'node:crypto';
const html = await readFile('dist/index.html', 'utf8');
const shareImage = await readFile('dist/assets/portfolio-share.png');
if (shareImage.toString('ascii', 1, 4) !== 'PNG' || shareImage.readUInt32BE(16) !== 1200 || shareImage.readUInt32BE(20) !== 630) throw new Error('Invalid sharing image dimensions');
for (const file of ['robots.txt', 'sitemap.xml']) await access(`dist/${file}`);
for (const page of [html, await readFile('dist/web.html', 'utf8'), await readFile('dist/game.html', 'utf8')]) for (const match of page.matchAll(/(?:src|href)="\.\/([^"#]+)"/g)) await access(`dist/${match[1]}`);
for (const file of ['portfolio.config.js', 'project.js']) new vm.Script(await readFile(`dist/${file}`, 'utf8'), { filename: file });
const context = { window: {} };
vm.runInNewContext(await readFile('dist/portfolio.config.js', 'utf8'), context);
const { projects, tracks, timeline } = context.window.portfolio;
// 웹 포트폴리오에는 게임이, 게임 포트폴리오에는 웹 프로젝트가 섞이지 않아야 한다
for (const [id, track] of Object.entries(tracks)) {
  const page = await readFile(`dist/${id}.html`, 'utf8');
  for (const p of projects) if (page.includes(`projects/${p.id}.html`) !== (p.group === track.group)) throw new Error(`${id} 페이지의 프로젝트 구성이 다릅니다: ${p.id}`);
}
for (const [, tag] of timeline) if (!Object.values(tracks).some(t => t.logs.includes(tag))) throw new Error(`개발 기록 분류가 없습니다: ${tag}`);
if (!projects.length || new Set(projects.map(p => p.id)).size !== projects.length) throw new Error('프로젝트 ID를 확인하세요.');
for (const project of projects) if (!project.title || !project.description || !['xr', 'game', 'web'].includes(project.art)) throw new Error('프로젝트 데이터가 올바르지 않습니다.');
for (const project of projects) {
  const detail = await readFile(`dist/projects/${project.id}.html`, 'utf8');
  if (!detail.includes(project.title) || !detail.includes('rel="canonical"') || !detail.includes('id="contributions"')) throw new Error(`Missing project document: ${project.id}`);
  for (const record of [...(project.contributions || []), ...(project.caseStudy ? [project.caseStudy] : []), ...(project.codeSample ? [project.codeSample] : [])]) {
    if (record.url) {
      if (!project.url || !record.url.startsWith(project.url + '/commit/')) throw new Error(`Invalid work evidence for ${project.id}`);
    } else if (project.sourceVisibility !== 'private') throw new Error(`Missing work evidence for ${project.id}`);
  }
  if (project.codeSample && (!project.codeSample.code || !project.codeSample.file || !project.codeSample.explanation)) throw new Error(`Incomplete code excerpt for ${project.id}`);
  if (project.networkCase) {
    const study = project.networkCase;
    if (!study.url?.startsWith(project.url + '/commit/') || !study.verification || !study.sample?.code || study.checks?.length < 1 || !detail.includes('id="network-case"')) throw new Error(`Incomplete network case for ${project.id}`);
  }
  const cases = project.implementationCases || [];
  if (new Set(cases.map(s => s.id)).size !== cases.length) throw new Error(`Duplicate implementation case: ${project.id}`);
  for (const sample of cases) {
    if (!/^[a-z0-9-]+$/.test(sample.id) || !sample.title || !sample.code || !sample.reason || !sample.limit || !sample.steps?.length || !sample.file || !(sample.lineEnd >= sample.lineStart)) throw new Error(`Incomplete implementation case: ${project.id}`);
    if (!sample.url?.startsWith(project.url + '/commit/') || !sample.sourceUrl?.startsWith(project.url + '/blob/') || !detail.includes(`id="implementation-${sample.id}"`)) throw new Error(`Missing implementation evidence: ${project.id}`);
  }
  if (project.sourceVisibility === 'private' && cases.length) throw new Error(`Private source in public case: ${project.id}`);
  for (const media of project.media || []) {
    if (!['image', 'video'].includes(media.type) || !media.alt) throw new Error(`Invalid media for ${project.id}`);
    if (media.src?.startsWith('./assets/')) await access(`dist/${media.src.slice(2)}`);
    else if (!/^https?:\/\//i.test(media.src || '')) throw new Error(`Invalid media source for ${project.id}`);
  }
}
for (const name of ['portfolio-summary', 'portfolio-web']) if ((await readFile(`dist/assets/${name}.pdf`)).toString('ascii', 0, 5) !== '%PDF-') throw new Error(`Invalid PDF: ${name}`);
const pdfSource = (await readFile('dist/assets/portfolio-summary.source.sha256', 'utf8')).trim();
if (pdfSource !== createHash('sha256').update(await readFile('dist/portfolio.config.js')).digest('hex')) throw new Error('Portfolio data changed: regenerate the summary with scripts/export-summary.py');
console.log('Build verified: static assets, JavaScript syntax, project configuration. Output: dist/');
