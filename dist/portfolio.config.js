// 공개용 소개와 프로젝트 정보를 이 파일에서 수정하세요.
window.portfolio = {
  "brand": "PINUT1\nPORTFOLIO",
  "github": "https://github.com/Pinut1",
  "heroDescription": "Unity와 C#으로 전투·보드·네트워크를 구현합니다.\n팀 프로젝트에서 게임 진행 중 생기는 예외 상황을 고치고 변경 내용을 코드와 실행 화면으로 설명합니다.",
  "aboutLead": "플레이 흐름을 구현하고\n어긋난 상태의 원인을 찾습니다.",
  "aboutText": "협동 오토배틀러 포케체스에서 코어·Photon 네트워크·전투·보드를 담당했습니다. 동방 탄막 로그라이크는 혼자 기획하고 만들었습니다. BSP 맵 생성부터 보스 탄막, 대화, 세이브까지 직접 구현했습니다. 둥그리소프트에서는 산업 안전교육 VR(LSMnM) 개발에 참여해 훈련 진행·UI 연동·시나리오 검증을 맡았습니다.",
  "email": "iosac1111@naver.com",
  "projects": [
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
        "Android(IL2CPP·ARM64) 빌드 — 실기기 터치 조작과 PC와의 2인 접속 확인"
      ],
      "url": "https://github.com/Pinut1/PokeChess",
      "roleSummary": "코어 · Photon 네트워크 · 자동 전투 · 보드 시스템",
      "contributions": [
        {
          "title": "협동 플레이의 네트워크 상태 처리",
          "detail": "연결 이탈과 전투 결과가 얽히는 상황에서 네트워크·라운드·전투 상태가 일치하도록 보완했습니다.",
          "url": "https://github.com/Pinut1/PokeChess/commit/dd10c19740104c52da2e0cda6268597c71d84479"
        },
        {
          "title": "전투와 보드 좌표 통합",
          "detail": "아군과 적군의 논리 좌표·표시 좌표를 연속된 전장으로 통합해 근접 유닛이 진영 경계를 넘어 교전할 수 있게 했습니다.",
          "url": "https://github.com/Pinut1/PokeChess/commit/b0abaa0fcb09b287b9942b17b71133d2424ea54b"
        },
        {
          "title": "상점 드래그 판매",
          "detail": "유닛을 상점 바에 놓아 판매하는 조작을 추가하고 판매 가능한 영역을 색으로 표시했습니다.",
          "url": "https://github.com/Pinut1/PokeChess/commit/b4df94a9e7dde8ca08de760228ee538a5099a39a"
        },
        {
          "title": "아이템 데이터 구조 개선",
          "detail": "고정 스탯 슬롯을 가변 목록으로 바꾸고 개정된 아이템 테이블을 임포트하도록 했습니다.",
          "url": "https://github.com/Pinut1/PokeChess/commit/d54bc6b731185151c4065135a6325b8092d79509"
        }
      ],
      "caseStudy": {
        "title": "논리 좌표와 화면 속 전장을 일치시키기",
        "problem": "아군과 적군이 논리적으로는 같은 보드 좌표를 공유하지만 화면에서는 오프셋으로 분리되어 근접 유닛의 이동과 공격이 어색하게 보였습니다.",
        "approach": "적군의 행 좌표를 아군 보드 너머로 이동시켜 8행의 연속된 전장을 만들고 화면에만 적용하던 적 진영 오프셋을 제거했습니다.",
        "result": "거리 계산과 화면 표시가 같은 좌표를 사용하도록 바꿔 근접 유닛이 중앙 경계를 넘어 적 진영으로 이동하며 교전할 수 있게 했습니다.",
        "url": "https://github.com/Pinut1/PokeChess/commit/b0abaa0fcb09b287b9942b17b71133d2424ea54b"
      },
      "media": [
        {
          "type": "image",
          "src": "./assets/pokechess-battle.webp",
          "label": "UNITY TEST PLAY",
          "alt": "포케체스 Unity 테스트 플레이. 육각형 보드에서 포켓몬 유닛이 자동 전투를 진행하며 체력과 마나가 표시됩니다.",
          "caption": "자동 전투 — Unity 테스트 플레이에서 촬영한 화면입니다. 유닛은 프로젝트의 테스트 기능으로 배치했습니다."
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
          "caption": "Android 실기기 플레이 — Galaxy S26에서 터치로 구매·배치하는 화면입니다. 파트너 자리는 PC Unity 에디터로 같은 Photon 방에 접속했습니다."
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
          "caption": "전투 뒤 증강 선택 — 같은 테스트 실행에서 전투가 끝난 직후의 화면입니다."
        }
      ],
      "platform": "PC · Android",
      "collaboration": "팀 프로젝트 · 6명 (아트 2 · 기획 2 · 프로그래밍 2)",
      "evidenceNote": "담당 분야는 팀의 역할 분담 문서, 작업 내용은 공개 커밋이 근거입니다. 일부 커밋은 Claude AI와 함께 작성해 공동 작성자로 표기되어 있습니다.",
      "summary": "전투·보드·네트워크를 연결한 대표 팀 프로젝트.",
      "outcome": "전투 좌표를 통합해 근접 유닛이 진영 경계를 넘어 이동할 수 있게 했습니다.",
      "codeSample": {
        "file": "BoardManager.cs · GetEnemyBattleCoords",
        "code": "public HexCoords GetEnemyBattleCoords(HexCoords coords)\n{\n    HexCoords mirrored = GetMirroredCoords(coords);\n    return new HexCoords(mirrored.q, mirrored.r + _rows);\n}",
        "explanation": "대칭 배치 후 행을 아군 보드 높이만큼 이동시킵니다. 화면 전용 오프셋을 제거하고 거리 계산과 표시가 같은 좌표를 사용하도록 바꿨습니다.",
        "url": "https://github.com/Pinut1/PokeChess/commit/b0abaa0fcb09b287b9942b17b71133d2424ea54b"
      },
      "networkCase": {
        "title": "재접속한 클라이언트의 라운드 결과와 보상 복구",
        "intro": "전투 중 연결이 끊기면 결과 RPC를 놓칠 수 있습니다. 다시 들어온 클라이언트가 방의 확정 상태를 읽고 같은 라운드 결과와 보상으로 복귀하도록 네트워크·라운드·상점 처리를 함께 보완했습니다.",
        "url": "https://github.com/Pinut1/PokeChess/commit/dd10c19740104c52da2e0cda6268597c71d84479",
        "basis": "2026-08-22 커밋의 변경 코드를 기준으로 설명합니다.",
        "steps": [
          {
            "title": "확정 결과 보존",
            "detail": "마스터가 Room CustomProperties에 ResolvedRound·RoundOutcome·GameCleared를 남깁니다. 접속이 끊겨 RPC를 놓쳐도 재입장할 때 이 값을 읽을 수 있습니다."
          },
          {
            "title": "라운드 일치 확인",
            "detail": "복귀 시 현재 라운드와 확정 라운드를 비교합니다. 개별 전투 결과에도 BattleResultRound를 함께 기록해 이전 라운드의 값을 구분합니다."
          },
          {
            "title": "상태와 누락 XP 복구",
            "detail": "확정된 현재 라운드라면 라운드 시작 상태를 복구하고, 마지막 XP 지급 라운드 이후의 확정분을 보정한 뒤 결과 이벤트를 다시 적용합니다."
          },
          {
            "title": "이벤트 중복 보상 차단",
            "detail": "결과를 다시 적용하는 동안 전용 플래그를 켭니다. ShopManager는 이 구간의 일반 XP 지급을 건너뛰어 별도 보정과 겹치지 않게 합니다."
          }
        ],
        "decisions": [
          {
            "title": "실시간 알림과 복구 근거 분리",
            "detail": "RPC는 상태를 즉시 알리는 데 쓰고 Room 속성에는 재접속자가 읽을 확정 상태를 보존합니다. 모든 이벤트를 순서대로 재실행하지 않고 라운드 번호와 처리 기록을 함께 확인합니다."
          },
          {
            "title": "전투 중 복귀 시 다음 라운드 합류",
            "detail": "이미 전투가 시작됐는데 내 결과가 없으면 쇼핑 단계로 강제 전환하지 않습니다. 진행 중 전투의 재실행 부작용을 피하려고 파트너 전투 종료를 기다리도록 했습니다."
          },
          {
            "title": "결과 미수신을 승패로 추측하지 않기",
            "detail": "결과 대기 타이머는 재전송과 진단을 하면서 실제 결과를 기다립니다. 임의의 승패로 다음 라운드를 진행하지 않는 대신 대기가 길어질 때의 안내와 이탈 처리가 중요해집니다."
          }
        ],
        "sample": {
          "file": "NetworkManager.cs · 재접속 결과 적용 구간 (일부 발췌)",
          "code": "ReplayRoundStartForReconnectIfNeeded(currentRound);\nGrantMissedRoundXpThrough(resolvedRound);\n\n_isApplyingReconnectRoundResultCatchup = true;\ntry { GameEvents.TeamRoundResolved((TeamRoundOutcome)outcomeValue); }\nfinally { _isApplyingReconnectRoundResultCatchup = false; }",
          "explanation": "현재 라운드와 확정 결과의 유효성을 확인한 분기 내부입니다. 결과 이벤트를 다시 발행하는 좁은 구간에만 플래그를 적용하고 finally에서 해제합니다. ShopManager와 RoundPhaseManager가 이 플래그를 읽어 보상 중복과 단계 복구를 구분합니다."
        },
        "checks": [
          {
            "scenario": "결과 RPC를 놓친 뒤 재접속",
            "expected": "Room의 확정 결과에 맞는 Result·Victory 상태로 복귀하고 누락 XP를 반영합니다."
          },
          {
            "scenario": "같은 라운드에서 재접속 반복",
            "expected": "마지막 XP 지급 라운드 기록과 결과 재적용 플래그가 보상 중복을 막는지 확인합니다."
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
        "verification": "상태 보존·라운드 식별·XP 보정·중복 지급 방지 처리를 코드로 확인했습니다. 2인 접속 테스트 영상은 추후 추가합니다."
      },
      "implementationCases": [
        {
          "id": "board-coordinates",
          "title": "전투 보드 좌표 통합",
          "purpose": "화면 표시와 이동·거리 계산이 같은 전장을 사용하도록 좌표를 변환합니다.",
          "steps": [
            "GetMirroredCoords로 적의 배치를 대칭 변환합니다.",
            "행 좌표에 아군 보드 높이 _rows를 더해 적을 보드 너머에 배치합니다.",
            "함수의 반환값을 전투 배치에 사용하고 화면 전용 적 진영 오프셋을 제거했습니다."
          ],
          "reason": "같은 논리 칸에 적을 두고 화면만 이동시키던 구조를 바꿨습니다. 거리 계산을 따로 보정하지 않고 좌표 자체를 일치시켰습니다.",
          "limit": "좌표 변환 함수 전체입니다. 호출부와 화면 오프셋 제거는 커밋에서 함께 확인할 수 있습니다.",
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
            "유닛을 들고 있는지, 활성 상점 영역이 있는지 먼저 확인합니다.",
            "포인터가 상점 패널 안에 있고 하단 바 영역에도 들어오는지 검사합니다.",
            "Drop에서는 3D 배치 타겟을 먼저 처리하고, 타겟이 없을 때만 이 판매 영역 판정을 사용합니다."
          ],
          "reason": "ScreenSpaceOverlay UI는 3D 물리 레이캐스트와 별도로 판단해야 합니다. 상점 패널과 하단 바를 함께 검사해 넓은 패널 영역이 벤치까지 덮는 문제를 줄였습니다.",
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
          "reason": "고정 슬롯 수에 맞춰 원본을 잘라내지 않고 가변 목록으로 보존합니다. 원본 데이터와 런타임에서 지원하는 효과를 구분해 재임포트 시 반영 범위를 확인할 수 있습니다.",
          "limit": "foreach 내부 일부입니다. 모든 원본 스탯이 전투 효과로 구현된 것은 아니며 미지원 항목은 목록에만 남습니다.",
          "file": "Assets/_Project/Scripts/Editor/PokeChessImporter.cs",
          "lineStart": 318,
          "lineEnd": 327,
          "code": "so.sourceStats.Add(new ItemStatModifier\n{\n    key       = stat.key.Trim(),\n    value     = stat.value,\n    isPercent = stat.isPercent,\n    hasValue  = stat.hasValue,\n});\n\nif (stat.hasValue)\n    ApplyGeneralItemStat(so, stat.key.Trim(), stat.value, stat.isPercent);",
          "sourceUrl": "https://github.com/Pinut1/PokeChess/blob/d54bc6b731185151c4065135a6325b8092d79509/Assets/_Project/Scripts/Editor/PokeChessImporter.cs#L318-L327",
          "url": "https://github.com/Pinut1/PokeChess/commit/d54bc6b731185151c4065135a6325b8092d79509"
        },
        {
          "id": "reconnect-xp",
          "title": "재접속 결과 재적용 시 XP 중복 방지",
          "purpose": "복구 과정의 결과 이벤트를 일반 라운드 종료 보상과 구분합니다.",
          "steps": [
            "NetworkManager는 누락된 라운드 XP를 별도로 보정합니다.",
            "결과 이벤트를 다시 적용하는 동안 IsApplyingReconnectRoundResultCatchup을 켭니다.",
            "ShopManager는 이 플래그가 켜져 있으면 일반 보상 경로를 반환하고, 정상 종료에서만 AddXp를 실행합니다."
          ],
          "reason": "상태를 복구하려고 이벤트를 다시 알리는 것과 보상을 새로 지급하는 것을 나눴습니다. 같은 이벤트를 재사용하되 복구 시의 부수 효과는 좁은 구간에서 차단합니다.",
          "limit": "HandleTeamRoundResolved 내부 발췌입니다.",
          "file": "Assets/_Project/Scripts/Managers/ShopManager.cs",
          "lineStart": 441,
          "lineEnd": 451,
          "code": "private void HandleTeamRoundResolved(TeamRoundOutcome outcome)\n{\n    if (GameManager.TryGet(out var gm) && gm.Network != null &&\n        gm.Network.IsApplyingReconnectRoundResultCatchup)\n    {\n        Debug.Log(\"[LevelXP] 재접속 결과 복구 — NetworkManager가 누락 XP를 보정했으므로 중복 지급 스킵\");\n        return;\n    }\n\n    AddXp(_roundXpReward);\n}",
          "sourceUrl": "https://github.com/Pinut1/PokeChess/blob/dd10c19740104c52da2e0cda6268597c71d84479/Assets/_Project/Scripts/Managers/ShopManager.cs#L441-L451",
          "url": "https://github.com/Pinut1/PokeChess/commit/dd10c19740104c52da2e0cda6268597c71d84479"
        }
      ],
      "period": "2026.06 ~ 2026.08"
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
      "status": "공개 소스 · 1인 개발",
      "description": "동방 세계관을 바탕으로 탄막 전투와 절차적 던전 탐색을 결합한 팬 게임입니다. 방과 복도를 생성하고 전투·보스·상점·보상으로 이어지는 탐색 흐름을 만듭니다.",
      "features": [
        "BSP 공간 분할과 MST 기반 방·복도 연결",
        "체력 구간에 따라 바뀌는 보스 탄막 패턴",
        "무기·인벤토리·상점·보상과 대화 시스템"
      ],
      "url": "https://github.com/Pinut1/TouHou_-Bullet_Rhapsody",
      "roleSummary": "기획 · 맵 생성 · 보스 탄막 · 전투 · UI · 사운드 (1인 개발)",
      "contributions": [
        {
          "title": "BSP 던전 생성",
          "detail": "맵을 BSP로 나눠 방을 배치하고 MST로 복도를 이어 매번 다른 층을 만듭니다. 시작·보스·상점·겜블·비밀방 타입과 방 깊이도 여기서 정합니다.",
          "url": "https://github.com/Pinut1/TouHou_-Bullet_Rhapsody/commit/de0e1a2fb840d11f933c5cec96f9a7d5cdbb95a1"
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
          "detail": "스탠딩 일러스트와 타자기 연출을 쓰는 대화 UI를 ScriptableObject 데이터와 묶어 보스 등장 흐름에 연결했습니다.",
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
        "title": "보스 처치 이벤트의 중복 처리 방어",
        "problem": "보스 사망 이벤트가 중복 전달될 때 스테이지 클리어 처리도 반복될 수 있는 경로가 있었습니다.",
        "approach": "방과 스테이지의 클리어 상태를 검사하는 가드를 추가하고 보스 진입·스테이지 시작 시점의 필드 BGM 처리를 연결했습니다.",
        "result": "이미 처리된 클리어 이벤트가 다시 실행되지 않게 막고 스테이지 흐름에 맞춰 사운드를 전환했습니다.",
        "url": "https://github.com/Pinut1/TouHou_-Bullet_Rhapsody/commit/662b3429a92cfd9f5f3c86d3c1253b314dd7bcc8"
      },
      "media": [
        {
          "type": "image",
          "src": "./assets/bullet-rhapsody-boss.webp",
          "label": "UNITY PLAY CAPTURE",
          "alt": "동방 Bullet Rhapsody 보스전. 루미아 보스가 원형 탄막을 펼치고 플레이어가 그 아래에서 피하고 있습니다.",
          "caption": "보스전 원형 탄막 — Unity 에디터에서 실행해 캡처했습니다. 보스방 진입을 위해 프로젝트의 디버그 치트(무적·이동)를 사용했습니다."
        },
        {
          "type": "video",
          "src": "./assets/bullet-rhapsody-boss-loop.mp4",
          "poster": "./assets/bullet-rhapsody-boss.webp",
          "label": "GAMEPLAY CLIP",
          "alt": "동방 Bullet Rhapsody 보스전 녹화. 보스가 체력 구간에 따라 원형·확산 탄막을 반복해서 쏩니다.",
          "caption": "보스전 녹화 — 대화가 끝난 뒤 이어지는 탄막 패턴입니다."
        },
        {
          "type": "image",
          "src": "./assets/bullet-rhapsody-dialogue.webp",
          "label": "BOSS DIALOGUE",
          "alt": "보스 등장 대화 화면. 레이센과 루미아 스탠딩 일러스트 아래 대사가 타자기 효과로 출력됩니다.",
          "caption": "보스 등장 대화 — 직접 연결한 대화 시스템입니다. 말하는 캐릭터가 밝게 표시되고 대사는 타자기 효과로 출력됩니다."
        }
      ],
      "platform": "PC",
      "collaboration": "1인 개발 · 동방 팬 게임",
      "summary": "혼자 기획하고 끝까지 구현한 탄막 로그라이크입니다.",
      "outcome": "BSP 맵 생성, 보스 패턴과 스펠카드 연출, 대화, 세이브·이월 시스템을 직접 만들었습니다.",
      "codeSample": {
        "file": "StageManager.cs · OnBossCleared 발췌",
        "code": "public void OnBossCleared()\n{\n    if (stageCleared) return;\n    stageCleared = true;\n    // 이후 스테이지 클리어 처리\n}",
        "explanation": "클리어 처리가 시작되는 지점에서 먼저 상태를 기록합니다. 방의 isCleared 가드와 함께 같은 처리가 여러 번 실행되는 경로를 막습니다.",
        "url": "https://github.com/Pinut1/TouHou_-Bullet_Rhapsody/commit/662b3429a92cfd9f5f3c86d3c1253b314dd7bcc8"
      },
      "evidenceNote": "1인 개발 프로젝트라 전체 구현이 본인 작업입니다. 대표 기능을 커밋과 함께 골랐습니다.",
      "implementationCases": [
        {
          "id": "boss-dialogue",
          "title": "보스 등장과 대화의 순차 실행",
          "purpose": "등장 연출이 끝난 뒤 캐릭터별 대화를 재생하도록 코루틴을 연결합니다.",
          "steps": [
            "RoomController가 BossRegistry의 대화 데이터를 보스에 주입합니다. 선택 캐릭터의 데이터가 없으면 기본 대화를 사용합니다.",
            "공통 EntranceAndDialogue가 보스별 EntranceSequence 완료를 기다립니다.",
            "대화 데이터와 DialogueSystem이 있으면 PlayDialogue 완료까지 기다립니다. 대화 UI는 전투를 일시정지하고 실시간 대기로 문자를 표시합니다."
          ],
          "reason": "보스별 등장 연출은 오버라이드로 바꾸고 대화 재생 순서는 공통 경로에서 유지합니다. 대사를 코드 분기와 분리해 캐릭터별 데이터를 연결할 수 있게 했습니다.",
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
          "limit": "FadeRoutine 본문 발췌입니다. 오디오 믹서 크로스페이드가 아니라 하나의 AudioSource 볼륨을 조절하는 구현입니다.",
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
          "limit": "클리어 진입 함수 전체입니다. 이 커밋에서는 씬 재로드로 새 StageManager가 만들어지는 흐름이며 같은 인스턴스를 재사용한다면 가드 초기화도 필요합니다.",
          "file": "Assets/Scripts/MapGeneration/StageManager.cs",
          "lineStart": 107,
          "lineEnd": 121,
          "code": "public void OnBossCleared()\n{\n    if (stageCleared) return;   // 이미 처리됐으면 무시\n    stageCleared = true;\n\n    Debug.Log($\"[StageManager] Stage {currentStage} 클리어!\");\n\n    // GameData에 스테이지 증가 저장 (씬 재로드 후에도 유지)\n    if (GameData.Instance != null)\n        GameData.Instance.currentStage++;\n\n    currentStage = GameData.Instance != null ? GameData.Instance.currentStage : currentStage + 1;\n\n    LoadNextStage();\n}",
          "sourceUrl": "https://github.com/Pinut1/TouHou_-Bullet_Rhapsody/blob/662b3429a92cfd9f5f3c86d3c1253b314dd7bcc8/Assets/Scripts/MapGeneration/StageManager.cs#L107-L121",
          "url": "https://github.com/Pinut1/TouHou_-Bullet_Rhapsody/commit/662b3429a92cfd9f5f3c86d3c1253b314dd7bcc8"
        }
      ],
      "period": "2026.02 ~ 2026.09"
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
      "description": "허브 공간을 중심으로 여러 장르의 미니게임을 연결한 Unity 프로젝트입니다. 슈팅·퍼즐·대화와 추리 등 서로 다른 플레이를 씬 전환과 공통 진행 관리로 묶습니다.",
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
      "summary": "두 개의 미니게임을 맡아 플레이부터 컷신·결과 화면까지 연결했습니다.",
      "outcome": "1942 슈팅의 웨이브·보스·편대 파워업과 진입·클리어 컷신, 포켓몬 배틀의 패배 화면·필드 대사·BGM 전환을 만들었습니다.",
      "evidenceNote": "아래는 공개 커밋으로 확인할 수 있는 작업입니다. 이 프로젝트의 본인 커밋 대부분에는 Claude AI 공동 작성 표기가 있습니다.",
      "contributions": [
        {
          "title": "1942 진입·클리어 컷신",
          "detail": "미니게임 시작과 보스 처치 뒤의 컷신을 만들고, 컷신 중에는 말풍선 대사가 이어지도록 연결했습니다.",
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
          "detail": "포켓몬 미니게임에 오디오 매니저를 두고, 트레이너를 발견하는 순간 배틀 BGM으로 바뀌게 연결했습니다.",
          "url": "https://github.com/Pinut1/MiniTeam_/commit/9bb53539350bb723643b3c0c38a1de4965e53587"
        },
        {
          "title": "컷신 진입 시 플레이어 고정",
          "detail": "보스 처치 후 컷신이 시작될 때 입력·물리 속도·위치를 함께 정리해 연출 중 미끄러지지 않게 했습니다.",
          "url": "https://github.com/Pinut1/MiniTeam_/commit/590fc920b998b6b2c4b06f59c7e93396ea45a9c0"
        }
      ],
      "caseStudy": {
        "title": "플레이에서 컷신으로 넘어가는 순간 정리",
        "problem": "게임 종료와 컷신 진입 시 플레이어 입력뿐 아니라 물리 이동 상태도 함께 정리해야 했습니다.",
        "approach": "보스 사망 연출의 시작 시점에 플레이어 조작을 차단하고, Rigidbody2D 속도를 0으로 만든 뒤 연출 시작 위치로 이동시켰습니다.",
        "result": "게임 종료와 컷신 시작 경로에 입력 차단·속도 초기화·위치 정리를 반영했습니다.",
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
          "caption": "1942 슈팅 보스전 — Unity 에디터에서 실행해 캡처했습니다. 보스전 진입과 무적은 프로젝트의 디버그 메뉴를 사용했습니다."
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
          "caption": "필드 대사 — 트레이너와 마주치면 대사가 뜨고, 대화 중에는 플레이어 조작이 멈춥니다."
        },
        {
          "type": "image",
          "src": "./assets/miniteam-pokemon-battle.webp",
          "label": "BATTLE UI",
          "alt": "포켓몬 배틀 화면. 양쪽 HP 바와 \"신태일이(가) 아구몬을 내보냈다!\" 메시지가 보입니다.",
          "caption": "배틀 진입 — 대사가 끝나면 배틀 화면으로 넘어갑니다."
        }
      ]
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
      "description": "둥그리소프트에 재직하며 산업 안전교육용 VR 콘텐츠 LSMnM 개발에 참여했습니다. 훈련 진행 로직과 UI 연동, 시나리오 기반 기능 보완과 실행 검증을 맡았습니다.",
      "features": [
        "훈련 단계와 상호작용 흐름 보완",
        "평가 결과·재학습 UI 연동",
        "수령 자료 적용과 시나리오 진행 검증"
      ],
      "roleSummary": "개발 실무 참여 · 기능 보완 · UI 연동 · 검증",
      "sourceVisibility": "private",
      "evidenceNote": "회사 프로젝트라 소스 대신 맡은 업무와 일부 화면을 소개합니다.",
      "contributions": [
        {
          "title": "훈련 진행과 UI 연동",
          "detail": "훈련 단계의 진행 흐름을 보완하고 수행 결과에 따른 평가 표시와 재학습 동작을 연결했습니다."
        },
        {
          "title": "자료 반영과 실행 검증",
          "detail": "수령한 UI·학습 자료를 적용하고 시나리오에 따른 진행과 공용 기능 변경의 영향을 확인했습니다."
        }
      ],
      "media": [
        {
          "type": "image",
          "src": "./assets/lsmnm-accident-closeup.png",
          "alt": "협착 사고 재현 장면의 근접 화면. 장갑 낀 손과 설비 접촉부 일부가 보입니다.",
          "caption": "협착 사고 재현 — 실제 실행 화면에서 손과 접촉부만 잘라냈습니다."
        },
        {
          "type": "image",
          "src": "./assets/lsmnm-ppe-ui.png",
          "alt": "시설 배경을 제외한 보호구 선택 화면 일부. 방진복과 송기마스크, 선택 버튼이 보입니다.",
          "caption": "보호구 선택 UI — 실제 실행 화면입니다."
        }
      ],
      "url": "",
      "platform": "PC VR",
      "collaboration": "둥그리소프트 재직 · 개발 실무 참여",
      "summary": "기능 보완·UI 연동·시나리오 검증을 경험했습니다.",
      "outcome": "훈련 결과 표시와 재학습 동작을 연결하고 시나리오 진행을 확인했습니다.",
      "implementationOverview": {
        "title": "맡은 업무 흐름",
        "intro": "소스 코드는 공개할 수 없어서 맡은 기능을 입력과 결과 중심으로 설명합니다.",
        "steps": [
          {
            "title": "훈련 진행과 안내 UI",
            "detail": "현재 훈련 단계에서 필요한 안내와 사용자 수행 흐름이 이어지도록 진행 로직과 UI 연결을 보완했습니다."
          },
          {
            "title": "평가 표시와 재학습",
            "detail": "수행 결과를 평가 화면에 표시하고 재학습 동작으로 이어지도록 연결했습니다. 화면에 보이는 결과와 다음 동작이 일치하는지도 확인했습니다."
          },
          {
            "title": "자료 적용과 시나리오 확인",
            "detail": "수령한 UI·학습 자료를 반영하고 단계별 진행을 확인했습니다. 공용 기능을 바꿨을 때 다른 진행 경로에 영향을 주는지도 살폈습니다."
          }
        ],
        "boundary": "화면은 시설·공정 정보가 드러나지 않는 부분만 잘라 실었습니다."
      },
      "period": "2026.08부터 약 3개월"
    }
  ]
};
