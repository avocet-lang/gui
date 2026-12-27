# M002: 창과 이벤트

전체 일정, 상태 표시, 플랫폼 구분은 [마일스톤 README](README.md)를 참고합니다.

| 상태 | 플랫폼 | 과제 | 대상 경로 | 완료 기준 |
| :---: | :--- | :--- | :--- | :--- |
| [x] | Windows | C 계층 골격과 CMake 빌드, Avocet 링크 방법 확정 | `native/`, `tools/` | 한 명령으로 C 계층과 예제를 빌드 |
| [ ] | Linux | C 계층 골격과 CMake 빌드, Avocet 링크 방법 확정 | `native/`, `tools/` | 한 명령으로 C 계층과 예제를 빌드 |
| [x] | Windows | 창: Win32 창 생성, 메시지 펌프, 이벤트 큐, DPI 인식(Per-Monitor V2) | `native/win32/` | 창 열기·크기 변경·닫기, 마우스·키보드·휠 이벤트 수신 |
| [ ] | Linux (Wayland) | 창: xdg-shell, xdg-decoration, fractional-scale | `native/wayland/` | 창 열기·크기 변경·닫기, 마우스·키보드·휠 이벤트 수신 |
| [ ] | Linux (X11) | 창: X11 대체 경로 | `native/x11/` | 창 열기·크기 변경·닫기, 마우스·키보드·휠 이벤트 수신 |
| [x] | Windows | `gui.window`, `gui.event` 구현 | `window.avo`, `event.avo` | 저수준 이벤트 루프 예제가 기준 이벤트 순서를 출력 |
| [ ] | Linux (Wayland) | `gui.window`, `gui.event` 구현 | `window.avo`, `event.avo` | 저수준 이벤트 루프 예제가 기준 이벤트 순서를 출력 |
| [ ] | Linux (X11) | `gui.window`, `gui.event` 구현 | `window.avo`, `event.avo` | 저수준 이벤트 루프 예제가 기준 이벤트 순서를 출력 |
| [x] | Windows | 화면 표시 경로: CPU 프레임 버퍼를 Win32 DIB로 표시 | `native/win32/` | 단색 화면과 크기 변경 후 다시 그리기 |
| [ ] | Linux (Wayland) | 화면 표시 경로: CPU 프레임 버퍼를 `wl_shm`으로 표시 | `native/wayland/` | 단색 화면과 크기 변경 후 다시 그리기 |
| [ ] | Linux (X11) | 화면 표시 경로: CPU 프레임 버퍼를 `XPutImage`로 표시 | `native/x11/` | 단색 화면과 크기 변경 후 다시 그리기 |

미완료 사유:

- CMake 빌드 (Linux): CI에서 CMake 구성 실패
- 창 (Wayland, X11): 각 세션의 입력 이벤트 검증 기록이 없음
- `gui.window`, `gui.event` (Wayland, X11): 기준 순서와 비교한 기록이 없음
- 화면 표시 (Wayland, X11): 단색 화면과 크기 변경 후 다시 그리기의 검증 기록이 없음

기준 이벤트 순서는 `Opened` → `Resized` → `RedrawRequested` → `Resized` → `RedrawRequested` → `Closed`입니다. `node tools/build-m002.mjs --smoke`의 출력을 이 순서와 비교합니다.

`node tools/build-m002.mjs --smoke`는 같은 Avocet 예제로 열기, 초기 프레임, 크기 변경과 재그리기, 닫기를 검사합니다. `--run`은 포인터, 키, 스크롤 및 닫기 요청을 콘솔에 표시합니다. 입력과 포커스의 발생 시점은 OS가 결정하며, 예제는 창 수명 주기의 공통 순서를 검사합니다.

- Wayland는 `xdg-shell`을 사용합니다. `xdg-decoration`이 있으면 서버 장식을 요청합니다. 장식 협상이 없거나 컴포지터가 클라이언트 장식을 선택하면 클라이언트 영역만 표시합니다. `fractional-scale`과 `viewporter`가 함께 있으면 분수 배율을 적용하고, 그 외에는 출력의 정수 배율을 사용합니다. 데스크톱 위치와 프로그래밍 방식의 최소화 복원은 `Unsupported`를 반환합니다.
- X11의 전체화면과 최소화에는 해당 창 관리자 기능이 필요합니다. X11의 M002 배율은 1입니다. 모니터 열거와 모니터 간 DPI 검증은 M008, 커서 모양과 IME는 M005 범위입니다.
- M002의 `gfx.present`는 CPU에서 단색 사각형을 합성합니다. 다른 명령은 `Unsupported`를 반환하며 M003에서 구현합니다.
