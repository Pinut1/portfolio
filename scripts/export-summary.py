"""Generate the public application summary (cover + one page per project).

Run from the repository root:
  uv run --with reportlab --with pillow python scripts/export-summary.py
Uses the existing public configuration only. Never reads private project files.
"""
import hashlib
import json
from pathlib import Path
from xml.sax.saxutils import escape

from PIL import Image as PILImage
from reportlab.lib import colors
from reportlab.lib.enums import TA_LEFT
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.utils import ImageReader
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, Image, PageBreak, Preformatted, KeepTogether

root = Path(__file__).resolve().parents[1]
raw = (root / 'dist/portfolio.config.js').read_text(encoding='utf-8')
config = json.loads(raw[raw.index('{'):raw.rindex('}')+1])
base = 'https://kimyoungwook.vercel.app'
font_root = Path('C:/Windows/Fonts')
pdfmetrics.registerFont(TTFont('Portfolio', str(font_root / 'malgun.ttf')))
pdfmetrics.registerFont(TTFont('PortfolioBold', str(font_root / 'malgunbd.ttf')))
pdfmetrics.registerFontFamily('Portfolio', normal='Portfolio', bold='PortfolioBold')
ink, muted, green = colors.HexColor('#18251e'), colors.HexColor('#526058'), colors.HexColor('#276544')
styles = {
    'title': ParagraphStyle('title', fontName='PortfolioBold', fontSize=27, leading=36, textColor=ink, wordWrap='CJK', spaceAfter=14),
    'h2': ParagraphStyle('h2', keepWithNext=1, fontName='PortfolioBold', fontSize=15, leading=22, textColor=ink, spaceAfter=9, wordWrap='CJK'),
    'h3': ParagraphStyle('h3', keepWithNext=1, fontName='PortfolioBold', fontSize=10, leading=16, textColor=ink, spaceAfter=4, wordWrap='CJK'),
    'body': ParagraphStyle('body', fontName='Portfolio', fontSize=9, leading=15, textColor=muted, wordWrap='CJK', spaceAfter=8),
    'small': ParagraphStyle('small', fontName='Portfolio', fontSize=7.5, leading=12, textColor=muted, wordWrap='CJK', spaceAfter=6),
    'kicker': ParagraphStyle('kicker', fontName='PortfolioBold', fontSize=8, leading=13, textColor=green, spaceAfter=9),
    'code': ParagraphStyle('code', fontName='Portfolio', fontSize=8, leading=12, textColor=ink, backColor=colors.HexColor('#f1f5f1'), borderPadding=10, spaceBefore=6, spaceAfter=13),
}
def para(text, style='body'):
    return Paragraph(escape(str(text)).replace('\n','<br/>'), styles[style])
def link(url, label):
    return Paragraph(f'<link href="{escape(url)}" color="#276544"><u>{escape(label)}</u></link>', styles['small'])
def banner(canvas, doc):
    canvas.saveState()
    canvas.setStrokeColor(colors.HexColor('#cdd6cf'))
    canvas.line(42, 34, 553, 34)
    canvas.setFont('Portfolio', 7)
    canvas.setFillColor(muted)
    canvas.drawString(42, 23, doc.footer_text)
    canvas.drawRightString(553, 23, str(doc.page))
    canvas.restoreState()

# 웹용과 Unity용을 따로 만든다. 각 PDF에는 그쪽 프로젝트만 담는다
def export(track, filename, kicker, title, lead, footer, cover, cover_width, caption):
    projects = [p for p in config['projects'] if p['group'] == config['tracks'][track]['group']]
    out = root / 'dist/assets' / filename
    doc = SimpleDocTemplate(str(out), pagesize=(595.28,841.89), rightMargin=42, leftMargin=42, topMargin=38, bottomMargin=48, title=f'김영욱 - {title}', author='김영욱')
    doc.footer_text = f'김영욱 (Pinut1) / {footer}'
    story = [para(kicker, 'kicker'), para('김영욱\n'+title,'title'), para(lead), Spacer(1,7), link(f'{base}/{track}','웹에서 보기'),link(config['github'],'GitHub / Pinut1'),link('mailto:'+config['email'],'이메일 / '+config['email']),Spacer(1,12)]
    with PILImage.open(root / 'dist/assets' / cover) as im:
        cover_height = cover_width * im.height / im.width
    story += [Image(str(root / 'dist/assets' / cover), width=cover_width, height=cover_height, hAlign='LEFT'), Spacer(1,6), para(caption,'small'),Spacer(1,9),para('대표 작업과 담당 분야','h2')]
    for project in projects:
        story += [para(project['title'],'h3'),para(project['roleSummary'],'small')]
    story += [Spacer(1,7),para('공개 코드의 변경 기록과 문제 해결 사례를 요약했습니다. 전체 구현과 추가 이미지는 각 프로젝트 웹 페이지에서 확인할 수 있습니다.','small')]
    for project in projects:
        story += [PageBreak(),para(project['label'],'kicker'),para(project['title'],'title'),para(project['subtitle'],'small')]
        info = f"{project['collaboration']} | {project['platform']}"
        if project.get('period'):info += ' | '+project['period']
        story += [para(info,'small'),para('담당: '+project['roleSummary'],'h3')]
        if project.get('tldr'):story += [para('30초 요약','h2'),*[para(f'{i}. {t}') for i,t in enumerate(project['tldr'],1)],Spacer(1,4)]
        story += [para(project['description']),link(base+'/projects/'+project['id'],'프로젝트 상세 / 코드 / 이미지 보기')]
        if project.get('url'):story += [link(project['url'],'GitHub 저장소')]
        if project.get('playUrl'):story += [link(base+'/'+project['playUrl'].lstrip('./'),'브라우저에서 바로 플레이 (PC)')]
        if project.get('networkCase'):story += [link(base+'/projects/'+project['id']+'#network-case','심화 사례: 재접속 결과·XP 복구 / 설계 선택과 추가 검증 시나리오')]
        story += [Spacer(1,9),para('담당 구현과 기여','h2')]
        for record in project.get('contributions',[]):
            part=[para(record['title'],'h3'),para(record['detail'])]
            if record.get('url'):part.append(link(record['url'],'작업 커밋 보기'))
            story.append(KeepTogether(part))
        case = project.get('caseStudy')
        if case:
            story += [Spacer(1,10),para('문제 해결: '+case['title'],'h2')]
            for label,key in [('문제','problem'),('접근','approach'),('반영한 변화','result')]:
                story += [para(label,'h3'),para(case[key])]
        elif project['id']=='lsmnm-vr':
            story += [Spacer(1,14),para('공개 가능한 실행 화면','h2'),Image(str(root/'dist/assets/lsmnm-ppe-ui.png'),width=430,height=150.5),Spacer(1,7),para('보호구 선택 UI - 시설 배경을 제외한 공개용 발췌입니다.','small'),para('공개 범위','h2'),para('비공개 소스와 설비 전체 배치를 제외하고, 참여 업무와 허용된 UI 영역만 소개합니다. 웹 상세 페이지에서 추가 발췌 화면을 확인할 수 있습니다.')]
        if project['id'] in ['miniteam','bullet-rhapsody']:
            sample=project['codeSample']
            story += [Spacer(1,9),para('구현 코드 발췌','h2'),para(sample['file'],'small'),Preformatted(sample['code'],styles['code']),link(sample['url'],'발췌한 커밋 전체 보기 / 코드 설명은 웹 상세 참조')]
        story += [Spacer(1,7),para(project.get('evidenceNote','공개 커밋으로 확인할 수 있는 구현 사례를 요약했습니다.'),'small')]
    doc.build(story,onFirstPage=banner,onLaterPages=banner)
    print(f'Created {out}')

export('game', 'portfolio-summary.pdf', 'UNITY CLIENT / APPLICATION SUMMARY', 'Unity 클라이언트 개발 포트폴리오', config['heroDescription'], 'Unity 클라이언트 포트폴리오',
       'pokechess-hero-poster.webp', 440, '포케체스 실제 Unity 테스트 플레이. 테스트 기능으로 유닛을 배치하고 전투 영역만 잘랐습니다.')
export('web', 'portfolio-web.pdf', 'WEB · BACKEND / APPLICATION SUMMARY', '웹 · 백엔드 개발 포트폴리오', '\n'.join(config['tracks']['web']['intro']), '웹 · 백엔드 포트폴리오',
       'tableorder-both.webp', 511, config['featured']['main']['alt'])
fingerprint=hashlib.sha256((root/'dist/portfolio.config.js').read_bytes()).hexdigest()
(root/'dist/assets/portfolio-summary.source.sha256').write_text(fingerprint+'\n',encoding='ascii')
