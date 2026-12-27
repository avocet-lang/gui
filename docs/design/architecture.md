# 아키텍처

```text
┌───────────────────────────────────────────────────────────────────┐
│ 사용자 앱 (.avo)                                                  │
├───────────────────────────────────────────────────────────────────┤
│ gui.ui · gui.cmd · gui.anim · gui.style      선언형 계층 (Avocet) │
│   트리 비교(diff) → 레이아웃 → 스타일 → gfx.Scene 생성            │
├───────────────────────────────────────────────────────────────────┤
│ gui.window · gui.event · gui.gfx · gui.text  저수준 계층 (Avocet) │
├───────────────────────────────────────────────────────────────────┤
│ native/ (C11 shim · C++20 CPU renderer, use c 로 호출)            │
│   Windows: Win32 · Direct3D 11 · FreeType/HarfBuzz · IMM32/TSF    │
│   Linux:   Wayland/X11 · Vulkan · FreeType/HarfBuzz/fontconfig    │
│            · text-input-v3/XIM · AT-SPI                           │
│   공통:    Blend2D CPU 래스터라이저 · LunaSVG 정적 SVG            │
└───────────────────────────────────────────────────────────────────┘
```

위젯, 레이아웃, 트리 비교, 스타일, 애니메이션, 이벤트 분배는 모두 Avocet으로 작성합니다. `native/`는 OS와 GPU API에 닿는 부분만 담는 얇은 C 계층이며, 다음 이유로 필요합니다.

- `WndProc`과 Wayland 리스너는 C 계층에서 플랫폼 이벤트를 받아 공통 큐에 넣습니다. Avocet은 `event.poll`·`event.wait`로 이벤트를 직접 읽거나 `event.run`으로 핸들러에 전달합니다.
- C 계층은 플랫폼 API에 맞춰 창을 제어하고 CPU 프레임 버퍼를 표시합니다. Avocet은 논리 픽셀로 기록한 그리기 명령을 C 함수에 전달합니다.

C 계층의 경계는 내부 구현이므로, FFI 기능이 늘어나 경계를 옮기더라도 공개 API는 바뀌지 않습니다. 외부 렌더링 라이브러리와 라이선스 고지는 [THIRD_PARTY_NOTICES.md](../../THIRD_PARTY_NOTICES.md)에 있습니다.

## 디렉터리 구조

```text
avocet-gui/
├── Avocet.toml          # 패키지 매니페스트 (entry = src/lib.avo, exports)
├── LICENSE              # Apache License 2.0
├── README.md
├── api/gui.api          # 공개 API 스냅숏 (avocet doc 출력)
├── docs/
│   ├── README.md        # 문서 목록
│   ├── manual/          # 환경 설정, 튜토리얼, 예제, 개발 검사
│   ├── api/             # API 규약, 모듈 구성, 안정성 정책
│   ├── design/          # 설계 원칙, 아키텍처, 개발 전략
│   ├── milestone/       # 마일스톤과 버전 계획
│   ├── hotfix/          # 발견된 문제와 수정 기록
│   ├── discuss/         # 결정 전에 논의가 필요한 주제
│   ├── reports/         # 검토·성능·안정화 보고서
│   └── rfcs/            # API 변경 제안
├── src/
│   ├── lib.avo          # gui: App, run, version
│   ├── error.avo        # 공통 오류
│   ├── geom.avo  color.avo  layout.avo  style.avo
│   ├── window.avo  event.avo  gfx.avo  text.avo  image.avo
│   ├── ui.avo  cmd.avo  anim.avo
│   ├── clipboard.avo  dialog.avo
│   └── testing.avo
├── native/              # C11 shim (CMake)
│   ├── include/avogui.h
│   ├── win32/  wayland/  x11/
│   └── render/          # D3D11, Vulkan, CPU 래스터라이저
├── examples/
│   └── design/          # 공개 API 타입 검사 예제
└── tests/               # 통합 테스트와 기준 이미지
```
