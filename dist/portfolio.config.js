// 공개용 소개와 프로젝트 정보를 이 파일에서 수정하세요.
window.portfolio = {
  "brand": "김영욱",
  "github": "https://github.com/Pinut1",
  "heroDescription": "Unity와 C#으로 게임과 VR 훈련 콘텐츠를 만듭니다.\n접속이 끊겼다 돌아온 플레이어의 결과나 방이 모자란 맵처럼 어긋난 곳을 찾아 고친 과정을 코드와 실행 화면으로 정리했습니다.",
  "aboutLead": "플레이 흐름을 구현하고\n어긋난 상태의 원인을 찾습니다.",
  "aboutText": "둥그리소프트에서 산업 안전교육 VR(LSMnM) 개발에 참여해 훈련 진행·평가 UI 연동·시나리오 검증을 맡았습니다. 협동 오토배틀러 포케체스에서는 코어·Photon 네트워크·전투·보드를 담당했고, 동방 탄막 로그라이크는 혼자 개발 중이며 데모 끝까지 브라우저에서 플레이할 수 있습니다. 같은 회사 업무로 세명컴퓨터고등학교의 AI 활용 웹·앱 서비스 개발 강의(19일·114시간)에 보조강사로 일하며 학생들이 AI 코딩 도구로 서비스를 만들고 배포·발표까지 가는 실습을 도왔습니다.",
  "email": "iosac1111@naver.com",
  "projects": [
    {
      "id": "table-order",
      "cover": {
        "src": "./assets/tableorder-cover.webp",
        "alt": "베트남어로 보이는 손님 메뉴 화면"
      },
      "title": "한끼식당 테이블오더",
      "subtitle": "QR 주문 · 실시간 주방 · 메뉴 운영 + LLM 번역·추천",
      "category": "service",
      "label": "TABLE ORDER",
      "year": "2026",
      "tags": [
        "Flutter",
        "Node.js",
        "Supabase",
        "LLM"
      ],
      "art": "web",
      "status": "공개 소스 · 공개 데모",
      "period": "2026.12 ~ 진행 중",
      "collaboration": "1인 (AI 코딩 도구 + 다른 AI로 교차 검토)",
      "platform": "Flutter Web · Node.js(Vercel) · Supabase(Postgres·RLS·Realtime)",
      "summary": "손님이 테이블 QR로 외국어 메뉴를 보고 주문하면 사장님 화면에 한국어로 실시간으로 뜹니다. 품절·가격·번역도 사장님이 직접 관리하는 테이블오더입니다.",
      "outcome": "라이브 데모에서 손님 주문 → 사장님 실시간 접수 → 조리 → 손님 화면 반영, 사장님 품절 → 손님 화면 즉시 반영까지 동작합니다.",
      "roleSummary": "기획 · Flutter 앱 · Node API · DB 설계(RLS) · LLM 파이프라인 · 배포·운영",
      "url": "https://github.com/Pinut1/table-order",
      "liveUrl": "https://kimyoungwook-tableorder.vercel.app",
      "tldr": [
        "테이블 QR 주문 → 사장님 칸반에 실시간(한국어) → 조리·완료 → 손님 화면 \"내 주문\" 반영",
        "주문은 서버가 DB 가격·품절로 다시 계산하고 같은 주문이 동시에 다섯 번 와도 한 건만 (실제 DB에서 43개 항목으로 확인)",
        "LLM으로 영어·베트남어 메뉴 번역과 \"안 매운 걸로 든든하게\" 같은 말로 추천. AI 번역 초안은 사장님이 확인하고 저장해야 반영",
        "단계마다 다른 AI(Gemini)에게 설계·코드 검토를 맡겨 보안 문제를 찾아 고침. 검토 원문은 저장소에 공개"
      ],
      "description": "식당에서 쓰는 상황을 생각하며 만든 공개 데모입니다. 실제 매장에 납품한 서비스는 아닙니다. 손님 화면은 한국어·영어·베트남어로 보이고, 주방에는 항상 한국어로 보입니다. 손님은 로그인 없이 QR로 주문하고, 사장님은 데모 계정으로 바로 들어가 주문과 메뉴를 관리할 수 있습니다.",
      "features": [
        "손님: 테이블 QR(?table=N), 다국어 메뉴, AI 메뉴 추천, 장바구니·주문, 내 주문 상태 확인",
        "사장님: 접수 → 조리 중 → 완료 칸반(실시간), 오늘 매출·인기 메뉴, 테이블 QR 출력",
        "메뉴 관리: 품절·가격·한국어 설명 수정, AI 번역 초안 → 사장님 확인 → 저장",
        "운영: 실시간 연결 자동 복구, 매일 데모 주문·메뉴 정리(Cron), CI, 테스트 Flutter 43 · API 65"
      ],
      "evidenceNote": "AI 코딩 도구(Claude Code)로 만들었습니다. 무엇을 만들고 어떤 위험을 막을지는 제가 정했고 단계마다 Gemini에게 설계·코드 검토를 맡긴 뒤 지적은 제가 판단해 고쳤습니다. 커밋에 공동 작성 표기가 남아 있습니다.",
      "contributions": [
        {
          "title": "가격 조작·중복 주문을 DB가 막게",
          "detail": "손님은 메뉴 id와 수량만 보내고, 가격과 품절은 DB 함수가 다시 계산합니다. (매장, 주문 키) UNIQUE 덕분에 같은 주문이 동시에 와도 한 건만 저장됩니다. 품절 변경과 겹치지 않도록 주문하는 동안에는 메뉴 행을 잠급니다.",
          "url": "https://github.com/Pinut1/table-order/commit/5c2e76d1c688b8970b74e1a09df2d00ca4f6a0c0"
        },
        {
          "title": "손님 조회용 토큰을 사장님 계정에서 볼 수 없게",
          "detail": "DB 설계 초안에서는 손님의 주문 조회용 토큰이 주문 표에 있었습니다. 데모 사장님 계정은 누구나 쓰므로 그대로 만들면 토큰이 노출될 수 있었습니다. DB에 적용하기 전 Gemini 검토에서 이 문제를 찾아 토큰을 별도 표로 나눴습니다.",
          "url": "https://github.com/Pinut1/table-order/commit/5c2e76d1c688b8970b74e1a09df2d00ca4f6a0c0"
        },
        {
          "title": "사람이 확인하는 AI 번역",
          "detail": "번역마다 \"번역할 때의 한국어 원문 해시\"를 저장합니다. 사장님이 한국어를 고치면 그 번역은 손님에게 숨깁니다. AI 초안을 사장님이 고쳐 저장할 때도 원문이 그대로인지 한 번 더 봅니다.",
          "url": "https://github.com/Pinut1/table-order/commit/7e8e398927086e9f97596cdf4d1a8ec9fab18675"
        },
        {
          "title": "LLM이 틀리거나 느려도 주문은 계속",
          "detail": "서버는 LLM 답에서 메뉴·판매 중인 항목만 남깁니다. 답이 15초 안에 안 오면 키워드 추천과 기본 번역으로 내려갑니다. 메뉴 설명에 넣은 지시문(프롬프트 인젝션)도 데이터로만 다룹니다.",
          "url": "https://github.com/Pinut1/table-order/commit/7e8e398927086e9f97596cdf4d1a8ec9fab18675"
        },
        {
          "title": "AI가 빈 답을 주던 문제",
          "detail": "비용을 막으려고 출력 길이에 상한을 걸자 영어 번역이 빈 답으로 왔습니다. 모델이 답하기 전에 생각하는 데 상한을 다 쓴 것이 원인이었습니다. 생각 과정을 끄자 번역이 돌아왔고 걸리는 시간도 6초에서 3초로 줄었습니다.",
          "url": "https://github.com/Pinut1/table-order/commit/5b0e7ed56e70fd4029e67c3eabf5016942a370fe"
        }
      ],
      "caseStudy": {
        "title": "같은 주문이 두 번 들어가지 않게",
        "problem": "손님이 주문 버튼을 연타하거나, 응답을 못 받고 다시 누르거나, 주문 중에 장바구니를 고치면 주문이 두 번 들어가거나 엉뚱한 주문이 될 수 있습니다.",
        "approach": "장바구니마다 주문 키를 만들고 장바구니가 바뀌면 새 키를 씁니다. 서버는 매장·테이블·품목으로 만든 해시를 키와 함께 저장합니다. 같은 키로 같은 내용이 오면 처음 주문을 돌려주고 다른 내용이면 거절합니다. 동시 요청까지 막는 건 DB의 UNIQUE 제약입니다.",
        "result": "실제 DB에서 같은 주문을 동시에 5번 보내 1건만 생기는 것과 같은 키로 보낸 다른 테이블 주문이 거절되는 것을 확인했습니다. 앱 쪽 회귀 테스트가 제가 새로 만든 동시 저장 버그를 잡아낸 적도 있습니다.",
        "url": "https://github.com/Pinut1/table-order/commit/5c2e76d1c688b8970b74e1a09df2d00ca4f6a0c0"
      },
      "media": [
        {
          "type": "image",
          "src": "./assets/tableorder-both.webp",
          "alt": "왼쪽은 손님이 보는 베트남어 메뉴, 오른쪽은 주문이 한국어로 뜨는 사장님 화면",
          "caption": "왼쪽은 손님이 보는 베트남어 메뉴, 오른쪽은 들어온 주문이 한국어로 뜨는 사장님 화면입니다.",
          "wide": true
        },
        {
          "type": "image",
          "src": "./assets/tableorder-menu-admin.webp",
          "alt": "사장님 메뉴 관리 화면. 메뉴마다 품절 스위치, 수정 버튼, 영어·베트남어 번역 상태와 AI 번역 초안 버튼이 있습니다.",
          "caption": "메뉴 관리 — 품절·가격·설명 수정, 언어별 번역 상태와 AI 번역 초안."
        },
        {
          "type": "image",
          "src": "./assets/tableorder-owner.webp",
          "alt": "사장님 화면. 접수 2건, 조리 중 2건, 완료 1건이 칸별로 나뉘어 있고 위에는 오늘 주문 수와 매출, 많이 팔린 메뉴가 보입니다.",
          "caption": "사장님 화면. 손님 주문이 실시간으로 들어오면 접수 → 조리 중 → 완료로 넘깁니다. 주방에는 항상 한국어 메뉴명."
        },
        {
          "type": "image",
          "src": "./assets/tableorder-guest-vi.webp",
          "alt": "베트남어 손님 화면. 아래에 내 주문 #0995 조리 중(Đang nấu)이 보입니다.",
          "caption": "손님 화면(베트남어). QR로 들어와 주문하면 아래 \"내 주문\"의 진행 상태가 바뀝니다.",
          "portrait": true
        },
        {
          "type": "image",
          "src": "./assets/tableorder-soldout.webp",
          "alt": "영어 손님 화면에서 김치찌개 카드가 흐려지고 Sold out 배지가 붙어 있습니다.",
          "caption": "사장님이 품절을 켜면 손님 화면에 새로고침 없이 \"Sold out\"이 뜨고 담기가 막힙니다.",
          "portrait": true
        }
      ],
      "tryIt": [
        "라이브 데모에서 아래쪽 \"사장님 화면\"을 열고 \"체험 사장님으로 로그인\"을 누릅니다.",
        "\"테이블 QR\"을 휴대폰으로 찍거나 손님 화면에서 메뉴를 담아 주문합니다.",
        "사장님 화면에 주문이 뜨면 \"조리 시작\"을 눌러 보세요. 손님 화면의 상태가 바뀝니다."
      ],
      "group": "web"
    },
    {
      "id": "hankki-web",
      "cover": {
        "src": "./assets/hankki-cover.webp",
        "alt": "한끼식당 홈페이지 첫 화면"
      },
      "title": "한끼식당 홈페이지",
      "subtitle": "식당 홈페이지 · 사장님 관리 화면",
      "category": "service",
      "label": "RESTAURANT SITE",
      "year": "2026",
      "tags": [
        "Next.js",
        "TypeScript",
        "React",
        "Supabase"
      ],
      "art": "web",
      "status": "공개 소스 · 공개 데모",
      "period": "2026.12",
      "collaboration": "1인 (AI 코딩 도구 + 다른 AI로 교차 검토)",
      "platform": "Next.js 16 · React 19 · Supabase(PostgreSQL) · Vercel",
      "summary": "식당 홈페이지와, 사장님이 소식과 메뉴를 직접 고치는 관리 화면입니다. 테이블오더와 메뉴 데이터를 같이 써서 한 번 품절로 바꾸면 양쪽에 반영됩니다.",
      "outcome": "사장님이 소식을 공개하거나 품절을 바꾸면 홈페이지에 바로 보입니다.",
      "roleSummary": "홈페이지 · 관리 화면 · DB 권한 · 테스트 · 배포",
      "url": "https://github.com/Pinut1/hankki-web",
      "liveUrl": "https://kimyoungwook-hankki.vercel.app",
      "tldr": [
        "손님은 메뉴와 소식을 한국어나 영어로 보고, 사장님은 미리 보며 소식을 쓰고 공개하거나 내림",
        "화면은 캐시해 빠르게 보여 주고, 저장하면 바뀐 부분의 캐시만 버려 바로 반영",
        "두 창에서 같은 글을 고치면 나중 저장이 먼저 저장한 글을 덮어쓰지 않음",
        "단위 테스트 49개와 브라우저 테스트 24개를 GitHub Actions에서 실행"
      ],
      "description": "가상의 식당으로 만든 공개 데모이고 실제로 영업하는 곳은 아닙니다. 메뉴를 따로 복사하지 않고 테이블오더 서버의 것을 그대로 읽고 씁니다. 체험 로그인으로 관리 화면을 써 볼 수 있고, 바꾼 내용은 매일 새벽 처음 상태로 돌아갑니다.",
      "features": [
        "홈페이지: 소개, 메뉴(종류·맵지 않은 것·채식), 소식. 한국어와 영어, 다크 모드, 휴대폰 화면",
        "소식 관리: 미리보기, 작성 중과 공개, 영어 글. 로그인이 끝나거나 인터넷이 끊겨도 쓰던 내용이 남음",
        "메뉴 관리: 가격과 품절. 바꾼 값만 저장해서 테이블오더에서 고친 가격을 되돌리지 않음"
      ],
      "evidenceNote": "AI 코딩 도구(Claude Code)로 만들고 Gemini에게 검토를 맡겼습니다. 배포한 뒤 저장, 동시 수정, 권한, 캐시 코드를 다시 읽으며 정리했습니다. 커밋에 공동 작성 표기가 있고 검토 기록은 저장소 docs/review에 있습니다.",
      "contributions": [
        {
          "title": "저장하면 바로 바뀌는 홈페이지",
          "detail": "소식과 메뉴 캐시에 서로 다른 이름표를 붙였습니다. 소식을 고치면 소식 캐시만 버리고 메뉴 캐시는 그대로 씁니다. 테이블오더 서버가 잠깐 멈춰도 만들어 둔 메뉴 화면이 보입니다. 다만 저장한 직후에 서버가 멈추면 보여 줄 옛 화면이 없어 오류 화면이 나옵니다.",
          "url": "https://github.com/Pinut1/hankki-web/commit/a1b2a21c752cc4e5870b06e13c5fdcf3a47c45b5"
        },
        {
          "title": "DB가 한 번 더 막는 권한",
          "detail": "손님은 공개된 글만 읽고 사장님은 자기 매장 글만 고칠 수 있게 PostgreSQL RLS 규칙을 두었습니다. 웹 코드에서 조건을 빠뜨려도 작성 중인 글은 손님에게 나가지 않습니다. 배포한 DB에 조건 없이 직접 물어봐서 공개된 글만 나오는 것을 확인했습니다.",
          "url": "https://github.com/Pinut1/hankki-web/commit/a1b2a21c752cc4e5870b06e13c5fdcf3a47c45b5"
        },
        {
          "title": "검토로 찾은 서버 오류",
          "detail": "Gemini 검토에서 /admin2처럼 없는 주소로 들어가면 404가 아니라 500 오류가 난다는 것을 찾았습니다. 먼저 실패하는 테스트로 재현한 뒤 고쳤습니다.",
          "url": "https://github.com/Pinut1/hankki-web/commit/1df8eb63ac1439f96ac13b98869cbd632eb04c27"
        }
      ],
      "caseStudy": {
        "title": "두 창에서 같은 글을 고치면",
        "problem": "사장님이 PC와 휴대폰에서 같은 글을 열어 두고 차례로 저장하면, 나중 저장이 먼저 저장한 내용을 지울 수 있습니다.",
        "approach": "글마다 버전 번호를 두고, 글을 열 때 읽은 번호와 같을 때만 고치게 했습니다. 번호 확인과 저장을 요청 하나로 처리해 그 사이에 다른 저장이 끼어들지 못합니다.",
        "result": "배포한 DB에서 같은 버전으로 동시에 저장해 한쪽만 성공하는 것을 확인했습니다. 막힌 쪽에는 덮어쓰지 않았다고 알리고 쓰던 내용은 화면에 남겨 둡니다.",
        "url": "https://github.com/Pinut1/hankki-web/commit/a1b2a21c752cc4e5870b06e13c5fdcf3a47c45b5"
      },
      "media": [
        {
          "type": "image",
          "src": "./assets/hankki-home.webp",
          "alt": "한끼식당 홈페이지 첫 화면. 소개 문장 아래에 메뉴 보기와 QR 주문 해 보기 버튼, 오늘의 식사가 있습니다.",
          "caption": "손님이 보는 홈페이지. 메뉴는 테이블오더와 같은 데이터입니다.",
          "wide": true
        },
        {
          "type": "image",
          "src": "./assets/hankki-editor.webp",
          "alt": "사장님이 소식을 쓰는 화면. 왼쪽에서 제목과 내용을 쓰면 오른쪽에 미리보기가 나옵니다.",
          "caption": "소식 쓰기. 오른쪽에 손님에게 보일 모습이 바로 나옵니다."
        },
        {
          "type": "image",
          "src": "./assets/hankki-menu-admin.webp",
          "alt": "메뉴마다 가격 칸과 품절 표시, 저장 버튼이 있는 관리 화면",
          "caption": "메뉴 관리. 여기서 바꾼 가격과 품절은 테이블오더에도 반영됩니다."
        },
        {
          "type": "image",
          "src": "./assets/hankki-guest-en.webp",
          "alt": "휴대폰 크기의 영어 메뉴 화면",
          "caption": "휴대폰에서 본 영어 메뉴.",
          "portrait": true
        }
      ],
      "tryIt": [
        "관리 화면(/admin/login)에서 \"체험 로그인\"을 누릅니다.",
        "\"새 소식 쓰기\"로 글을 써서 공개하거나 메뉴에서 품절을 켭니다.",
        "홈페이지를 새로고침하면 바뀐 내용이 보입니다."
      ],
      "group": "web"
    },
    {
      "id": "tableorder-nest",
      "title": "TableOrder Nest",
      "subtitle": "로그인과 권한이 있는 주문 API",
      "category": "service",
      "label": "AUTH & ORDER API",
      "year": "2026",
      "tags": [
        "NestJS",
        "Prisma",
        "PostgreSQL",
        "JWT"
      ],
      "art": "web",
      "status": "공개 소스",
      "period": "2026.12",
      "collaboration": "1인 (AI 코딩 도구 + 다른 AI로 교차 검토)",
      "platform": "NestJS 12 · Prisma 7 · PostgreSQL",
      "summary": "테이블오더의 주문 API를 NestJS로 다시 만들고, 직원 로그인과 권한을 JWT로 직접 구현한 서버입니다.",
      "outcome": "테스트 31개가 GitHub Actions에서 통과합니다.",
      "roleSummary": "API · 로그인과 권한 · DB 설계 · 테스트",
      "url": "https://github.com/Pinut1/tableorder-nest",
      "tldr": [
        "외부 서비스에 맡겼던 로그인을 JWT로 직접 구현하고 사장님과 직원의 권한을 나눔",
        "단위 테스트 5개와 실제 PostgreSQL에 붙는 테스트 26개를 GitHub Actions에서 실행",
        "NestJS와 Prisma는 이 프로젝트로 처음 다룸"
      ],
      "description": "테이블오더는 로그인을 Supabase에 맡겼습니다. 이 프로젝트에서는 주문 규칙을 NestJS와 Prisma로 옮기면서 로그인도 직접 만들었습니다. 화면 없이 API와 테스트만 있습니다.",
      "features": [
        "로그인: 15분짜리 액세스 토큰과, 갱신할 때마다 바뀌는 리프레시 토큰",
        "권한: 가격과 품절은 사장님만 변경, 주문 처리는 직원도 가능",
        "주문: 같은 주문이 동시에 와도 한 건만 저장, 금액은 DB 가격으로 계산",
        "Swagger 문서와 요청 제한"
      ],
      "evidenceNote": "AI 코딩 도구(Claude Code)와 함께 만들었고 커밋에 공동 작성 표기가 남아 있습니다. 완성한 뒤 Gemini에게 코드 리뷰를 맡겼습니다.",
      "contributions": [
        {
          "title": "표시를 빠뜨려도 열리지 않는 API",
          "detail": "로그인 확인을 모든 API에 걸고, 손님이 쓰는 API에만 공개 표시를 붙였습니다. 새 API에 표시를 빠뜨리면 열리는 대신 막힙니다. 직원의 매장은 주소가 아니라 토큰에서 읽어, 다른 매장 주문을 볼 수 없습니다.",
          "url": "https://github.com/Pinut1/tableorder-nest/commit/dc7f3378f1ff9f2758ec1328ec03c5bd0f47ae7e"
        },
        {
          "title": "이미 쓴 토큰이 다시 오면 세션 끊기",
          "detail": "리프레시 토큰은 갱신할 때마다 새것으로 바꾸고 DB에는 해시만 둡니다. 이미 쓴 토큰이 다시 오면 누가 훔쳤을 수 있으니 그 세션을 끊습니다.",
          "url": "https://github.com/Pinut1/tableorder-nest/commit/dc7f3378f1ff9f2758ec1328ec03c5bd0f47ae7e"
        },
        {
          "title": "접수된 주문에 품절이라고 답하던 문제",
          "detail": "같은 주문 두 개가 동시에 오고, 하나가 저장된 직후 메뉴가 품절되면 나머지 하나는 품절 응답을 받았습니다. Gemini 리뷰에서 나온 이 상황을 테스트로 재현하고, 실패로 답하기 전에 저장된 주문이 있는지 한 번 더 확인하게 고쳤습니다.",
          "url": "https://github.com/Pinut1/tableorder-nest/commit/8ed1bdd1194358a21b543cff2f59fa7e69148ce3"
        }
      ],
      "media": [],
      "group": "web"
    },
    {
      "id": "tableorder-dotnet",
      "title": "TableOrder .NET",
      "subtitle": "C# 주문 API",
      "category": "service",
      "label": "ORDER API",
      "year": "2026",
      "tags": [
        "C#",
        "ASP.NET Core",
        "PostgreSQL",
        "xUnit"
      ],
      "art": "web",
      "status": "공개 소스",
      "period": "2026.12",
      "collaboration": "1인 (AI 코딩 도구 + 다른 AI로 교차 검토)",
      "platform": ".NET 10 · EF Core · PostgreSQL",
      "summary": "테이블오더의 주문 API를 C#으로 다시 만든 서버입니다. 동시에 들어온 주문과 품절 처리를 실제 PostgreSQL에서 테스트합니다.",
      "outcome": "테스트 57개가 GitHub Actions에서 통과합니다.",
      "roleSummary": "API · DB 설계 · 테스트",
      "url": "https://github.com/Pinut1/tableorder-dotnet",
      "tldr": [
        "테이블오더와 같은 주문 규칙을 .NET 10, EF Core, PostgreSQL로 구현",
        "단위 테스트 30개와 실제 PostgreSQL에 붙는 통합 테스트 27개를 GitHub Actions에서 실행",
        "ASP.NET Core와 EF Core는 이 프로젝트로 처음 다룸"
      ],
      "description": "Node.js로 만든 테이블오더의 주문 처리를 C#으로 옮기며 .NET 백엔드를 익힌 프로젝트입니다. 화면 없이 API와 테스트만 있습니다.",
      "features": [
        "주문: 서버가 DB 가격으로 금액을 다시 계산하고 주문 당시 이름과 단가를 남김",
        "동시 요청: 같은 주문 키로 여러 번 와도 한 건만 저장",
        "사장님 기능: 매장별 키로 구분, 주문 상태 변경, 가격과 품절 변경",
        "요청 제한과 JSON 오류 응답"
      ],
      "evidenceNote": "AI 코딩 도구(Claude Code)와 함께 만들었고 커밋에 공동 작성 표기가 남아 있습니다. Gemini 리뷰 원문은 저장소 docs/review에 있습니다.",
      "contributions": [
        {
          "title": "품절로 바꾸는 중에 들어온 주문",
          "detail": "주문할 메뉴 행을 잠근 뒤 품절을 확인합니다. 테스트에서는 사장님의 품절 변경을 커밋 전 상태로 붙잡아 두고, 그 사이 들어온 주문이 기다렸다가 품절 응답을 받는지 확인합니다.",
          "url": "https://github.com/Pinut1/tableorder-dotnet/commit/1467f0e05345ccaae92ea156015f2c64d80851e4"
        },
        {
          "title": "통합 테스트가 찾은 기본 키 문제",
          "detail": "메뉴 id가 전체에서 하나뿐이어야 해서 두 매장이 같은 \"cola\"를 가질 수 없었습니다. 매장마다 메뉴를 만드는 테스트가 실패하면서 알게 되어 매장과 메뉴 id를 묶은 복합 키로 고쳤습니다.",
          "url": "https://github.com/Pinut1/tableorder-dotnet/commit/4454e541a1f825ba9f552a2f3c137839dbf39652"
        },
        {
          "title": "리뷰로 고친 것",
          "detail": "프록시 뒤에서 모든 손님이 같은 IP로 보여 요청 제한이 함께 걸리던 문제와, 매장을 지우면 주문 기록도 지워지던 설정을 고쳤습니다.",
          "url": "https://github.com/Pinut1/tableorder-dotnet/commit/1467f0e05345ccaae92ea156015f2c64d80851e4"
        }
      ],
      "media": [],
      "group": "web"
    },
    {
      "id": "tft-stats",
      "title": "TFT Stats KR",
      "subtitle": "게임 전적·통계 웹",
      "category": "service",
      "label": "GAME STATS",
      "year": "2026",
      "tags": [
        "Next.js",
        "TypeScript",
        "PostgreSQL",
        "GitHub Actions"
      ],
      "art": "web",
      "status": "공개 소스 · 데이터 수집 중단",
      "period": "2026.04 ~ 2026.05",
      "collaboration": "1인",
      "platform": "Next.js · Supabase(PostgreSQL) · GitHub Actions",
      "summary": "롤토체스 상위 랭커의 경기를 모아 덱 통계를 보여 주던 웹 서비스입니다. 외부 API를 자주 불러 생긴 문제를 정기 수집으로 바꿔 풀었습니다. 데이터 수집은 2026년 5월 이후 멈춰 있습니다.",
      "outcome": "2시간마다 수집해 저장하고 웹은 저장된 결과만 읽게 했습니다.",
      "roleSummary": "기획 · 웹 화면 · 데이터 수집 · DB",
      "url": "https://github.com/Pinut1/tft-stats",
      "tldr": [
        "Riot API로 상위 랭커 경기를 모아 PostgreSQL에 저장",
        "GitHub Actions로 2시간마다 자동 수집(2026.04.29 ~ 05.22)",
        "지금은 수집이 멈춰 있어 라이브 링크 대신 코드를 공개"
      ],
      "description": "전적 검색과 덱 통계를 보여 주는 웹 서비스입니다. 외부 데이터를 언제, 얼마나 가져올지 정하는 일이 가장 어려웠습니다.",
      "features": [
        "소환사 전적 검색과 경기 상세",
        "상위 랭커 경기로 만든 덱·유닛 통계",
        "2시간마다 자동 수집",
        "모바일 화면 대응"
      ],
      "evidenceNote": "라이브 사이트는 데이터 수집이 멈춰 전적 검색과 통계가 동작하지 않습니다. 해결 과정은 공개 커밋에서 볼 수 있습니다.",
      "contributions": [
        {
          "title": "페이지가 열릴 때마다 API를 부르지 않게",
          "detail": "방문할 때마다 Riot API를 불러 할당량이 금방 바닥났습니다. 수집과 화면을 나눠 GitHub Actions가 2시간마다 모아 DB에 저장하고 웹은 저장된 결과만 읽게 했습니다.",
          "url": "https://github.com/Pinut1/tft-stats/commit/1173ef6"
        },
        {
          "title": "빌드할 때 새던 API 호출",
          "detail": "배포를 위해 빌드하는 동안에도 API를 불러 할당량을 쓰고 있었습니다. 빌드 중에는 부르지 않게 하고 요청 한도(429) 응답도 처리했습니다.",
          "url": "https://github.com/Pinut1/tft-stats/commit/f5bd062"
        },
        {
          "title": "서비스 키가 브라우저로 나가지 않게",
          "detail": "DB 서비스 키를 쓰는 코드를 서버 전용으로 표시해 브라우저 파일에 섞이면 빌드가 실패하게 했습니다.",
          "url": "https://github.com/Pinut1/tft-stats/commit/c927e0c"
        }
      ],
      "media": [],
      "group": "web"
    },
    {
      "id": "pokechess",
      "title": "포케체스",
      "subtitle": "PokeChess · 협동 PvE 오토배틀러",
      "category": "strategy",
      "label": "AUTO BATTLER",
      "year": "2026",
      "tags": [
        "Unity",
        "C#",
        "Photon",
        "Android"
      ],
      "art": "game",
      "coverTitle": "POKE / CHESS",
      "coverCaption": "STRATEGY · SYNERGY · CO-OP",
      "visual": "chess",
      "status": "공개 소스 · 팬 프로젝트",
      "description": "유닛을 배치하고 조합해 전투를 진행하는 협동 PvE 오토배틀러입니다. 쇼핑·전투·결과로 이어지는 라운드 흐름과 유닛·아이템·증강 데이터가 중심입니다.",
      "features": [
        "라운드 상태 전환과 이벤트 기반 게임 진행",
        "유닛 배치·자동 전투·시너지와 증강 시스템",
        "네트워크 연결 복구를 고려한 라운드 결과 처리",
        "Android(IL2CPP·ARM64) 빌드 — 실기기 터치 조작과 PC와의 2인 접속 확인",
        "WebGL 빌드 — 설치 없이 브라우저에서 혼자 또는 둘이 플레이"
      ],
      "url": "https://github.com/Pinut1/PokeChess",
      "roleSummary": "코어 · Photon 네트워크 · 자동 전투 · 보드 시스템",
      "contributions": [
        {
          "title": "끊겼다 돌아온 플레이어를 같은 라운드로 복구",
          "detail": "연결 이탈과 전투 결과가 얽혀도 네트워크·라운드·전투 상태가 일치하도록 고쳤습니다.",
          "url": "https://github.com/Pinut1/PokeChess/commit/dd10c19740104c52da2e0cda6268597c71d84479"
        },
        {
          "title": "근접 유닛이 진영 경계를 넘어 싸우게 좌표 통합",
          "detail": "아군과 적군의 논리 좌표·표시 좌표를 하나의 연속된 전장으로 통합했습니다. 덕분에 근접 유닛이 진영 경계를 넘어 교전할 수 있습니다.",
          "url": "https://github.com/Pinut1/PokeChess/commit/b0abaa0fcb09b287b9942b17b71133d2424ea54b"
        },
        {
          "title": "유닛을 상점에 끌어다 놓아 팔기",
          "detail": "유닛을 상점 바에 놓아 판매하는 조작을 넣고 판매 가능한 영역은 색으로 표시했습니다.",
          "url": "https://github.com/Pinut1/PokeChess/commit/b4df94a9e7dde8ca08de760228ee538a5099a39a"
        },
        {
          "title": "아이템 스탯을 고정 칸에서 가변 목록으로",
          "detail": "고정 스탯 슬롯을 가변 목록으로 바꾸고 개정된 아이템 테이블을 임포트했습니다.",
          "url": "https://github.com/Pinut1/PokeChess/commit/d54bc6b731185151c4065135a6325b8092d79509"
        }
      ],
      "caseStudy": {
        "title": "끊겼다 돌아온 플레이어의 결과와 보상 맞추기",
        "problem": "전투 중 연결이 끊기면 결과 RPC를 놓칩니다. 다시 들어온 클라이언트는 이번 라운드를 이겼는지 몰랐고, 복구 과정에서 결과 이벤트를 다시 받으면 XP가 두 번 지급될 수 있었습니다.",
        "approach": "마스터가 확정 결과를 Room CustomProperties에 남기면 재입장한 클라이언트가 이를 현재 라운드와 비교해 복구합니다. 결과 이벤트를 다시 발행하는 동안에만 플래그를 켜서 일반 보상 경로를 건너뛰게 했습니다.",
        "result": "재접속한 플레이어가 같은 라운드 결과로 복귀하고, 놓친 XP는 한 번만 보정됩니다.",
        "url": "https://github.com/Pinut1/PokeChess/commit/dd10c19740104c52da2e0cda6268597c71d84479"
      },
      "media": [
        {
          "type": "image",
          "src": "./assets/pokechess-hero-poster.webp",
          "label": "UNITY TEST PLAY",
          "alt": "포케체스 자동 전투. 육각형 보드에서 아군 유닛들이 진영 경계를 넘어 적 유닛과 교전합니다.",
          "caption": "솔로 테스트 모드에서 QA 기능으로 유닛을 배치한 뒤 전투 영역만 잘라낸 자동 전투 화면입니다."
        },
        {
          "type": "image",
          "src": "./assets/pokechess-battle.webp",
          "label": "UNITY TEST PLAY",
          "alt": "포케체스 Unity 테스트 플레이. 육각형 보드에서 포켓몬 유닛이 자동 전투를 진행하며 체력과 마나가 표시됩니다.",
          "caption": "Unity 테스트 플레이에서 찍은 자동 전투 화면입니다. 유닛 배치에는 프로젝트의 테스트 기능을 썼습니다."
        },
        {
          "type": "video",
          "src": "./assets/pokechess-battle-loop.mp4",
          "poster": "./assets/pokechess-battle-loop-poster.webp",
          "label": "GAMEPLAY CLIP",
          "alt": "포케체스 자동 전투 녹화. 아군 유닛 7기가 진영 경계를 넘어 적 유닛과 교전합니다.",
          "caption": "자동 전투 녹화 — Unity 에디터 솔로 테스트 모드에서 QA 기능으로 유닛 7기를 배치하고 1-1 라운드를 진행했습니다."
        },
        {
          "type": "video",
          "src": "./assets/pokechess-android.mp4",
          "poster": "./assets/pokechess-android.webp",
          "label": "ANDROID DEVICE",
          "alt": "포케체스 Android 실기기 녹화. 갤럭시 폰에서 터치로 상점 유닛을 구매하고 벤치와 보드에 배치합니다. 상대 자리에는 PC 에디터로 접속한 파트너가 보입니다.",
          "caption": "Galaxy S26 실기기에서 터치로 구매·배치하는 Android 플레이 화면입니다. 파트너 자리는 PC Unity 에디터로 같은 Photon 방에 접속했습니다."
        },
        {
          "type": "image",
          "src": "./assets/pokechess-board.webp",
          "label": "UNITY TEST PLAY",
          "alt": "포케체스 준비 단계. 보드에 배치한 유닛과 벤치, 시너지 목록 및 상점 카드가 보입니다.",
          "caption": "유닛 배치·시너지·상점 — 테스트 기능으로 유닛을 배치한 실제 Unity 실행 화면입니다."
        },
        {
          "type": "image",
          "src": "./assets/pokechess-augment.webp",
          "label": "UNITY TEST PLAY",
          "alt": "포케체스 전투 종료 후 증강 선택 화면. 세 장의 증강 카드 중 하나를 고릅니다.",
          "caption": "같은 테스트 실행에서 전투가 끝난 직후에 뜬 증강 선택 화면입니다."
        }
      ],
      "platform": "PC · Android · Web",
      "playUrl": "./play/pokechess/",
      "collaboration": "팀 프로젝트 · 6명 (아트 2 · 기획 2 · 프로그래밍 2)",
      "evidenceNote": "담당 분야는 팀의 역할 분담 문서, 작업 내용은 공개 커밋이 근거입니다. 코드는 AI 코딩 도구와 함께 작성했고, 커밋에 Claude 공동 작성 표기가 남아 있습니다.",
      "summary": "6인 팀이 만든 2인 협동 오토배틀러입니다. 저는 코어, Photon 네트워크, 자동 전투, 보드를 맡았습니다.",
      "outcome": "재접속한 플레이어가 같은 라운드 결과와 보상으로 복귀하도록 네트워크 상태 복구를 구현했습니다.",
      "codeSample": {
        "file": "ShopManager.cs · HandleTeamRoundResolved",
        "code": "private void HandleTeamRoundResolved(TeamRoundOutcome outcome)\n{\n    if (GameManager.TryGet(out var gm) && gm.Network != null &&\n        gm.Network.IsApplyingReconnectRoundResultCatchup)\n    {\n        Debug.Log(\"[LevelXP] 재접속 결과 복구 — NetworkManager가 누락 XP를 보정했으므로 중복 지급 스킵\");\n        return;\n    }\n\n    AddXp(_roundXpReward);\n}",
        "explanation": "재접속 복구 중 결과 이벤트가 다시 오면 일반 XP 지급을 건너뜁니다. 누락된 XP는 NetworkManager가 따로 한 번만 보정합니다.",
        "url": "https://github.com/Pinut1/PokeChess/commit/dd10c19740104c52da2e0cda6268597c71d84479"
      },
      "networkCase": {
        "title": "재접속한 클라이언트의 라운드 결과와 보상 복구",
        "intro": "전투 중 연결이 끊기면 결과 RPC를 놓칠 수 있습니다. 다시 들어온 클라이언트가 방의 확정 상태를 읽고 같은 라운드 결과와 보상으로 복귀하게 하려고 네트워크·라운드·상점 처리를 함께 손봤습니다.",
        "url": "https://github.com/Pinut1/PokeChess/commit/dd10c19740104c52da2e0cda6268597c71d84479",
        "basis": "2026-08-22 커밋의 변경 코드를 기준으로 설명합니다.",
        "steps": [
          {
            "title": "확정 결과 보존",
            "detail": "마스터가 Room CustomProperties에 ResolvedRound·RoundOutcome·GameCleared를 남깁니다. 접속이 끊겨 RPC를 놓쳐도 재입장할 때 이 값을 읽을 수 있습니다."
          },
          {
            "title": "라운드 일치 확인",
            "detail": "복귀 시 현재 라운드와 확정 라운드를 비교합니다. 개별 전투 결과에도 BattleResultRound를 함께 기록해 이전 라운드의 값을 가려냅니다."
          },
          {
            "title": "상태와 누락 XP 복구",
            "detail": "확정된 현재 라운드라면 라운드 시작 상태를 복구합니다. 이어서 마지막 XP 지급 라운드 이후의 확정분을 보정하고 결과 이벤트를 다시 적용합니다."
          },
          {
            "title": "이벤트 중복 보상 차단",
            "detail": "결과를 다시 적용하는 동안에는 전용 플래그를 켭니다. 그러면 ShopManager가 이 구간의 일반 XP 지급을 건너뛰므로 별도 보정과 겹치지 않습니다."
          }
        ],
        "decisions": [
          {
            "title": "실시간 알림과 복구 근거 분리",
            "detail": "RPC는 상태를 즉시 알리는 데 쓰고 Room 속성에는 재접속자가 읽을 확정 상태를 보존합니다. 모든 이벤트를 순서대로 재실행하는 대신 라운드 번호와 처리 기록을 함께 확인합니다."
          },
          {
            "title": "전투 중 복귀 시 다음 라운드 합류",
            "detail": "이미 전투가 시작됐는데 내 결과가 없으면 쇼핑 단계로 강제 전환하지 않습니다. 진행 중 전투를 재실행하는 부작용을 피하려고 파트너의 전투가 끝날 때까지 기다리게 했습니다."
          },
          {
            "title": "결과 미수신을 승패로 추측하지 않기",
            "detail": "결과 대기 타이머는 재전송과 진단을 하면서 실제 결과를 기다립니다. 임의의 승패로 다음 라운드를 진행하지 않는 대신, 대기가 길어질 때의 안내와 이탈 처리가 중요해집니다."
          }
        ],
        "sample": {
          "file": "NetworkManager.cs · 재접속 결과 적용 구간 (일부 발췌)",
          "code": "ReplayRoundStartForReconnectIfNeeded(currentRound);\nGrantMissedRoundXpThrough(resolvedRound);\n\n_isApplyingReconnectRoundResultCatchup = true;\ntry { GameEvents.TeamRoundResolved((TeamRoundOutcome)outcomeValue); }\nfinally { _isApplyingReconnectRoundResultCatchup = false; }",
          "explanation": "현재 라운드와 확정 결과가 유효한지 확인한 뒤의 분기 내부입니다. 플래그는 결과 이벤트를 다시 발행하는 좁은 구간에만 켜고 finally에서 해제합니다. ShopManager와 RoundPhaseManager는 이 플래그를 읽어 보상 중복인지 단계 복구인지 가립니다."
        },
        "checks": [
          {
            "scenario": "결과 RPC를 놓친 뒤 재접속",
            "expected": "Room의 확정 결과에 맞춰 Result·Victory 상태로 복귀하고 누락 XP를 채웁니다."
          },
          {
            "scenario": "같은 라운드에서 재접속 반복",
            "expected": "마지막 XP 지급 라운드 기록과 결과 재적용 플래그가 보상 중복을 막는지 봅니다."
          },
          {
            "scenario": "이전 라운드 결과가 속성에 남은 상황",
            "expected": "BattleResultRound가 현재 라운드와 다른 결과를 현재 승패로 채택하지 않는지 확인합니다."
          },
          {
            "scenario": "쇼핑 종료 직전 이탈·전투 중 복귀",
            "expected": "준비 단계의 대기와 진행 중 전투의 종료 처리가 충돌하지 않는지 점검합니다."
          }
        ],
        "verification": "상태 보존, 라운드 식별, XP 보정, 중복 지급 방지 처리는 코드로 확인한 내용입니다. Android 실기기와 PC 에디터의 2인 접속은 아래 이미지·자료의 영상으로 볼 수 있습니다. 재접속 시나리오별 실행 영상은 없습니다."
      },
      "implementationCases": [
        {
          "id": "reconnect-xp",
          "title": "재접속 결과 재적용 시 XP 중복 방지",
          "purpose": "복구 과정의 결과 이벤트를 일반 라운드 종료 보상과 구분합니다.",
          "steps": [
            "NetworkManager는 누락된 라운드 XP를 별도로 보정합니다.",
            "결과 이벤트를 다시 적용하는 동안 IsApplyingReconnectRoundResultCatchup을 켭니다.",
            "ShopManager는 이 플래그가 켜져 있으면 일반 보상 경로를 반환하고, 정상 종료에서만 AddXp를 실행합니다."
          ],
          "reason": "상태를 복구하려고 이벤트를 다시 알리는 것과 보상을 새로 지급하는 것을 나눴습니다. 이벤트는 같은 것을 재사용합니다. 복구 때 생기는 부수 효과는 좁은 구간에서 차단합니다.",
          "limit": "HandleTeamRoundResolved 내부 발췌입니다.",
          "file": "Assets/_Project/Scripts/Managers/ShopManager.cs",
          "lineStart": 441,
          "lineEnd": 451,
          "code": "private void HandleTeamRoundResolved(TeamRoundOutcome outcome)\n{\n    if (GameManager.TryGet(out var gm) && gm.Network != null &&\n        gm.Network.IsApplyingReconnectRoundResultCatchup)\n    {\n        Debug.Log(\"[LevelXP] 재접속 결과 복구 — NetworkManager가 누락 XP를 보정했으므로 중복 지급 스킵\");\n        return;\n    }\n\n    AddXp(_roundXpReward);\n}",
          "sourceUrl": "https://github.com/Pinut1/PokeChess/blob/dd10c19740104c52da2e0cda6268597c71d84479/Assets/_Project/Scripts/Managers/ShopManager.cs#L441-L451",
          "url": "https://github.com/Pinut1/PokeChess/commit/dd10c19740104c52da2e0cda6268597c71d84479"
        },
        {
          "id": "board-coordinates",
          "title": "전투 보드 좌표 통합",
          "purpose": "화면 표시와 이동·거리 계산이 같은 전장을 쓰도록 좌표를 변환합니다.",
          "steps": [
            "GetMirroredCoords로 적의 배치를 대칭 변환합니다.",
            "행 좌표에 아군 보드 높이 _rows를 더해 적을 보드 너머에 배치합니다.",
            "함수의 반환값을 전투 배치에 쓰고 화면 전용 적 진영 오프셋은 제거했습니다."
          ],
          "reason": "같은 논리 칸에 적을 두고 화면만 이동시키던 구조를 바꿨습니다. 좌표 자체를 일치시켰기 때문에 거리 계산을 따로 보정할 필요가 없습니다.",
          "limit": "좌표 변환 함수 전체입니다. 호출부와 화면 오프셋 제거는 커밋에서 함께 볼 수 있습니다.",
          "file": "Assets/_Project/Scripts/Managers/BoardManager.cs",
          "lineStart": 310,
          "lineEnd": 315,
          "code": "public HexCoords GetEnemyBattleCoords(HexCoords coords)\n{\n    HexCoords mirrored = GetMirroredCoords(coords);\n    // row = r + floor(q/2) 이므로, 같은 q에서 r을 _rows만큼 더하면 행이 정확히 _rows칸 밀린다.\n    return new HexCoords(mirrored.q, mirrored.r + _rows);\n}",
          "sourceUrl": "https://github.com/Pinut1/PokeChess/blob/b0abaa0fcb09b287b9942b17b71133d2424ea54b/Assets/_Project/Scripts/Managers/BoardManager.cs#L310-L315",
          "url": "https://github.com/Pinut1/PokeChess/commit/b0abaa0fcb09b287b9942b17b71133d2424ea54b"
        },
        {
          "id": "shop-drop",
          "title": "상점 UI 영역에 드롭해 유닛 판매",
          "purpose": "3D 타일 배치와 Canvas 판매 영역을 구분해 드래그를 처리합니다.",
          "steps": [
            "유닛을 들고 있는지, 활성 상점 영역이 있는지부터 확인합니다.",
            "포인터가 상점 패널 안에 있고 하단 바 영역에도 들어오는지 검사합니다.",
            "Drop에서는 3D 배치 타겟을 먼저 처리하고, 타겟이 없을 때만 이 판매 영역 판정을 사용합니다."
          ],
          "reason": "ScreenSpaceOverlay UI는 3D 물리 레이캐스트와 따로 판단해야 합니다. 상점 패널과 하단 바를 함께 검사해 넓은 패널 영역이 벤치까지 덮는 문제를 줄였습니다.",
          "limit": "판매 영역 판정 함수 전체입니다. ContainsPointer는 Canvas 모드에 맞는 카메라로 RectangleContainsScreenPoint를 호출합니다. 하단 바를 찾지 못하면 상점 패널만 검사하는 폴백입니다.",
          "file": "Assets/_Project/Scripts/Core/UnitDragController.cs",
          "lineStart": 174,
          "lineEnd": 186,
          "code": "private bool IsPointerOverShopSellArea()\n{\n    if (_held == null) return false;\n\n    RectTransform area = ResolveShopSellArea();\n    if (area == null) return false;\n\n    Vector3 pointer = PointerScreenPos();\n    if (!ContainsPointer(area, pointer)) return false;\n\n    RectTransform bar = ResolveShopBar();\n    return bar == null || ContainsPointer(bar, pointer);\n}",
          "sourceUrl": "https://github.com/Pinut1/PokeChess/blob/b4df94a9e7dde8ca08de760228ee538a5099a39a/Assets/_Project/Scripts/Core/UnitDragController.cs#L174-L186",
          "url": "https://github.com/Pinut1/PokeChess/commit/b4df94a9e7dde8ca08de760228ee538a5099a39a"
        },
        {
          "id": "item-import",
          "title": "가변 아이템 스탯 임포트",
          "purpose": "기획 데이터의 여러 스탯을 목록으로 보존하고 런타임 필드에 적용합니다.",
          "steps": [
            "상위 코드에서 기존 런타임 스탯과 sourceStats를 초기화한 뒤 JSON의 stats 목록을 순회합니다.",
            "키·값·퍼센트 여부·값 존재 여부를 ItemStatModifier에 그대로 보존합니다.",
            "값이 있는 행만 ApplyGeneralItemStat으로 런타임 스탯에 매핑합니다. 값 누락과 미지원 스탯은 경고를 남깁니다."
          ],
          "reason": "원본은 고정 슬롯 수와 상관없이 가변 목록에 그대로 보존합니다. 원본 데이터와 런타임에서 지원하는 효과를 나눠 두어서 재임포트 때 어디까지 반영되는지 확인할 수 있습니다.",
          "limit": "foreach 내부 일부입니다. 모든 원본 스탯이 전투 효과로 구현된 것은 아니며 미지원 항목은 목록에만 남습니다.",
          "file": "Assets/_Project/Scripts/Editor/PokeChessImporter.cs",
          "lineStart": 318,
          "lineEnd": 327,
          "code": "so.sourceStats.Add(new ItemStatModifier\n{\n    key       = stat.key.Trim(),\n    value     = stat.value,\n    isPercent = stat.isPercent,\n    hasValue  = stat.hasValue,\n});\n\nif (stat.hasValue)\n    ApplyGeneralItemStat(so, stat.key.Trim(), stat.value, stat.isPercent);",
          "sourceUrl": "https://github.com/Pinut1/PokeChess/blob/d54bc6b731185151c4065135a6325b8092d79509/Assets/_Project/Scripts/Editor/PokeChessImporter.cs#L318-L327",
          "url": "https://github.com/Pinut1/PokeChess/commit/d54bc6b731185151c4065135a6325b8092d79509"
        }
      ],
      "period": "2026.06 ~ 2026.08",
      "tldr": [
        "6인 팀에서 코어·Photon 네트워크·자동 전투·보드를 맡은 프로그래머 2명 중 1명입니다.",
        "가장 어려웠던 문제: 전투 중 끊긴 플레이어가 돌아왔을 때 결과와 보상이 어긋나는 것. Room 속성에 확정 결과를 남겨 같은 라운드로 복귀시키고 XP 중복 지급을 막았습니다.",
        "Android 실기기와 PC 에디터가 같은 Photon 방에서 함께 플레이되는 것까지 확인했습니다."
      ],
      "group": "unity"
    },
    {
      "id": "lsmnm-vr",
      "title": "LSMnM · VR 안전훈련",
      "subtitle": "산업 안전교육 VR · 개발 실무 참여",
      "category": "xr",
      "label": "실무 참여 / VR SAFETY TRAINING",
      "year": "2026",
      "tags": [
        "Unity",
        "C#",
        "OpenXR",
        "PC VR"
      ],
      "art": "xr",
      "status": "둥그리소프트 재직 · 개발 실무",
      "description": "둥그리소프트에 재직하며 산업 안전교육용 VR 콘텐츠 LSMnM 개발에 참여했습니다. 훈련 진행 로직과 UI 연동, 시나리오 기반 기능 보완과 실행 검증이 제 몫이었습니다.",
      "features": [
        "훈련 단계와 상호작용 흐름 보완",
        "평가 결과·재학습 UI 연동",
        "수령 자료 적용과 시나리오 진행 검증"
      ],
      "roleSummary": "훈련 진행 · 평가 UI · VR 화면 문제 수정 · 검증과 빌드",
      "sourceVisibility": "private",
      "evidenceNote": "회사 프로젝트라 소스 대신 맡은 업무와 일부 화면을 소개합니다.",
      "contributions": [
        {
          "title": "훈련 진행과 평가 화면",
          "detail": "시나리오 문서와 구현을 비교해 훈련 콘텐츠 3종의 단계와 진행 조건을 정리했습니다. 필수 보호구를 모두 착용해야 현장에 들어가고, 사고 재현과 원인 학습, 재실습, 결과 화면이 끊기지 않게 이었습니다."
        },
        {
          "title": "끝까지 자동으로 진행하는 검사",
          "detail": "매번 손으로 끝까지 해 보기 어려워 정상 진행 순서를 자동으로 입력해 결과 화면까지 가는 검사를 만들었습니다. 16단계 콘텐츠를 약 9분 41초 동안 오류 없이 마쳤고, EditMode 테스트 223개도 통과했습니다."
        },
        {
          "title": "VR에서만 보이는 문제 수정",
          "detail": "긴 자막이 단어 중간에서 끊기던 문제, 안내 패널 뒤 물체가 입력을 가로채던 문제, 고개를 돌리면 화면 효과의 외곽선이 보이던 문제를 고쳤습니다."
        }
      ],
      "media": [
        {
          "type": "image",
          "src": "./assets/lsmnm-ppe-ui.png",
          "alt": "시설 배경을 제외한 보호구 선택 화면 일부. 방진복과 송기마스크, 선택 버튼이 보입니다.",
          "caption": "보호구 선택 UI — 실제 실행 화면입니다.",
          "label": "UNITY PLAY CAPTURE"
        },
        {
          "type": "image",
          "src": "./assets/lsmnm-accident-closeup.png",
          "alt": "협착 사고 재현 장면의 근접 화면. 장갑 낀 손과 설비 접촉부 일부가 보입니다.",
          "caption": "협착 사고 재현 장면입니다. 실제 실행 화면에서 손과 접촉부만 잘라냈습니다."
        }
      ],
      "url": "",
      "platform": "PC VR",
      "collaboration": "둥그리소프트 재직 · 개발 실무 참여",
      "summary": "둥그리소프트에서 개발에 참여한 산업 안전교육 VR입니다. 훈련 콘텐츠 3종의 진행과 평가, 화면 문제 수정과 검증을 맡았습니다.",
      "outcome": "훈련 결과 표시를 재학습 동작과 잇고 시나리오 진행을 점검했습니다.",
      "implementationOverview": {
        "title": "맡은 업무 흐름",
        "intro": "소스 코드는 공개할 수 없어서 맡은 기능을 입력과 결과 중심으로 설명합니다.",
        "steps": [
          {
            "title": "훈련 진행과 안내 UI",
            "detail": "진행 로직과 UI 연결을 손봤습니다. 현재 훈련 단계에 필요한 안내가 나오고 사용자 수행 흐름이 끊기지 않게 하려는 작업이었습니다."
          },
          {
            "title": "평가 표시와 재학습",
            "detail": "수행 결과를 평가 화면에 띄우고 거기서 재학습 동작으로 넘어가게 했습니다. 화면에 보이는 결과와 다음 동작이 어긋나지 않는지도 확인했습니다."
          },
          {
            "title": "자료 적용과 시나리오 확인",
            "detail": "수령한 UI·학습 자료를 넣은 뒤 단계별 진행을 따라가 봤습니다. 공용 기능을 바꾸면 다른 진행 경로에도 영향이 가는지 살폈습니다."
          }
        ],
        "boundary": "화면은 시설·공정 정보가 드러나지 않는 부분만 잘라 실었습니다."
      },
      "period": "2026.08부터 약 3개월",
      "tldr": [
        "둥그리소프트 정규직으로 약 3개월간 산업 안전교육 VR(Unity·OpenXR·PC VR) 개발에 참여했습니다.",
        "훈련 콘텐츠 3종의 단계 진행, 평가와 재학습 화면을 맡았습니다.",
        "코드와 씬은 Codex, Claude와 함께 고쳤고, 바뀐 내용과 실행 화면을 확인한 파일만 커밋했습니다."
      ],
      "group": "unity"
    },
    {
      "id": "bullet-rhapsody",
      "title": "동방 · Bullet Rhapsody",
      "subtitle": "탄막 전투와 던전 탐색 팬 게임",
      "category": "roguelike",
      "label": "BULLET HELL / ROGUELIKE",
      "year": "2026",
      "tags": [
        "Unity",
        "C#",
        "2D",
        "BSP"
      ],
      "art": "game",
      "coverTitle": "BULLET / RHAPSODY",
      "coverCaption": "PATTERNS · ROOMS · EXPLORATION",
      "visual": "bullet",
      "status": "공개 소스 · 1인 개발 · 개발 중",
      "description": "동방 세계관을 바탕으로 탄막 전투와 절차적 던전 탐색을 결합한 팬 게임입니다. 매번 다른 던전을 지나며 퍽을 골라 런마다 다른 빌드를 만들고, 보스를 잡아 다음 면으로 갑니다.",
      "features": [
        "BSP 공간 분할과 MST 기반 방·복도 연결",
        "체력 구간에 따라 바뀌는 보스 탄막 패턴",
        "전투방마다 퍽 3택1, 태그 시너지 빌드와 런 사이 영구 강화"
      ],
      "url": "https://github.com/Pinut1/TouHou_-Bullet_Rhapsody",
      "roleSummary": "기획 · 맵 생성 · 보스 탄막 · 전투 · UI · 사운드 (1인 개발)",
      "contributions": [
        {
          "title": "BSP 던전 생성",
          "detail": "맵을 BSP로 나눠 방을 배치하고 MST로 복도를 이어 매번 다른 층을 만듭니다. 복도로 이어진 깊이를 기록해 가장 먼 방을 보스방으로 정하고 상점·겜블·비밀방도 배정합니다.",
          "url": "https://github.com/Pinut1/TouHou_-Bullet_Rhapsody/commit/c15742c6d19c2a08016f12ed288293dd1a24867e"
        },
        {
          "title": "격파 후 진행이 막히는 버그 수정과 자동 점검",
          "detail": "루미아를 잡아도 포탈이 생기지 않아 2면으로 갈 수 없었습니다. 자식 보스가 isDead를 먼저 켜고 base.Die()를 불러 가드에 막혔고, 스펠카드 컷신은 보스 위에서 돌아 격파 순간 시간 복구가 끊겼습니다. 사망 마무리를 FinishDeath()로 분리하고 컷신은 GameDirector에서 돌게 고쳤습니다. 그다음 1면→2면→결산을 자동으로 진행하는 점검 스크립트로 확인했습니다.",
          "url": "https://github.com/Pinut1/TouHou_-Bullet_Rhapsody/commit/efee273"
        },
        {
          "title": "퍽·칩 빌드 (런 성장)",
          "detail": "전투방을 정리할 때마다 퍽 3장 중 1장을 고릅니다. 퍽 20종에 화력·탄막·기동·생존·사냥 태그를 달아 같은 태그 2·4개에서 시너지가 붙고 처치·피격·방 정리·구르기에 반응하는 트리거형 퍽은 RunEvents에 묶었습니다. 배율은 PlayerPerks에서 읽어 가므로 무기 데이터(공유 ScriptableObject)는 직접 바꾸지 않습니다. 무기는 기본 권총 하나로 줄여 빌드가 퍽으로만 갈리게 했습니다.",
          "url": "https://github.com/Pinut1/TouHou_-Bullet_Rhapsody/commit/e11cadf"
        },
        {
          "title": "메타 성장 (영구 강화)",
          "detail": "런에서 모은 조각으로 영원정에서 시작 퍽, 다시 뽑기, 선택지 4장, 희귀 확률 같은 강화 7종을 삽니다. 강화 창은 코드로 만들었습니다. 구매와 적용은 세이브 슬롯을 백업·복원하는 자동 점검으로 확인했습니다.",
          "url": "https://github.com/Pinut1/TouHou_-Bullet_Rhapsody/commit/a037e3b"
        },
        {
          "title": "맵이 짧게 나오던 BSP 분할 버그 수정",
          "detail": "퍽 점검 중 전투방이 없는 맵이 나와 맵 생성을 500회 자동으로 돌려 보니, 52%가 목표 방 수에 못 미치고 7%는 전투방이 아예 없었습니다. 가장 큰 영역이 더 쪼갤 수 없는 모양이면 분할이 멈추는 게 원인이었습니다. 쪼갤 수 있는 영역 중 가장 큰 것을 고르게 바꾸자 0%가 됐습니다.",
          "url": "https://github.com/Pinut1/TouHou_-Bullet_Rhapsody/commit/65de369"
        },
        {
          "title": "3면 보스 메이링",
          "detail": "무지개 고리와 기공장 노멀 패턴, 탄이 퍼졌다 멈춘 뒤 꺾여 꽃잎 모양이 되는 스펠카드, 지나간 자리에 탄을 남기는 돌진 발차기를 만들었습니다. 무지개 탄은 탄 시트의 일곱 색 칸으로 구성했고 보스 프리팹·데이터·대사 등록은 에디터 스크립트로 한 번에 처리합니다. 대화·스펠카드 일러스트는 AI 이미지 생성 도구로 만들어 배경을 지운 뒤 넣었고, 필드의 보스 모습은 아직 임시 도형입니다.",
          "url": "https://github.com/Pinut1/TouHou_-Bullet_Rhapsody/commit/f5a2249"
        },
        {
          "title": "멈춤이 겹칠 때 풀리지 않던 문제",
          "detail": "예전 로컬 작업을 지금 코드와 비교하면서 Claude·Gemini 두 에이전트에게 따로 분석을 맡기고, 두 결과를 코드로 직접 대조했습니다. 퍽 선택·대사·컷신으로 멈춘 동안 오른쪽 버튼을 누르면 불릿 타임이 멈춤을 풀던 문제, 대사 도중 보스가 사라지면 멈춤이 영영 안 풀리던 문제, 대사를 넘기는 클릭이 사격으로 새던 문제를 고쳤습니다.",
          "url": "https://github.com/Pinut1/TouHou_-Bullet_Rhapsody/commit/5a249ef"
        },
        {
          "title": "보스 탄막 패턴",
          "detail": "루미아의 DarkSpread·ShadowBolt·NightRain 패턴과 치르노 2페이즈의 반사 레이저를 만들었습니다. 체력 구간에 따라 패턴이 바뀝니다.",
          "url": "https://github.com/Pinut1/TouHou_-Bullet_Rhapsody/commit/828aa7f2bbe0ddbdce627f92ff7af0c4ec2218ce"
        },
        {
          "title": "스펠카드 컷신과 입력 차단",
          "detail": "GameDirector로 스펠카드 연출을 재생하고, 연출 중에는 플레이어 입력을 막은 뒤 끝나면 돌려줍니다.",
          "url": "https://github.com/Pinut1/TouHou_-Bullet_Rhapsody/commit/09532042ef3c3a4cd89463cde5b8d27f325adcd6"
        },
        {
          "title": "보스 대화 시스템",
          "detail": "스탠딩 일러스트와 타자기 연출을 쓰는 대화 UI를 ScriptableObject 데이터와 묶어 보스 등장 흐름에 넣었습니다.",
          "url": "https://github.com/Pinut1/TouHou_-Bullet_Rhapsody/commit/952a18cfbb2bec6f417c5e6675138ddf20a8f690"
        },
        {
          "title": "세이브 슬롯과 런 이월",
          "detail": "HP·골드·열쇠·폭탄·무기 슬롯·탄약을 씬 전환 전에 저장하고 다음 스테이지에서 복원합니다. 세이브 슬롯과 캐릭터 선택의 기반도 이때 만들었습니다.",
          "url": "https://github.com/Pinut1/TouHou_-Bullet_Rhapsody/commit/c20e0d6567fbed327b0a93f15236c818a64c4ca0"
        },
        {
          "title": "BGM·조명과 스테이지 전환",
          "detail": "필드 BGM 페이드, 플레이어 조명 제어, 스테이지 클리어 중복 호출 방어를 추가했습니다.",
          "url": "https://github.com/Pinut1/TouHou_-Bullet_Rhapsody/commit/662b3429a92cfd9f5f3c86d3c1253b314dd7bcc8"
        }
      ],
      "caseStudy": {
        "title": "보스방을 '화면상 먼 방'이 아니라 '가야 할 길이 먼 방'으로",
        "problem": "처음에는 화면 좌표로 시작방(왼쪽 아래)과 보스방(오른쪽 위)을 정했습니다. 그런데 복도는 MST로 가까운 방끼리 이어지기 때문에, 화면에서 멀어도 복도 몇 개만 지나면 보스방에 닿는 맵이 나왔습니다.",
        "approach": "방 타입 배정을 복도 연결(MST) 뒤로 옮겼습니다. Prim 방식으로 방을 하나씩 트리에 붙일 때마다 연결한 방의 깊이(depth)를 +1로 기록합니다. 그 뒤 깊이가 가장 작은 방이 시작방, 가장 큰 방이 보스방이 됩니다.",
        "result": "맵 모양이 매번 달라도 보스방은 항상 시작방에서 복도를 가장 많이 거쳐야 닿는 방이 됩니다. 그래서 플레이어는 탐색을 충분히 한 뒤에야 보스를 만납니다.",
        "url": "https://github.com/Pinut1/TouHou_-Bullet_Rhapsody/commit/c15742c6d19c2a08016f12ed288293dd1a24867e"
      },
      "media": [
        {
          "type": "image",
          "src": "./assets/bullet-rhapsody-boss.webp",
          "label": "UNITY PLAY CAPTURE",
          "alt": "동방 Bullet Rhapsody 보스전. 루미아 보스가 원형 탄막을 펼치고 플레이어가 그 아래에서 피하고 있습니다.",
          "caption": "Unity 에디터에서 실행해 캡처한 보스전 원형 탄막입니다. 보스방에 들어가려고 프로젝트의 디버그 치트(무적·이동)를 사용했습니다."
        },
        {
          "type": "video",
          "src": "./assets/bullet-rhapsody-boss-loop.mp4",
          "poster": "./assets/bullet-rhapsody-boss.webp",
          "label": "GAMEPLAY CLIP",
          "alt": "동방 Bullet Rhapsody 보스전 녹화. 보스가 체력 구간에 따라 원형·확산 탄막을 반복해서 쏩니다.",
          "caption": "보스전 녹화입니다. 대화가 끝난 뒤 이어지는 탄막 패턴이 나옵니다."
        },
        {
          "type": "image",
          "src": "./assets/bullet-rhapsody-dialogue.webp",
          "label": "BOSS DIALOGUE",
          "alt": "보스 등장 대화 화면. 레이센과 루미아 스탠딩 일러스트 아래 대사가 타자기 효과로 출력됩니다.",
          "caption": "보스 등장 대화 — 직접 연결한 대화 시스템입니다. 스탠딩 일러스트는 AI 이미지 생성 도구로 만든 그림입니다. 말하는 캐릭터가 밝게 표시되고 대사는 타자기 효과로 출력됩니다."
        }
      ],
      "platform": "PC",
      "collaboration": "1인 개발 · 동방 팬 게임",
      "summary": "혼자 개발 중인 탄막 로그라이크입니다. 1면 루미아 → 2면 치르노 → 3면 메이링 → 결산까지, 퍽을 골라 빌드를 만들며 데모 전체를 브라우저에서 플레이할 수 있습니다.",
      "outcome": "BSP·MST 맵 생성과 깊이 기반 보스방 배치, 보스 패턴과 스펠카드 연출, 퍽·시너지 빌드와 영구 강화, 대화, 세이브·이월을 직접 만들었습니다.",
      "codeSample": {
        "file": "MapGenerator.cs · AssignRoomTypes / ConnectRoomsMST 발췌",
        "code": "// MST로 방을 하나씩 붙이면서 시작방에서의 깊이를 기록\ninTree.Add(bestB);\nbestB.depth = bestA.depth + 1;\n\n// 복도 연결이 끝난 뒤 깊이로 시작방·보스방 결정\nvar startRoom = Rooms.OrderBy(r => r.depth).First();\nstartRoom.RoomType = RoomType.Start;\nvar bossRoom = Rooms.OrderBy(r => r.depth).Last();\nbossRoom.RoomType = RoomType.Boss;",
        "explanation": "화면 좌표 대신 복도로 이어진 거리(트리 깊이)로 방 역할을 정합니다. 그래서 타입 배정을 MST 연결 다음으로 옮겼습니다.",
        "url": "https://github.com/Pinut1/TouHou_-Bullet_Rhapsody/commit/c15742c6d19c2a08016f12ed288293dd1a24867e"
      },
      "evidenceNote": "1인 개발 프로젝트입니다. 코드는 AI 코딩 도구와 함께 작성했고, 2026년 4월 중순 이후 커밋에는 Claude 공동 작성 표기가 남아 있습니다. 캐릭터 일러스트는 AI 이미지 생성 도구로 만든 그림이며 직접 그리지 않았습니다. 3면 메이링은 필드의 보스 모습만 아직 임시 도형입니다.",
      "implementationCases": [
        {
          "id": "bsp-boss-room",
          "title": "복도 깊이로 시작방·보스방 정하기",
          "purpose": "MST로 방을 연결하면서 깊이를 기록하고, 가장 깊은 방을 보스방으로 정합니다.",
          "steps": [
            "Generate()에서 방 타입 배정(AssignRoomTypes)을 MST 복도 연결(ConnectRoomsMST) 뒤로 옮깁니다.",
            "트리 밖의 방 중 가장 가까운 방(bestB)을 Prim 방식으로 붙입니다. 이때 bestB의 깊이는 이미 트리에 있는 방(bestA)의 깊이에 1을 더해 기록합니다.",
            "깊이가 가장 작은 방을 시작방, 가장 큰 방을 보스방으로 정하고 나머지 방을 섞어 상점·겜블·비밀방을 배정합니다."
          ],
          "reason": "화면에서 먼 방이 실제로 걸어서도 먼 방은 아니었습니다. 플레이어가 겪는 거리는 복도로 이어진 경로라서 그 경로의 깊이를 기준으로 삼았습니다.",
          "limit": "AssignRoomTypes 함수 전체입니다(주석 처리된 이전 방식 포함). 깊이 기록 한 줄은 같은 커밋의 ConnectRoomsMST 195행입니다. 깊이 동점일 때는 OrderBy의 순서를 따릅니다.",
          "file": "Assets/Scripts/MapGeneration/MapGenerator.cs",
          "lineStart": 143,
          "lineEnd": 165,
          "code": "void AssignRoomTypes()\n{\n    // 시작방: 가장 왼쪽 아래\n    //var startRoom = Rooms.OrderBy(r => r.Center.x + r.Center.y).First();\n    //startRoom.RoomType = RoomType.Start;\n    //var startRoom = Rooms[0];\n    var startRoom = Rooms.OrderBy(r => r.depth).First();\n    startRoom.RoomType = RoomType.Start;\n    // 보스방: 가장 오른쪽 위\n    //var bossRoom = Rooms.OrderByDescending(r => r.Center.x + r.Center.y).First();\n    var bossRoom = Rooms.OrderBy(r => r.depth).Last();\n    bossRoom.RoomType = RoomType.Boss;\n\n    // 나머지 방에 특수 타입 배정\n    var remaining = Rooms.Where(r => r.RoomType == RoomType.Normal).ToList();\n    Shuffle(remaining);\n\n    int idx = 0;\n    for (int i = 0; i < shopRoomCount   && idx < remaining.Count; i++, idx++) remaining[idx].RoomType = RoomType.Shop;\n    for (int i = 0; i < gambleRoomCount  && idx < remaining.Count; i++, idx++) remaining[idx].RoomType = RoomType.Gamble;\n    for (int i = 0; i < secretRoomCount  && idx < remaining.Count; i++, idx++) remaining[idx].RoomType = RoomType.Secret;\n    // 나머지는 모두 Normal 유지\n}",
          "sourceUrl": "https://github.com/Pinut1/TouHou_-Bullet_Rhapsody/blob/c15742c6d19c2a08016f12ed288293dd1a24867e/Assets/Scripts/MapGeneration/MapGenerator.cs#L143-L165",
          "url": "https://github.com/Pinut1/TouHou_-Bullet_Rhapsody/commit/c15742c6d19c2a08016f12ed288293dd1a24867e"
        },
        {
          "id": "finish-death",
          "title": "격파 이벤트가 오지 않던 사망 처리",
          "purpose": "연출을 먼저 돌리는 보스도 OnBossDeath와 포탈까지 확실히 도달하게 합니다.",
          "steps": [
            "루미아·대요정의 Die()는 조명 복원 같은 연출을 위해 isDead를 먼저 켭니다.",
            "기존에는 연출 뒤 base.Die()를 불렀는데, 첫 줄의 isDead 가드에 막혀 OnBossDeath가 호출되지 않았습니다.",
            "가드 없는 사망 마무리를 FinishDeath()로 분리했습니다. 연출이 있는 보스는 이 함수를 부릅니다."
          ],
          "reason": "중복 사망 방지 가드는 유지한 채 '이미 죽기 시작한 보스가 마무리만 하는 경로'를 따로 열어야 했습니다.",
          "limit": "Boss.cs의 Die/FinishDeath 전체입니다. 같은 커밋에서는 스펠카드 컷신을 GameDirector에서 돌리도록 바꿨습니다. 컷신 중 격파 시 timeScale이 0에 고정되던 문제도 이것으로 고쳤습니다.",
          "file": "Assets/Scripts/Enemy/Boss.cs",
          "lineStart": 422,
          "lineEnd": 446,
          "code": "protected virtual void Die()\n{\n    if (isDead) return;\n    isDead = true;\n    FinishDeath();\n}\n\n/// <summary>\n/// 사망 마무리 (탄 소거·집계·격파 대사·OnBossDeath).\n/// 연출을 먼저 돌리려고 Die()에서 isDead를 미리 켠 자식은 base.Die() 대신 이걸 호출한다\n/// — base.Die()는 isDead 가드에 막혀 OnBossDeath가 오지 않는다.\n/// </summary>\nprotected void FinishDeath()\n{\n    StopAllCoroutines();\n\n    // 사망 시 탄막 소거\n    ClearAllBullets();\n\n    int score = bossData != null ? bossData.scoreValue : 50;\n    GameData.Instance?.AddEnemyKill(score);\n    GameData.Instance?.AddBossDefeat();\n\n    StartCoroutine(DieSequence());\n}",
          "sourceUrl": "https://github.com/Pinut1/TouHou_-Bullet_Rhapsody/blob/efee273/Assets/Scripts/Enemy/Boss.cs#L422-L446",
          "url": "https://github.com/Pinut1/TouHou_-Bullet_Rhapsody/commit/efee273"
        },
        {
          "id": "bsp-split-stall",
          "title": "쪼갤 수 있는 영역 중 가장 큰 것부터 나누기",
          "purpose": "목표 방 수에 닿을 때까지 BSP 분할이 멈추지 않게 합니다.",
          "steps": [
            "MapGenSmokeTest로 같은 시드에서 Generate()를 500회 돌려 방 수를 셌습니다. 262회(52%)가 목표 11개에 못 미쳤고 최소 3개, 36회는 전투방이 없었습니다.",
            "기존 루프는 매번 가장 큰 잎만 골랐는데, 그 잎이 가늘고 길어 더 쪼갤 수 없으면 다른 잎이 남아 있어도 분할을 멈췄습니다.",
            "넓이 순으로 잎을 돌다가 TrySplit에 성공한 첫 잎을 나눕니다. 멈추는 건 어느 잎도 나눌 수 없을 때뿐입니다. 그래도 모자라면 처음부터 다시 분할합니다(최대 20회).",
            "같은 시드로 500회 다시 돌리자 목표 미달은 0회였습니다."
          ],
          "reason": "평소 플레이에서는 맵이 조금 짧은 정도로만 보여 눈에 띄지 않았습니다. 전투방에서 퍽을 주는 기능을 넣으면서 '전투방 0개'가 진행을 막는 문제가 됐습니다. 손으로 몇 판 해서는 확률을 알 수 없어 반복 생성으로 측정했습니다.",
          "limit": "SplitLeaves 함수 전체입니다. 재시도(최대 20회)는 같은 커밋의 Generate()에 있습니다. 분할 위치는 여전히 무작위라 방 크기 분포는 바꾸지 않았습니다.",
          "file": "Assets/Scripts/MapGeneration/MapGenerator.cs",
          "lineStart": 99,
          "lineEnd": 121,
          "code": "List<BSPNode> SplitLeaves(int targetRooms)\n{\n    var leaves = new List<BSPNode>\n    {\n        new BSPNode(new RectInt(0, 0, mapWidth, mapHeight))\n    };\n\n    while (leaves.Count < targetRooms)\n    {\n        bool split = false;\n        foreach (var leaf in leaves.OrderByDescending(l => l.Rect.width * l.Rect.height).ToList())\n        {\n            if (!TrySplit(leaf, out var left, out var right)) continue;\n            leaves.Remove(leaf);\n            leaves.Add(left);\n            leaves.Add(right);\n            split = true;\n            break;\n        }\n        if (!split) break;\n    }\n    return leaves;\n}",
          "sourceUrl": "https://github.com/Pinut1/TouHou_-Bullet_Rhapsody/blob/65de369/Assets/Scripts/MapGeneration/MapGenerator.cs#L99-L121",
          "url": "https://github.com/Pinut1/TouHou_-Bullet_Rhapsody/commit/65de369"
        },
        {
          "id": "boss-dialogue",
          "title": "보스 등장과 대화의 순차 실행",
          "purpose": "등장 연출이 끝난 뒤 캐릭터별 대화를 재생하도록 코루틴을 연결합니다.",
          "steps": [
            "RoomController가 BossRegistry의 대화 데이터를 보스에 주입합니다. 선택 캐릭터의 데이터가 없으면 기본 대화를 사용합니다.",
            "공통 EntranceAndDialogue가 보스별 EntranceSequence 완료를 기다립니다.",
            "대화 데이터와 DialogueSystem이 있으면 PlayDialogue 완료까지 기다립니다. 대화 UI는 전투를 일시정지하고 실시간 대기로 문자를 표시합니다."
          ],
          "reason": "보스별 등장 연출은 오버라이드로 바꾸고 대화 재생 순서는 공통 경로에서 유지합니다. 대사는 코드 분기와 분리해 두어 캐릭터별 데이터를 연결할 수 있습니다.",
          "limit": "등장·대화 연결 함수 전체입니다. DialogueSystem은 timeScale을 0으로 설정했다가 1로 복원하므로 다른 일시정지 기능과 함께 쓸 때는 이전 배속 보존을 검토할 수 있습니다.",
          "file": "Assets/Scripts/Enemy/Boss.cs",
          "lineStart": 128,
          "lineEnd": 140,
          "code": "protected IEnumerator EntranceAndDialogue()\n{\n    // 1. 등장 연출 (자식 클래스 override)\n    yield return StartCoroutine(EntranceSequence());\n\n    // 2. 비주얼노벨 대화\n    if (_entranceLines != null && _entranceLines.Length > 0)\n    {\n        if (DialogueSystem.Instance != null)\n            yield return StartCoroutine(\n                DialogueSystem.Instance.PlayDialogue(_entranceLines));\n    }\n}",
          "sourceUrl": "https://github.com/Pinut1/TouHou_-Bullet_Rhapsody/blob/952a18cfbb2bec6f417c5e6675138ddf20a8f690/Assets/Scripts/Enemy/Boss.cs#L128-L140",
          "url": "https://github.com/Pinut1/TouHou_-Bullet_Rhapsody/commit/952a18cfbb2bec6f417c5e6675138ddf20a8f690"
        },
        {
          "id": "bgm-fade",
          "title": "프레임에 따라 부드럽게 BGM 전환",
          "purpose": "현재 볼륨에서 목표 볼륨으로 보간하고 필요하면 재생을 종료합니다.",
          "steps": [
            "FadeTo에서 이전 페이드 코루틴을 중단하고 새 페이드를 시작합니다.",
            "현재 볼륨을 시작값으로 저장하고 unscaledDeltaTime을 누적합니다.",
            "Mathf.Lerp로 목표 볼륨에 접근한 뒤 정확한 목표값을 설정합니다. 종료 요청이면 AudioSource를 정지합니다."
          ],
          "reason": "대화처럼 timeScale이 0이 되는 상황에도 오디오 전환이 이어지도록 게임 시간과 분리했습니다. 이전 페이드를 중단해 서로 다른 코루틴이 같은 볼륨을 덮어쓰는 상황을 줄입니다.",
          "limit": "FadeRoutine 본문 발췌입니다. 오디오 믹서 크로스페이드 없이 하나의 AudioSource 볼륨만 조절하는 구현입니다.",
          "file": "Assets/Scripts/Audio/FieldBGMController.cs",
          "lineStart": 98,
          "lineEnd": 108,
          "code": "float start   = src.volume;\nfloat elapsed = 0f;\nwhile (elapsed < duration)\n{\n    elapsed    += Time.unscaledDeltaTime;\n    src.volume  = Mathf.Lerp(start, target, elapsed / duration);\n    yield return null;\n}\nsrc.volume = target;\nif (stopOnDone) src.Stop();\nfadeCoroutine = null;",
          "sourceUrl": "https://github.com/Pinut1/TouHou_-Bullet_Rhapsody/blob/662b3429a92cfd9f5f3c86d3c1253b314dd7bcc8/Assets/Scripts/Audio/FieldBGMController.cs#L98-L108",
          "url": "https://github.com/Pinut1/TouHou_-Bullet_Rhapsody/commit/662b3429a92cfd9f5f3c86d3c1253b314dd7bcc8"
        },
        {
          "id": "clear-once",
          "title": "스테이지 클리어 중복 호출 방어",
          "purpose": "한 스테이지의 클리어 처리를 처음 한 번만 시작합니다.",
          "steps": [
            "stageCleared가 이미 true면 바로 반환합니다.",
            "처음 진입하면 후속 처리보다 먼저 true를 기록합니다.",
            "이후 스테이지 번호 저장과 전환 처리를 진행합니다. 방 쪽 OnBossDefeated에도 isCleared 가드를 두었습니다."
          ],
          "reason": "이벤트가 여러 구독 경로로 전달돼도 같은 스테이지 전환을 반복해서 예약하지 않도록 진입점에서 상태를 확정합니다.",
          "limit": "클리어 진입 함수 전체입니다. 이 커밋에서는 씬 재로드로 StageManager가 새로 만들어지는 흐름입니다. 같은 인스턴스를 재사용한다면 가드 초기화도 필요합니다.",
          "file": "Assets/Scripts/MapGeneration/StageManager.cs",
          "lineStart": 107,
          "lineEnd": 121,
          "code": "public void OnBossCleared()\n{\n    if (stageCleared) return;   // 이미 처리됐으면 무시\n    stageCleared = true;\n\n    Debug.Log($\"[StageManager] Stage {currentStage} 클리어!\");\n\n    // GameData에 스테이지 증가 저장 (씬 재로드 후에도 유지)\n    if (GameData.Instance != null)\n        GameData.Instance.currentStage++;\n\n    currentStage = GameData.Instance != null ? GameData.Instance.currentStage : currentStage + 1;\n\n    LoadNextStage();\n}",
          "sourceUrl": "https://github.com/Pinut1/TouHou_-Bullet_Rhapsody/blob/662b3429a92cfd9f5f3c86d3c1253b314dd7bcc8/Assets/Scripts/MapGeneration/StageManager.cs#L107-L121",
          "url": "https://github.com/Pinut1/TouHou_-Bullet_Rhapsody/commit/662b3429a92cfd9f5f3c86d3c1253b314dd7bcc8"
        }
      ],
      "period": "2026.02 ~ 개발 중",
      "tldr": [
        "혼자 기획하고 만들고 있는 탄막 로그라이크입니다. 1면 루미아, 2면 치르노, 3면 메이링을 거쳐 결산까지, 데모 전체를 브라우저에서 바로 플레이할 수 있습니다.",
        "가장 고민한 문제: 매번 다른 맵에서 보스방이 시작방 바로 옆에 붙는 것. 복도로 연결하는 순서대로 깊이를 기록해 가장 먼 방을 보스방으로 정했습니다.",
        "보스를 잡아도 다음 면으로 못 넘어가던 버그를 찾아 고쳤습니다. 원인은 사망 처리의 isDead 가드와 보스 위에서 돌던 컷신 코루틴이었고, 1면→2면→결산 자동 점검으로 검증했습니다.",
        "코드는 AI 코딩 도구와 함께 썼습니다. 무엇을 만들지 정하고, 돌려 보며 확인하고, 이상하면 원인을 좁혀 다시 고치는 식으로 진행했습니다."
      ],
      "playUrl": "./play/touhou/",
      "group": "unity"
    },
    {
      "id": "miniteam",
      "title": "미니팀",
      "subtitle": "MiniTeam · 허브형 미니게임 컬렉션",
      "category": "minigame",
      "label": "MINIGAME COLLECTION",
      "year": "2026",
      "tags": [
        "Unity",
        "C#",
        "2D",
        "Cutscene"
      ],
      "art": "game",
      "coverTitle": "PLAY / TOGETHER",
      "coverCaption": "ONE HUB · DIFFERENT WORLDS",
      "visual": "mini",
      "status": "공개 소스 · 팀 프로젝트",
      "description": "허브 공간을 중심으로 여러 장르의 미니게임을 연결한 Unity 프로젝트입니다. 슈팅·퍼즐·대화와 추리처럼 서로 다른 플레이를 씬 전환과 공통 진행 관리로 묶습니다.",
      "features": [
        "허브에서 미니게임으로 이어지는 씬 전환",
        "공통 클리어·실패 인터페이스와 진행 저장",
        "슈팅·테트리스·대화형 미니게임과 컷신"
      ],
      "url": "https://github.com/Pinut1/MiniTeam_",
      "roleSummary": "1942 슈팅 미니게임 · 포켓몬 배틀 미니게임 · 컷신·대사·BGM",
      "platform": "PC",
      "collaboration": "팀 프로젝트 · 5명",
      "period": "2026.04 ~ 2026.06",
      "summary": "5인 팀 미니게임 모음에서 1942 슈팅과 포켓몬 배틀 두 개를 맡았습니다.",
      "outcome": "1942 슈팅의 웨이브·보스·편대 파워업과 진입·클리어 컷신, 포켓몬 배틀의 패배 화면·필드 대사·BGM 전환을 만들었습니다.",
      "evidenceNote": "아래는 공개 커밋으로 확인할 수 있는 작업입니다. 이 프로젝트의 본인 커밋 대부분에는 Claude AI 공동 작성 표기가 있습니다.",
      "contributions": [
        {
          "title": "1942 진입·클리어 컷신",
          "detail": "미니게임 시작과 보스 처치 뒤에 나오는 컷신을 만들었습니다. 컷신이 도는 동안에는 말풍선 대사가 이어서 나옵니다.",
          "url": "https://github.com/Pinut1/MiniTeam_/commit/896e02cb705dd0cc4a37677f6c8beae83515ead8"
        },
        {
          "title": "편대 파워업과 필살기",
          "detail": "편대원마다 다른 탄막을 쏘는 파워업 아이템과, 게이지가 차면 게임 영역 중앙에서 터지는 필살기를 넣었습니다.",
          "url": "https://github.com/Pinut1/MiniTeam_/commit/9771d15143dd17d1963d72fe5c2bca757af13662"
        },
        {
          "title": "포켓몬 배틀 패배 화면과 필드 대사",
          "detail": "패배(Die) 화면, 동굴 클리어 트리거, 필드에서 트레이너가 말을 거는 대사와 대화 중 조작 차단을 만들었습니다.",
          "url": "https://github.com/Pinut1/MiniTeam_/commit/e2d2be238b9c80a5ad0fc8226472adc5edcbc8f3"
        },
        {
          "title": "상황별 BGM 전환",
          "detail": "포켓몬 미니게임에는 오디오 매니저를 두었습니다. 트레이너를 발견하는 순간 배틀 BGM으로 넘어갑니다.",
          "url": "https://github.com/Pinut1/MiniTeam_/commit/9bb53539350bb723643b3c0c38a1de4965e53587"
        },
        {
          "title": "컷신 진입 시 플레이어 고정",
          "detail": "보스 처치 후 컷신이 시작될 때 입력·물리 속도·위치를 함께 정리해 연출 중에 미끄러지지 않게 했습니다.",
          "url": "https://github.com/Pinut1/MiniTeam_/commit/590fc920b998b6b2c4b06f59c7e93396ea45a9c0"
        }
      ],
      "caseStudy": {
        "title": "플레이에서 컷신으로 넘어가는 순간 정리",
        "problem": "게임 종료와 컷신 진입 시 플레이어 입력뿐 아니라 물리 이동 상태도 함께 정리해야 했습니다.",
        "approach": "보스 사망 연출이 시작되는 시점에 플레이어 조작을 차단하고 Rigidbody2D 속도를 0으로 만든 다음 연출 시작 위치로 옮겼습니다.",
        "result": "게임 종료 경로와 컷신 시작 경로 양쪽에 입력 차단·속도 초기화·위치 정리를 넣었습니다.",
        "url": "https://github.com/Pinut1/MiniTeam_/commit/590fc920b998b6b2c4b06f59c7e93396ea45a9c0"
      },
      "codeSample": {
        "file": "BossController.cs · BossDeathRoutine 발췌",
        "code": "player.enabled = false;\nvar rb = player.GetComponent<Rigidbody2D>();\nif (rb != null) rb.linearVelocity = Vector2.zero;\nplayer.transform.position = new Vector3(3.35f, -1.75f, 0f);",
        "explanation": "컷신 대화 전에 조작을 차단하고 기존 물리 속도까지 정리합니다. 입력 차단만으로 남는 이동을 막기 위한 변경입니다. 상위 코드에서 player의 null 여부를 검사합니다.",
        "url": "https://github.com/Pinut1/MiniTeam_/commit/590fc920b998b6b2c4b06f59c7e93396ea45a9c0"
      },
      "media": [
        {
          "type": "image",
          "src": "./assets/miniteam-1942-boss.webp",
          "label": "UNITY PLAY CAPTURE",
          "alt": "미니팀 1942 슈팅 보스전. 왼쪽에 하트와 필살기 게이지, 조종사 일러스트가 있고 오른쪽 세로 화면에서 UFO 보스와 세 캐릭터 편대가 싸웁니다.",
          "caption": "1942 슈팅 보스전은 Unity 에디터에서 실행해 캡처했습니다. 보스전 진입과 무적에는 프로젝트의 디버그 메뉴를 썼습니다."
        },
        {
          "type": "video",
          "src": "./assets/miniteam-1942-boss.mp4",
          "poster": "./assets/miniteam-1942-boss.webp",
          "label": "GAMEPLAY CLIP",
          "alt": "1942 슈팅 보스전 녹화. 편대가 좌우로 움직이며 탄을 쏘고 보스 체력과 필살기 게이지가 변합니다.",
          "caption": "1942 보스전 녹화 — 이동과 발사는 캡처를 위해 스크립트로 자동 입력했습니다."
        },
        {
          "type": "image",
          "src": "./assets/miniteam-pokemon-dialogue.webp",
          "label": "FIELD DIALOGUE",
          "alt": "포켓몬 미니게임 필드. 트레이너가 다가와 대사 창에 \"아구몬! 저 녀석이야! 배틀이다!!\"가 표시됩니다.",
          "caption": "필드 대사: 트레이너와 마주치면 대사가 뜨고 대화하는 동안 플레이어 조작이 멈춥니다."
        },
        {
          "type": "image",
          "src": "./assets/miniteam-pokemon-battle.webp",
          "label": "BATTLE UI",
          "alt": "포켓몬 배틀 화면. 양쪽 HP 바와 \"신태일이(가) 아구몬을 내보냈다!\" 메시지가 보입니다.",
          "caption": "배틀 진입. 대사가 끝나면 배틀 화면으로 넘어갑니다."
        }
      ],
      "tldr": [
        "5인 팀에서 1942 슈팅과 포켓몬 배틀, 두 미니게임을 처음부터 끝까지 맡았습니다.",
        "플레이 → 컷신 → 결과 화면으로 넘어가는 순간을 다듬었습니다. 보스 처치 후 컷신에 들어갈 때 입력·물리 속도·위치를 함께 정리해 캐릭터가 미끄러지는 일을 막았습니다.",
        "이 프로젝트의 본인 커밋 대부분에는 Claude AI 공동 작성 표기가 있습니다."
      ],
      "group": "unity",
      "small": true
    }
  ],
  "headline": "웹 서비스와 게임을 만들어 공개하는 김영욱입니다.",
  "intro": [
    "웹 서비스와 서버, Unity 게임을 만듭니다. 둥그리소프트에서 3개월 동안 산업 안전교육 VR을 개발했고, 같은 회사 업무로 고등학생 대상 AI 활용 웹·앱 개발 강의에 보조강사로 참여했습니다.",
    "코드는 AI 코딩 도구와 함께 씁니다. 저는 무엇을 만들지 정하고, 직접 돌려 보면서 맞는지 확인해 갑니다. 한 문제에 빠지면 밥도 거르는 편입니다."
  ],
  "timeline": [
    [
      "2026.12.28",
      "NestJS API",
      "주문 API를 NestJS로 다시 만들고 로그인과 권한을 JWT로 직접 구현",
      "https://github.com/Pinut1/tableorder-nest/commit/dc7f3378f1ff9f2758ec1328ec03c5bd0f47ae7e"
    ],
    [
      "2026.12.27",
      "홈페이지",
      "식당 홈페이지와 사장님 관리 화면 첫 배포. 테이블오더와 메뉴 데이터 공유",
      "https://kimyoungwook-hankki.vercel.app"
    ],
    [
      "2026.12.22",
      ".NET API",
      "코드 리뷰를 반영하고 품절과 주문이 겹치는 상황까지 테스트 57개로 확인",
      "https://github.com/Pinut1/tableorder-dotnet/commit/1467f0e05345ccaae92ea156015f2c64d80851e4"
    ],
    [
      "2026.12.21",
      ".NET API",
      "테이블오더 주문 API를 C#으로 다시 만들기 시작",
      "https://github.com/Pinut1/tableorder-dotnet/commit/f3de2dd4c2a0d265fe86072bb4a0ad52f09ad234"
    ],
    [
      "2026.12.19",
      "테이블오더",
      "사장님 메뉴 관리(품절·가격) + 사람이 확인하는 AI 번역, 손님 화면 실시간 품절",
      "https://github.com/Pinut1/table-order/pull/3"
    ],
    [
      "2026.12.19",
      "테이블오더",
      "실시간 주문(Supabase RLS·Realtime): QR 주문이 사장님 화면에 바로",
      "https://github.com/Pinut1/table-order/pull/2"
    ],
    [
      "2026.12.18",
      "테이블오더",
      "Flutter 테이블오더 첫 배포 — 다국어 메뉴, LLM 번역·추천",
      "https://kimyoungwook-tableorder.vercel.app"
    ],
    [
      "2026.12.16",
      "동방",
      "메이링 대화·스펠카드 일러스트 추가 (AI 생성, 배경 제거)",
      "https://github.com/Pinut1/TouHou_-Bullet_Rhapsody/pull/16"
    ],
    [
      "2026.12.14",
      "동방",
      "3면 보스 메이링 추가, 데모가 1면 → 2면 → 3면 → 결산으로",
      "https://github.com/Pinut1/TouHou_-Bullet_Rhapsody/pull/14"
    ],
    [
      "2026.12.14",
      "동방",
      "멈춤·입력이 겹칠 때의 버그 8건을 두 에이전트 교차 분석으로 찾아 수정",
      "https://github.com/Pinut1/TouHou_-Bullet_Rhapsody/commit/5a249ef"
    ],
    [
      "2026.12.13",
      "동방",
      "퍽·태그 시너지(칩 빌드)와 영구 강화 추가, 무기는 권총 하나로 — 플레이 빌드 갱신",
      "https://github.com/Pinut1/TouHou_-Bullet_Rhapsody/pull/12"
    ],
    [
      "2026.12.09",
      "동방",
      "맵의 52%가 짧게 나오던 BSP 분할 버그를 500회 자동 생성으로 찾아 0%로 수정",
      "https://github.com/Pinut1/TouHou_-Bullet_Rhapsody/commit/65de369"
    ],
    [
      "2026.12.01",
      "동방",
      "격파 후 진행이 막히던 버그 수정, 1면→2면→결산 자동 점검 통과",
      "https://github.com/Pinut1/TouHou_-Bullet_Rhapsody/commit/efee273"
    ],
    [
      "2026.12.01",
      "동방",
      "WebGL로 빌드해 브라우저에서 플레이할 수 있게 공개",
      "https://kimyoungwook.vercel.app/play/touhou/"
    ],
    [
      "2026.08.22",
      "포케체스",
      "전투 중 끊겼다 돌아온 플레이어의 라운드 결과·보상 복구",
      "https://github.com/Pinut1/PokeChess/commit/dd10c19740104c52da2e0cda6268597c71d84479"
    ],
    [
      "2026.08.18",
      "강의",
      "세명컴퓨터고 AI 활용 웹·앱 개발 강의 보조강사 시작 (09.11까지, 114시간)",
      ""
    ],
    [
      "2026.08",
      "둥그리소프트",
      "입사, 산업 안전교육 VR(LSMnM) 개발 참여 (10월까지)",
      ""
    ],
    [
      "2026.07.27",
      "포케체스",
      "아군·적군 좌표를 8행 전장 하나로 합쳐 근접 유닛이 경계를 넘어 싸우게 함",
      "https://github.com/Pinut1/PokeChess/commit/b0abaa0fcb09b287b9942b17b71133d2424ea54b"
    ],
    [
      "2026.06.02",
      "포케체스",
      "6인 팀 프로젝트 시작",
      ""
    ],
    [
      "2026.05.27",
      "미니팀",
      "1942 슈팅 진입·클리어 컷신",
      "https://github.com/Pinut1/MiniTeam_/commit/896e02cb705dd0cc4a37677f6c8beae83515ead8"
    ],
    [
      "2026.04.29",
      "TFT Stats",
      "외부 API 수집을 화면과 나누고 2시간마다 자동 실행",
      "https://github.com/Pinut1/tft-stats/commit/1173ef6"
    ],
    [
      "2026.04.03",
      "동방",
      "보스 등장 대화 시스템 (스탠딩 + 타자기 연출)",
      "https://github.com/Pinut1/TouHou_-Bullet_Rhapsody/commit/952a18cfbb2bec6f417c5e6675138ddf20a8f690"
    ],
    [
      "2026.03.26",
      "동방",
      "루미아 보스 탄막 패턴",
      "https://github.com/Pinut1/TouHou_-Bullet_Rhapsody/commit/828aa7f2bbe0ddbdce627f92ff7af0c4ec2218ce"
    ],
    [
      "2026.03.16",
      "동방",
      "보스방이 시작방 옆에 붙는 문제, 복도 깊이로 보스방을 정하게 수정",
      "https://github.com/Pinut1/TouHou_-Bullet_Rhapsody/commit/c15742c6d19c2a08016f12ed288293dd1a24867e"
    ],
    [
      "2026.02.25",
      "동방",
      "스펠카드 컷신과 연출 중 입력 차단",
      "https://github.com/Pinut1/TouHou_-Bullet_Rhapsody/commit/09532042ef3c3a4cd89463cde5b8d27f325adcd6"
    ],
    [
      "2026.02",
      "동방",
      "혼자 개발 시작, 명지전문대 컴퓨터공학과 졸업",
      ""
    ],
    [
      "2025.12",
      "교육",
      "MBC컴퓨터교육센터 게임개발 과정 시작 (8개월)",
      ""
    ]
  ],
  "career": [
    [
      "2026.08 ~ 2026.10",
      "둥그리소프트 · 주임",
      "산업 안전교육 VR(LSMnM) 개발 참여. 같은 회사 업무로 세명컴퓨터고 「AI 활용 웹·앱 서비스 개발」 강의 보조강사 (19일, 114시간)."
    ],
    [
      "2025.12 ~ 2026.08",
      "MBC컴퓨터교육센터 부평점",
      "게임개발 과정"
    ],
    [
      "2023.03 ~ 2026.02",
      "명지전문대학",
      "컴퓨터공학과 졸업"
    ]
  ],
  "featured": {
    "main": {
      "project": "table-order",
      "image": "./assets/tableorder-both.webp",
      "alt": "왼쪽은 손님이 보는 베트남어 메뉴, 오른쪽은 주문이 한국어로 뜨는 사장님 화면",
      "text": "외국인 손님이 QR로 자기 언어 메뉴를 보고 주문하면 사장님 화면에 한국어로 바로 뜹니다. AI가 메뉴를 번역하고 추천합니다. 로그인할 계정은 필요 없습니다. 사장님 화면에서 \"체험 사장님으로 로그인\"을 누르면 됩니다."
    },
    "side": {
      "project": "bullet-rhapsody",
      "text": "혼자 만드는 탄막 로그라이크. 설치 없이 1면부터 3면 보스와 결산까지 할 수 있습니다."
    }
  },
  "howIWork": [
    [
      "만들 때",
      "무엇을 만들고 어떤 문제를 막을지 정한 다음 Claude Code, Codex와 함께 코드를 씁니다. AI와 함께 쓴 커밋에는 공동 작성 표기를 남깁니다."
    ],
    [
      "프로젝트 관리",
      "옵시디언에 프로젝트별로 결정한 것과 작업 일지, 다음 할 일을 적어 둡니다. AI가 작업 전에 이 노트를 읽게 해서, 노트북과 PC를 오가도 같은 설명을 되풀이하지 않고 이어서 작업합니다."
    ],
    [
      "반복되는 일",
      "자주 하는 일은 AI 스킬로 직접 만들어 작업 시간을 줄입니다. 옵시디언 노트를 찾아 읽고 정리하는 스킬, 파일을 드라이브에 올린 뒤 제대로 올라갔는지 확인하는 스킬을 만들었습니다. 개인 Unity 프로젝트에서는 공개된 스킬을 고쳐 에셋 검수와 완료 확인에 씁니다."
    ],
    [
      "확인할 때",
      "고칠 때마다 자동 테스트를 돌립니다. 테이블오더는 테스트 108개와 실제 DB 점검 43개, .NET 주문 API는 테스트 57개, NestJS 주문 API는 31개입니다. 코드를 쓰지 않은 다른 AI에게도 검토를 맡기고, 지적이 맞는지 코드에서 확인한 뒤 고칩니다."
    ],
    [
      "찾아 고친 것",
      "테이블오더의 DB 설계 초안은 손님의 주문 조회용 토큰이 사장님 계정에 노출될 수 있는 구조였습니다. 이 검토로 찾아 DB에 적용하기 전에 고쳤습니다. AI 번역이 빈 답으로 오던 문제는 모델이 출력 한도를 생각하는 데 다 쓴 것이 원인이었고, 생각 과정을 끄자 6초 걸리던 번역이 3초로 줄었습니다."
    ]
  ],
  "more": [
    {
      "group": "web",
      "title": "하루한칸",
      "text": "하루 한 줄을 남기는 기록 웹 앱. 강의 실습 예시로 만들었습니다.",
      "links": [
        [
          "써 보기",
          "https://my-ochre-gamma.vercel.app"
        ],
        [
          "GitHub",
          "https://github.com/Pinut1/haru-one-line"
        ]
      ]
    }
  ],
  "tracks": {
    "web": {
      "name": "웹 · 백엔드",
      "group": "web",
      "pdf": "./assets/portfolio-web.pdf",
      "headline": "화면부터 서버와 DB까지 직접 만들어 배포하는 김영욱입니다.",
      "intro": [
        "식당에서 일하며 주문이 꼬이는 불편을 겪었습니다. 그 불편을 줄여 보려고 QR 테이블오더와 식당 홈페이지를 만들었습니다. 화면은 Next.js와 Flutter로, 서버는 Node.js와 PostgreSQL로 만들었고, 주문 API는 C#과 NestJS로도 다시 만들어 봤습니다.",
        "코드는 AI 코딩 도구와 함께 씁니다. 저는 무엇을 만들지 정하고, 직접 돌려 보면서 맞는지 확인해 갑니다. 한 문제에 빠지면 밥도 거르는 편입니다."
      ],
      "featured": {
        "main": {
          "project": "table-order",
          "image": "./assets/tableorder-both.webp",
          "alt": "왼쪽은 손님이 보는 베트남어 메뉴, 오른쪽은 주문이 한국어로 뜨는 사장님 화면",
          "text": "외국인 손님이 QR로 자기 언어 메뉴를 보고 주문하면 사장님 화면에 한국어로 바로 뜹니다. AI가 메뉴를 번역하고 추천합니다. 로그인할 계정은 필요 없습니다. 사장님 화면에서 \"체험 사장님으로 로그인\"을 누르면 됩니다."
        },
        "side": {
          "project": "hankki-web",
          "text": "손님용 홈페이지와 사장님 관리 화면. 메뉴를 테이블오더와 함께 써서 한쪽에서 품절로 바꾸면 양쪽에 반영됩니다."
        }
      },
      "howIWork": [
        [
          "만들 때",
          "무엇을 만들고 어떤 문제를 막을지 정한 다음 Claude Code, Codex와 함께 코드를 씁니다. AI와 함께 쓴 커밋에는 공동 작성 표기를 남깁니다."
        ],
        [
          "프로젝트 관리",
          "옵시디언에 프로젝트별로 결정한 것과 작업 일지, 다음 할 일을 적어 둡니다. AI가 작업 전에 이 노트를 읽게 해서, 노트북과 PC를 오가도 같은 설명을 되풀이하지 않고 이어서 작업합니다."
        ],
        [
          "반복되는 일",
          "자주 하는 일은 AI 스킬로 직접 만들어 작업 시간을 줄입니다. 옵시디언 노트를 찾아 읽고 정리하는 스킬, 파일을 드라이브에 올린 뒤 제대로 올라갔는지 확인하는 스킬을 만들었습니다. 개인 Unity 프로젝트에서는 공개된 스킬을 고쳐 에셋 검수와 완료 확인에 씁니다."
        ],
        [
          "확인할 때",
          "고칠 때마다 자동 테스트를 돌립니다. 테이블오더는 테스트 108개와 실제 DB 점검 43개, .NET 주문 API는 테스트 57개, NestJS 주문 API는 31개입니다. 코드를 쓰지 않은 다른 AI에게도 검토를 맡기고, 지적이 맞는지 코드에서 확인한 뒤 고칩니다."
        ],
        [
          "찾아 고친 것",
          "테이블오더의 DB 설계 초안은 손님의 주문 조회용 토큰이 사장님 계정에 노출될 수 있는 구조였습니다. 이 검토로 찾아 DB에 적용하기 전에 고쳤습니다. AI 번역이 빈 답으로 오던 문제는 모델이 출력 한도를 생각하는 데 다 쓴 것이 원인이었고, 생각 과정을 끄자 6초 걸리던 번역이 3초로 줄었습니다."
        ]
      ],
      "logs": [
        "NestJS API",
        "홈페이지",
        ".NET API",
        "테이블오더",
        "TFT Stats",
        "강의"
      ]
    },
    "game": {
      "name": "게임 · Unity",
      "group": "unity",
      "pdf": "./assets/portfolio-summary.pdf",
      "headline": "Unity와 C#으로 게임과 VR 콘텐츠를 만드는 김영욱입니다.",
      "intro": [
        "6인 팀으로 2인 협동 게임 포케체스를 만들며 코어와 네트워크를 맡았습니다. 혼자서는 브라우저에서 바로 할 수 있는 탄막 게임을 만들고 있습니다. 둥그리소프트에서는 3개월 동안 산업 안전교육 VR을 개발했습니다.",
        "코드는 AI 코딩 도구와 함께 씁니다. 저는 무엇을 만들지 정하고, 직접 돌려 보면서 맞는지 확인해 갑니다. 한 문제에 빠지면 밥도 거르는 편입니다."
      ],
      "featured": {
        "main": {
          "project": "bullet-rhapsody",
          "image": "./assets/bullet-rhapsody-boss.webp",
          "alt": "탄막 게임의 보스전 화면",
          "text": "혼자 만드는 탄막 로그라이크. 설치 없이 1면부터 3면 보스와 결산까지 할 수 있습니다."
        },
        "side": {
          "project": "pokechess",
          "text": "6인 팀으로 만든 2인 협동 오토배틀러. 코어와 네트워크를 맡아, 전투 중 접속이 끊겼다 돌아와도 같은 라운드 결과로 이어지게 했습니다."
        }
      },
      "howIWork": [
        [
          "만들 때",
          "무엇을 만들고 어떤 문제를 막을지 정한 다음 Claude Code, Codex와 함께 코드를 씁니다. AI와 함께 쓴 커밋에는 공동 작성 표기를 남깁니다."
        ],
        [
          "프로젝트 관리",
          "옵시디언에 프로젝트별로 결정한 것과 작업 일지, 다음 할 일을 적어 둡니다. AI가 작업 전에 이 노트를 읽게 해서, 노트북과 PC를 오가도 같은 설명을 되풀이하지 않고 이어서 작업합니다."
        ],
        [
          "반복되는 일",
          "자주 하는 일은 AI 스킬로 직접 만들어 작업 시간을 줄입니다. 옵시디언 노트를 찾아 읽고 정리하는 스킬, 파일을 드라이브에 올린 뒤 제대로 올라갔는지 확인하는 스킬을 만들었습니다. 개인 Unity 프로젝트에서는 공개된 스킬을 고쳐 에셋 검수와 완료 확인에 씁니다."
        ],
        [
          "확인할 때",
          "고친 뒤에는 실제로 돌려 확인합니다. 둥그리소프트에서는 훈련을 처음부터 결과 화면까지 자동으로 진행하는 검사를 만들어 고칠 때마다 돌렸습니다. 탄막 게임의 맵은 500번 자동으로 만들어 보며 짧게 나오는 버그를 찾아 고쳤습니다."
        ],
        [
          "찾아 고친 것",
          "탄막 게임이 멈춘 채 풀리지 않는 버그가 있었습니다. Claude와 Gemini에게 따로 분석을 시킨 뒤 두 답을 코드와 대조해서 고쳤습니다."
        ]
      ],
      "logs": [
        "동방",
        "포케체스",
        "미니팀",
        "둥그리소프트",
        "교육"
      ]
    }
  }
};
