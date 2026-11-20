# Pinut1 — Unity 게임 클라이언트 포트폴리오

**사이트: https://my-portfolio-delta-fawn-25.vercel.app**

| 프로젝트 | 내용 | 저장소 |
|---|---|---|
| 포케체스 | 협동 PvE 오토배틀러 (6인 팀). 코어·Photon 네트워크·자동 전투·보드 담당. PC·Android | [Pinut1/PokeChess](https://github.com/Pinut1/PokeChess) |
| 동방 Bullet Rhapsody | 탄막 로그라이크 (1인 개발). BSP 맵 생성·보스 탄막·대화·세이브 | [Pinut1/TouHou_-Bullet_Rhapsody](https://github.com/Pinut1/TouHou_-Bullet_Rhapsody) |
| 미니팀 | 허브형 미니게임 컬렉션 (5인 팀). 1942 슈팅·포켓몬 배틀 미니게임 담당 | [Pinut1/MiniTeam_](https://github.com/Pinut1/MiniTeam_) |
| LSMnM VR 안전훈련 | 둥그리소프트 재직 중 산업 안전교육 VR 개발 참여 (비공개 소스) | — |

## 구성
- `dist/` — 정적 사이트 (프레임워크 없음). 프로젝트 데이터는 `dist/portfolio.config.js` 한 곳에서 관리합니다.
- `scripts/build-pages.mjs` — 설정 파일로 프로젝트별 상세 페이지와 sitemap을 만듭니다.
- `scripts/validate.mjs` — 링크·이미지·커밋 근거·PDF가 설정과 맞는지 검사합니다.
- `scripts/export-summary.py` — 지원용 요약 PDF를 만듭니다.

## 로컬 실행
```bash
npm run build   # 상세 페이지 생성 + 검증
npm run dev     # http://localhost:3000
```

설정을 바꾸면 요약 PDF를 먼저 다시 만들어야 검증을 통과합니다.
```bash
uv run --with reportlab --with pillow python scripts/export-summary.py
```
