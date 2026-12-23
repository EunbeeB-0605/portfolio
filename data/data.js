// 포트폴리오 내용 — 관리자 페이지(admin.html)가 저장하는 파일입니다.
window.PORTFOLIO = {
  "profile": {
    "name": "백은비",
    "role": "Game UI Artist",
    "image": "assets/sample/profile.svg"
  },
  "sections": [
    {
      "title": "소개",
      "body": "게임 UI 아티스트입니다.\n읽기 쉬운 화면과 손맛 있는 인터랙션을 만듭니다."
    },
    {
      "title": "경력",
      "body": "2023 – 현재\n○○ 게임 UI 아티스트\n\n2020 – 2023\n○○ 스튜디오 UI 디자이너"
    },
    {
      "title": "연락처",
      "body": "email@example.com"
    }
  ],
  "skills": [
    {
      "name": "Photoshop",
      "icon": "assets/sample/skill-ps.svg"
    },
    {
      "name": "Illustrator",
      "icon": "assets/sample/skill-ai.svg"
    },
    {
      "name": "Figma",
      "icon": "assets/sample/skill-fg.svg"
    },
    {
      "name": "Unreal Engine",
      "icon": "assets/sample/skill-ue.svg"
    },
    {
      "name": "Unity",
      "icon": "assets/sample/skill-un.svg"
    }
  ],
  "tabs": [
    {
      "id": "company",
      "name": "회사"
    },
    {
      "id": "personal",
      "name": "개인"
    },
    {
      "id": "tools",
      "name": "제작 툴"
    }
  ],
  "projects": [
    {
      "id": "p01",
      "tab": "company",
      "title": "로비 UI 리뉴얼",
      "year": "2026",
      "cover": "assets/sample/p01-cover.svg",
      "blocks": [
        {
          "type": "image",
          "src": "assets/sample/p01-1.svg"
        },
        {
          "type": "text",
          "text": "메인 로비의 정보 구조를 정리하고 버튼 위계를 다시 잡았습니다."
        },
        {
          "type": "image",
          "src": "assets/sample/p01-motion.svg"
        },
        {
          "type": "image",
          "src": "assets/sample/p01-2.svg"
        },
        {
          "type": "text",
          "text": "아래는 Beyound 로 만든 프로토입니다. 직접 눌러 보세요."
        },
        {
          "type": "beyound",
          "src": "assets/sample/sample-proto.bpt"
        }
      ],
      "hidden": true
    },
    {
      "id": "p02",
      "tab": "company",
      "title": "상점 · 결제 UI",
      "year": "2025",
      "cover": "assets/sample/p02-cover.svg",
      "blocks": [
        {
          "type": "image",
          "src": "assets/sample/p02-1.svg"
        },
        {
          "type": "image",
          "src": "assets/sample/p02-motion.svg"
        },
        {
          "type": "image",
          "src": "assets/sample/p02-2.svg"
        }
      ]
    },
    {
      "id": "p03",
      "tab": "company",
      "title": "전투 HUD",
      "year": "2025",
      "cover": "assets/sample/p03-cover.svg",
      "blocks": [
        {
          "type": "image",
          "src": "assets/sample/p03-1.svg"
        },
        {
          "type": "image",
          "src": "assets/sample/p03-2.svg"
        }
      ]
    },
    {
      "id": "p04",
      "tab": "company",
      "title": "이벤트 팝업 패키지",
      "year": "2024",
      "cover": "assets/sample/p04-motion.svg",
      "blocks": [
        {
          "type": "image",
          "src": "assets/sample/p04-1.svg"
        },
        {
          "type": "image",
          "src": "assets/sample/p04-motion.svg"
        },
        {
          "type": "image",
          "src": "assets/sample/p04-2.svg"
        }
      ]
    },
    {
      "id": "p05",
      "tab": "company",
      "title": "아이콘 세트",
      "year": "2024",
      "cover": "assets/sample/p05-cover.svg",
      "blocks": [
        {
          "type": "image",
          "src": "assets/sample/p05-1.svg"
        },
        {
          "type": "image",
          "src": "assets/sample/p05-2.svg"
        }
      ]
    },
    {
      "id": "p06",
      "tab": "company",
      "title": "캐릭터 정보창",
      "year": "2023",
      "cover": "assets/sample/p06-cover.svg",
      "blocks": [
        {
          "type": "image",
          "src": "assets/sample/p06-1.svg"
        },
        {
          "type": "image",
          "src": "assets/sample/p06-2.svg"
        }
      ]
    },
    {
      "id": "p07",
      "tab": "personal",
      "title": "판타지 인벤토리",
      "year": "2026",
      "cover": "assets/sample/p07-cover.svg",
      "blocks": [
        {
          "type": "image",
          "src": "assets/sample/p07-1.svg"
        },
        {
          "type": "image",
          "src": "assets/sample/p07-motion.svg"
        },
        {
          "type": "image",
          "src": "assets/sample/p07-2.svg"
        }
      ]
    },
    {
      "id": "p08",
      "tab": "personal",
      "title": "SF 메인 메뉴",
      "year": "2025",
      "cover": "assets/sample/p08-cover.svg",
      "blocks": [
        {
          "type": "image",
          "src": "assets/sample/p08-1.svg"
        },
        {
          "type": "image",
          "src": "assets/sample/p08-2.svg"
        }
      ]
    },
    {
      "id": "p09",
      "tab": "personal",
      "title": "로고 타이틀",
      "year": "2024",
      "cover": "assets/sample/p09-cover.svg",
      "blocks": [
        {
          "type": "image",
          "src": "assets/sample/p09-1.svg"
        },
        {
          "type": "image",
          "src": "assets/sample/p09-2.svg"
        }
      ]
    },
    {
      "id": "tool-beyound",
      "tab": "tools",
      "title": "Beyound",
      "year": "2026",
      "cover": "tools/beyound/cover.svg?v=2",
      "page": "tools/beyound/",
      "heroKicker": "UI/UX Design Prototyping tool",
      "layout": "showcase",
      "blocks": [
        {
          "type": "text",
          "text": "Figma에서 화면을 만들고 ProtoPie에서 움직임을 붙이면서 느낀 불편함에서 출발했습니다. 두 작업을 한곳에서 이어가고 싶었고, 그 뜻을 담은 Beyond에 U를 더해 YOU, 만드는 사람을 이름 안에 담았습니다."
        },
        {
          "type": "text",
          "section": true,
          "layout": "pair",
          "kicker": "Familiar Features",
          "text": "우리에게 익숙한 기능"
        },
        {
          "type": "text",
          "feature": true,
          "text": "UI 디자인과 컴포넌트\nHUD와 메뉴에 쓸 아이콘을 디자인하고 컴포넌트로 만듭니다. 여러 화면에 배치한 아이콘도 원본을 수정하면 함께 바뀝니다."
        },
        {
          "type": "image",
          "src": "tools/beyound/beyound-01.png",
          "alt": "HUD와 메뉴 아이콘을 컴포넌트로 정리한 Beyound 디자인 캔버스",
          "width": 1916,
          "height": 1026
        },
        {
          "type": "text",
          "feature": true,
          "text": "공용 라이브러리\n기본 색상과 아이템 등급별 색상에 이름을 붙여 변수로 저장합니다. 컴포넌트와 색상 변수를 라이브러리로 묶어 다른 작업에서도 꺼내 쓸 수 있습니다."
        },
        {
          "type": "image",
          "src": "tools/beyound/beyound-02.png",
          "alt": "기본 색상과 등급별 색상을 이름과 색상값으로 관리하는 로컬 변수 창",
          "width": 1919,
          "height": 1031
        },
        {
          "type": "text",
          "section": true,
          "layout": "rows",
          "kicker": "Enhanced Features",
          "text": "더 보강된 기능"
        },
        {
          "type": "text",
          "feature": true,
          "text": "모서리 모양 옵션\n같은 사각형의 모서리를 둥글게 다듬거나 사선으로 깎을 수 있습니다. 버튼을 다시 그리지 않고도 여러 형태를 비교할 수 있습니다."
        },
        {
          "type": "image",
          "src": "tools/beyound/beyound-03.gif",
          "alt": "사각형의 모서리 반경과 모양을 바꾸는 과정"
        },
        {
          "type": "text",
          "feature": true,
          "text": "틴트 컬러\n빛이 번지는 이미지에 틴트를 적용해 밝기와 투명도 차이를 살리면서 색을 바꿉니다. 같은 효과를 버튼 상태에 따라 다른 색으로 표현할 수 있습니다."
        },
        {
          "type": "image",
          "src": "tools/beyound/beyound-04.gif",
          "alt": "틴트와 일반 혼합 모드를 전환해 붉은빛의 번짐을 비교하는 화면"
        },
        {
          "type": "text",
          "feature": true,
          "text": "이미지를 벡터로 변환\n이미지의 윤곽을 따라 벡터 경로를 만듭니다. 미리보기에서 변환 결과를 확인한 뒤, 필요한 지점만 선택해 곡선을 다듬을 수 있습니다."
        },
        {
          "type": "image",
          "src": "tools/beyound/beyound-05.gif",
          "alt": "버튼 이미지를 벡터로 변환한 뒤 윤곽의 편집점을 확인하는 과정"
        },
        {
          "type": "text",
          "feature": true,
          "text": "벡터와 이미지 슬라이서\n늘어날 부분을 가이드로 지정하면 버튼 너비를 바꿔도 둥근 테두리와 모서리 장식이 유지됩니다. 벡터와 이미지에 같은 방식으로 적용할 수 있습니다."
        },
        {
          "type": "image",
          "src": "tools/beyound/beyound-06.gif",
          "alt": "벡터와 이미지 버튼에 슬라이스 가이드를 설정하고 가로로 늘리는 과정"
        },
        {
          "type": "text",
          "feature": true,
          "text": "Quad Distort\n네 꼭짓점을 따로 움직여 기울기와 원근감을 조절합니다. 한쪽이 좁아지는 버튼이나 비스듬한 패널도 기존 도형에서 바로 만들 수 있습니다."
        },
        {
          "type": "image",
          "src": "tools/beyound/beyound-07.gif",
          "alt": "Quad Distort로 버튼의 네 꼭짓점을 움직여 형태를 변형하는 과정"
        },
        {
          "type": "text",
          "section": true,
          "layout": "preview",
          "kicker": "Prototype Preview",
          "text": "프로토타입 미리보기"
        },
        {
          "type": "text",
          "text": "각종 트리거를 사용하여 작동 프로토타입을 제작할 수 있다."
        },
        {
          "type": "image",
          "src": "tools/beyound/beyound-08.gif",
          "alt": "Beyound 타임라인에서 설정한 퀘스트 화면을 미리보기로 실행하는 모습"
        }
      ]
    },
    {
      "id": "tool-figma-plug-in",
      "tab": "tools",
      "title": "Plugin",
      "year": "2026",
      "cover": "tools/figma-plug-in/cover.svg?v=3",
      "page": "tools/figma-plug-in/",
      "blocks": [
        {
          "type": "text",
          "text": "게임 UI를 만들면서 같은 아이콘의 색을 상태별로 바꾸고, 수정한 리소스를 하나씩 내보내는 일이 잦았습니다. 시안을 비교하고 다듬는 데 더 많은 시간을 쓰고 싶어, 자주 반복하던 작업을 Figma와 Photoshop 안에서 간편하게 처리할 수 있는 플러그인을 만들었습니다."
        },
        {
          "type": "text",
          "section": true,
          "layout": "rows",
          "restartNumbering": true,
          "kicker": "Figma Plugins",
          "text": "피그마 플러그인"
        },
        {
          "type": "text",
          "feature": true,
          "text": "Image Vectorizer\nPNG 아이콘을 편집 가능한 벡터로 변환합니다. 북마크 아이콘의 색상 수와 경로 정밀도를 조절한 뒤, 생성된 벡터의 편집점을 확인합니다."
        },
        {
          "type": "image",
          "src": "tools/figma-plug-in/image-vectorizer.gif",
          "alt": "노란 북마크 아이콘의 윤곽을 정리하고 벡터 경로를 만드는 과정",
          "width": 2214,
          "height": 1397
        },
        {
          "type": "text",
          "feature": true,
          "text": "Color Tint\n빛이 번지는 프레임의 투명도를 유지하면서 색을 바꿉니다. 색상을 선택할 때마다 캔버스에 바로 반영돼 여러 색을 빠르게 비교할 수 있습니다."
        },
        {
          "type": "image",
          "src": "tools/figma-plug-in/color-tint.gif",
          "alt": "Color Tint에서 프레임의 빛 번짐을 빨간색과 노란색으로 바꾸는 과정",
          "width": 2214,
          "height": 1397
        },
        {
          "type": "text",
          "feature": true,
          "text": "Image & Vector Slicer\n이미지와 벡터에서 고정할 부분과 늘릴 부분을 나눕니다. 팝업 장식의 양쪽은 고정하고 가운데 27px만 가로로 늘어나도록 설정해 컴포넌트로 만듭니다."
        },
        {
          "type": "image",
          "src": "tools/figma-plug-in/image-vector-slicer.png",
          "alt": "팝업 장식의 가운데 구간만 가로로 늘어나도록 지정한 Image & Vector Slicer 설정",
          "width": 1799,
          "height": 1282
        },
        {
          "type": "text",
          "section": true,
          "layout": "rows",
          "restartNumbering": true,
          "kicker": "Photoshop Plugins",
          "text": "포토샵 플러그인"
        },
        {
          "type": "text",
          "feature": true,
          "text": "Canvas PNG Export\n여러 레이어와 그룹을 선택해 PNG로 한 번에 내보냅니다. 저장 배율과 파일 이름에 붙일 접두사·접미사를 지정할 수 있습니다."
        },
        {
          "type": "image",
          "src": "tools/figma-plug-in/canvas-png-export.png",
          "alt": "Canvas PNG Export에서 아이콘 그룹 17개를 선택하고 배율과 파일 이름을 설정하는 화면",
          "width": 570,
          "height": 1066
        },
        {
          "type": "text",
          "feature": true,
          "text": "Mobile Preview\n포토샵 작업 화면 옆에서 기기별 화면 크기로 UI를 확인합니다. 기종과 화면 방향을 선택하고 자동 갱신을 켜면 수정한 결과를 바로 비교할 수 있습니다."
        },
        {
          "type": "image",
          "src": "tools/figma-plug-in/mobile-preview.png",
          "alt": "포토샵 원본 화면과 스마트폰 세로 화면에서의 게임 UI 크기를 비교하는 Mobile Preview",
          "width": 1930,
          "height": 1932
        }
      ],
      "heroKicker": "FIGMA / PHOTOSHOP",
      "layout": "showcase"
    },
    {
      "id": "tool-color-tint",
      "tab": "tools",
      "title": "Color Tint",
      "year": "2026",
      "cover": "tools/color-tint/cover.svg",
      "page": "tools/color-tint/",
      "blocks": [
        {
          "type": "text",
          "text": "같은 아이콘의 실루엣을 유지하며 상태나 테마별 색상 버전을 만드는 Figma 플러그인."
        },
        {
          "type": "image",
          "src": "tools/color-tint/actual-screen.jpg",
          "alt": "원본 아이콘과 Color Tint 색상 미리보기"
        },
        {
          "type": "text",
          "text": "Figma에서 같은 아이콘에 곱하기 모드를 적용하기 전 색상을 미리 본 화면."
        },
        {
          "type": "text",
          "text": "만든 이유\n상태마다 아이콘을 다시 그리지 않고, 같은 리소스를 바탕으로 서로 다른 컬러 처리를 빠르게 비교하고 싶었습니다."
        },
        {
          "type": "text",
          "text": "사용 흐름\n레이어를 선택하고 곱하기·색 덮기·컬러라이즈 중 하나를 적용합니다. 강도와 알파를 조절하면서 미리보기에서 비교할 수 있습니다."
        },
        {
          "type": "text",
          "text": "결과물\n결과를 별도 레이어로 만들어 원본을 남길 수 있습니다. 벡터·텍스트·그룹을 이미지로 처리할 때는 래스터 배율을 선택합니다."
        },
        {
          "type": "image",
          "src": "tools/color-tint/workflow.svg",
          "alt": "ORIGINAL → MULTIPLY → COLORIZE"
        },
        {
          "type": "text",
          "text": "핵심 작업 흐름을 설명하기 위해 새로 그린 예시입니다. 실제 앱 화면은 아닙니다."
        }
      ],
      "heroKicker": "FIGMA PLUGIN / COLOR",
      "hidden": true
    },
    {
      "id": "tool-image-vectorizer",
      "tab": "tools",
      "title": "Image Vectorizer",
      "year": "2026",
      "cover": "tools/image-vectorizer/cover.svg",
      "page": "tools/image-vectorizer/",
      "blocks": [
        {
          "type": "text",
          "text": "PNG 아이콘을 픽셀 계단이 덜 보이는 편집 가능한 벡터 경로로 바꾸는 Figma 플러그인."
        },
        {
          "type": "image",
          "src": "tools/image-vectorizer/actual-screen.jpg",
          "alt": "Figma에서 원본과 벡터 윤곽을 비교하는 화면"
        },
        {
          "type": "text",
          "text": "분홍색 윤곽선을 원본 PNG에 겹쳐 확인한 뒤, 편집 가능한 벡터를 생성했습니다."
        },
        {
          "type": "text",
          "text": "만든 이유\n자동 추적 결과에 픽셀 계단이 많이 남으면, 작은 아이콘도 확대했을 때 외곽이 지글거려 수동 정리가 필요했습니다."
        },
        {
          "type": "text",
          "text": "사용 흐름\n투명 경계를 픽셀 사이에서 보간하고 곡선을 베지어로 맞춥니다. 작은 구멍과 분리된 윤곽을 보존하면서 정밀도·모서리·노이즈 제거를 조정할 수 있습니다."
        },
        {
          "type": "text",
          "text": "결과물\n원본에 윤곽을 겹쳐 비교한 뒤 벡터를 별도 생성합니다. 단색이나 소수 색상의 아이콘에 적합하고, 사진이나 복잡한 그라데이션은 색면으로 단순화됩니다."
        },
        {
          "type": "image",
          "src": "tools/image-vectorizer/workflow.svg",
          "alt": "PIXEL EDGE → CURVE FIT → EDITABLE PATH"
        },
        {
          "type": "text",
          "text": "핵심 작업 흐름을 설명하기 위해 새로 그린 예시입니다. 실제 앱 화면은 아닙니다."
        }
      ],
      "heroKicker": "FIGMA PLUGIN / VECTOR",
      "hidden": true
    },
    {
      "id": "tool-vector-image-slicer",
      "tab": "tools",
      "title": "Vector & Image Slicer",
      "year": "2026",
      "cover": "tools/vector-image-slicer/cover.svg",
      "page": "tools/vector-image-slicer/",
      "blocks": [
        {
          "type": "text",
          "text": "프레임에서 고정할 장식과 늘어날 영역을 나눠, 크기가 달라져도 형태가 유지되도록 만드는 Figma 플러그인."
        },
        {
          "type": "image",
          "src": "tools/vector-image-slicer/actual-screen.jpg",
          "alt": "Figma 플러그인의 25슬라이스 고정·늘림 가이드"
        },
        {
          "type": "text",
          "text": "원본 프레임 옆에서 행·열의 고정 영역과 늘어나는 영역을 25개 칸으로 확인한 화면."
        },
        {
          "type": "text",
          "text": "만든 이유\n배경을 통째로 늘리면 테두리와 모서리 장식까지 같이 변형됩니다. 고정 영역과 늘어날 영역을 디자인 단계에서 구분하고 싶었습니다."
        },
        {
          "type": "text",
          "text": "사용 흐름\n이미지나 벡터를 선택한 뒤 3·9·25 슬라이스 프리셋에서 시작합니다. 행·열을 추가해 띠 너비와 고정·늘이기 여부를 지정하고 가이드를 미리 봅니다."
        },
        {
          "type": "text",
          "text": "결과물\n결과를 Figma 컴포넌트로 만들 수 있습니다. 조각을 수정하거나 필요할 때 원본으로 되돌리는 흐름도 마련했습니다."
        },
        {
          "type": "image",
          "src": "tools/vector-image-slicer/workflow.svg",
          "alt": "SET GUIDES → PIN DETAILS → RESIZE"
        },
        {
          "type": "text",
          "text": "핵심 작업 흐름을 설명하기 위해 새로 그린 예시입니다. 실제 앱 화면은 아닙니다."
        }
      ],
      "heroKicker": "FIGMA PLUGIN / LAYOUT",
      "hidden": true
    },
    {
      "id": "tool-slice-maker",
      "tab": "tools",
      "title": "Slice Maker",
      "year": "2026",
      "cover": "tools/slice-maker/cover.svg?v=2",
      "page": "tools/slice-maker/",
      "layout": "showcase",
      "blocks": [
        {
          "type": "text",
          "text": "툴팁은 문구에 따라 길이가 달라져도 둥근 모서리와 장식은 원래 모양을 유지해야 했습니다. 작은 텍스처 한 장을 여러 크기로 쓰고 싶어 Slice Maker를 만들었습니다. 9슬라이스와 25슬라이스로 장식은 그대로 두고 반복되는 부분만 줄일 수 있습니다."
        },
        {
          "type": "text",
          "section": true,
          "layout": "stack",
          "kicker": "Tool Examples",
          "text": "슬라이스 적용 예시"
        },
        {
          "type": "text",
          "feature": true,
          "text": "9슬라이스 · 툴팁 배경\n가이드를 움직여 둥근 모서리와 별 장식을 고정합니다. 가로와 세로로 늘릴 부분을 각각 1px씩 남겨 376 × 226px 배경을 92 × 85px로 줄였습니다."
        },
        {
          "type": "image",
          "src": "tools/slice-maker/slice-maker-09.gif",
          "alt": "툴팁 배경의 9슬라이스 가이드를 조정하고 잘라낸 결과를 확인하는 과정",
          "width": 1884,
          "height": 1206
        },
        {
          "type": "text",
          "feature": true,
          "text": "포토샵 플러그인용 Image Slicer"
        },
        {
          "type": "image",
          "src": "tools/slice-maker/photoshop-image-slicer.png",
          "alt": "포토샵에서 선택한 UI 패널과 Image Slicer의 9슬라이스 가이드 및 고정 여백 설정 화면",
          "width": 1769,
          "height": 1622
        }
      ],
      "heroKicker": "UI Sliced Resource Maker"
    },
    {
      "id": "tool-reflibrary",
      "tab": "tools",
      "title": "RefLibrary",
      "year": "2026",
      "cover": "tools/reflibrary/cover.svg?v=2",
      "page": "tools/reflibrary/",
      "heroKicker": "Reference Scrapbook",
      "layout": "showcase",
      "blocks": [
        {
          "type": "text",
          "text": "핀터레스트에 저장한 이미지의 원본이 사라지면 출처를 다시 찾기 어려웠고, 비슷한 색감이나 구도의 이미지를 비교하려면 여러 보드를 오가야 했습니다. 그래서 레퍼런스를 내 PC나 개인 클라우드에 직접 보관하고, 기억나는 키워드만으로 필요한 자료를 빠르게 모아 볼 수 있도록 RefLibrary를 만들었습니다."
        },
        {
          "type": "text",
          "section": true,
          "layout": "stack",
          "kicker": "Tool Examples",
          "text": "레퍼런스 검색과 관리"
        },
        {
          "type": "text",
          "feature": true,
          "text": "키워드를 조합해 원하는 이미지 찾기\n‘나무’를 선택하면 나무 이미지가 모입니다. 여기에 ‘픽셀’을 추가하고 ‘정확히 하나만 일치’를 선택하면 두 키워드가 모두 붙은 이미지는 빠집니다. 둘 중 하나라도 포함된 자료를 모두 보려면 ‘하나 이상 일치’로 바꿀 수 있습니다."
        },
        {
          "type": "image",
          "src": "tools/reflibrary/keyword-search.gif",
          "alt": "RefLibrary에서 나무와 픽셀 키워드를 추가하고 지우면서 갤러리의 검색 결과를 비교하는 과정",
          "width": 2371,
          "height": 1422
        },
        {
          "type": "text",
          "feature": true,
          "text": "이미지와 영상을 한 갤러리에 모으기\n파일을 끌어 놓거나 클립보드에서 붙여넣어 등록합니다. 썸네일 크기를 조절해 여러 시안을 비교하고, 세부 표현이 궁금한 이미지는 원본으로 열어 봅니다. GIF와 WebP, MP4와 AVI 파일도 함께 관리할 수 있습니다."
        },
        {
          "type": "image",
          "src": "tools/reflibrary/actual-screen.jpg",
          "alt": "풍경 이미지 여섯 장을 등록한 RefLibrary 갤러리와 키워드 목록, 썸네일 크기 조절 화면",
          "width": 1265,
          "height": 712
        },
        {
          "type": "text",
          "section": true,
          "layout": "preview",
          "kicker": "Reference Workflow",
          "text": "한 장의 이미지에 여러 키워드"
        },
        {
          "type": "text",
          "text": "밤하늘의 색감이 마음에 들어 저장한 산 풍경을 나중에는 배경 구도 때문에 다시 찾기도 합니다. 한 장에 ‘산’, ‘야경’, ‘색감’을 함께 붙여 두면 저장한 폴더를 기억하지 않아도 필요한 자료를 찾을 수 있습니다."
        },
        {
          "type": "image",
          "src": "tools/reflibrary/workflow.svg",
          "alt": "레퍼런스를 수집하고 키워드를 붙여 다시 검색하는 세 단계를 그린 설명 그림",
          "width": 984,
          "height": 350
        }
      ]
    },
    {
      "id": "tool-icon-master",
      "tab": "tools",
      "title": "Icon Master",
      "year": "2026",
      "cover": "tools/icon-master/cover.svg",
      "page": "tools/icon-master/",
      "heroKicker": "ICON REQUEST MANAGER",
      "layout": "showcase",
      "blocks": [
        {
          "type": "text",
          "text": "구글 시트에 여러 종류의 아이콘 발주가 쌓이면서 새로 그려야 할 아이콘과 등록만 남은 아이콘을 한눈에 구분하기 어려워졌습니다. 기획팀과 UI 팀이 품목별 진행 상황을 함께 볼 수 있도록 Icon Master를 만들었습니다. 언리얼 에디터와 연동해 제작 상태와 등록 여부도 자동으로 갱신됩니다."
        },
        {
          "type": "text",
          "section": true,
          "layout": "stack",
          "kicker": "Icon Workflow",
          "text": "아이콘 발주부터 등록까지"
        },
        {
          "type": "text",
          "feature": true,
          "text": "여러 품목이 섞여 있던 발주 시트\n기존에는 ‘DT 아이콘’ 구글 시트에 장비, 재화, 스킬 등 다양한 요청이 접수 순서대로 쌓였습니다. 발주량이 늘면서 이번 업데이트에 필요한 장비 아이콘을 찾는 일도 번거로워졌습니다. 카테고리와 마일스톤으로 행을 추리고, 멀리 떨어진 열을 오가며 요청 내용과 진행 상태를 대조해야 했습니다."
        },
        {
          "type": "image",
          "src": "tools/icon-master/request-sheet.svg",
          "alt": "기존 구글 시트를 가상 데이터로 재구성한 화면. 여러 카테고리 사이에 장비 아이콘 세 건이 흩어져 있습니다.",
          "width": 1440,
          "height": 618
        },
        {
          "type": "text",
          "feature": true,
          "text": "기획팀과 UI 팀이 함께 보는 품목별 현황\n기획자가 공유 링크를 열어 품목명과 마일스톤, 레퍼런스를 등록하면 요청이 카테고리별로 모입니다. UI 작업자는 ‘장비’ 탭에서 남은 작업량을 확인하고, 마일스톤을 선택해 이번 업데이트에 필요한 요청만 볼 수 있습니다."
        },
        {
          "type": "image",
          "src": "tools/icon-master/dashboard.svg",
          "alt": "가상 데이터로 재구성한 Icon Master 장비 탭. 장비 세 건 중 별빛 나침반의 아이콘은 완료, DT는 미등록으로 표시됩니다.",
          "width": 1440,
          "height": 956
        },
        {
          "type": "text",
          "feature": true,
          "text": "언리얼 에디터 연동과 상태 자동 갱신\n언리얼 에디터에서 Icon Master 데이터를 바로 등록하고 동기화할 수 있게 만들었습니다. 아이콘 제작 상태와 데이터 테이블(DT) 등록 상태는 각각 자동으로 갱신됩니다.\nUI 작업자는 ‘별빛 나침반’처럼 제작은 끝났지만 등록이 남은 품목을 바로 찾을 수 있습니다. 기획자도 담당자에게 따로 묻지 않고 등록 여부를 확인할 수 있습니다."
        },
        {
          "type": "image",
          "src": "tools/icon-master/editor-sync.svg",
          "alt": "가상 데이터로 재구성한 언리얼 에디터의 Icon Master 데이터 등록 메뉴와 별빛 나침반의 DT 상태가 미등록에서 등록으로 바뀌는 예시",
          "width": 1440,
          "height": 614
        }
      ]
    }
  ]
};
