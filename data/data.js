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
      "cover": "tools/beyound/cover.svg",
      "page": "tools/beyound/",
      "blocks": [
        {
          "type": "text",
          "text": "인터넷 연결 없이 UI 시안을 만들고 프로토타입으로 전달하는 Windows용 디자인 편집기."
        },
        {
          "type": "image",
          "src": "tools/beyound/workflow.svg"
        }
      ]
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
          "src": "tools/color-tint/workflow.svg"
        }
      ]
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
          "src": "tools/image-vectorizer/workflow.svg"
        }
      ]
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
          "src": "tools/vector-image-slicer/workflow.svg"
        }
      ]
    },
    {
      "id": "tool-slice-maker",
      "tab": "tools",
      "title": "Slice Maker",
      "year": "2026",
      "cover": "tools/slice-maker/cover.svg",
      "page": "tools/slice-maker/",
      "blocks": [
        {
          "type": "text",
          "text": "큰 UI 배경에서 반복 가능한 영역을 줄여, 게임용 슬라이스 PNG를 만드는 Windows 도구."
        },
        {
          "type": "image",
          "src": "tools/slice-maker/workflow.svg"
        }
      ]
    },
    {
      "id": "tool-reflibrary",
      "tab": "tools",
      "title": "RefLibrary",
      "year": "2026",
      "cover": "tools/reflibrary/cover.svg",
      "page": "tools/reflibrary/",
      "blocks": [
        {
          "type": "text",
          "text": "이미지와 영상 레퍼런스를 로컬에 모아 두고, 기억나는 키워드만으로 다시 찾는 Windows 라이브러리."
        },
        {
          "type": "image",
          "src": "tools/reflibrary/workflow.svg"
        }
      ]
    }
  ]
};
