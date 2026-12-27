# M005: 입력 완성

전체 일정, 상태 표시, 플랫폼 구분은 [마일스톤 README](README.md)를 참고합니다.

| 상태 | 플랫폼 | 과제 | 대상 경로 | 완료 기준 |
| :---: | :--- | :--- | :--- | :--- |
| [x] | Windows | IME: IMM32(이후 TSF) | `native/`, `event.avo`, `ui.avo` | 한글 조합 중 글자가 입력란에 표시되고 확정 후 커서 위치가 맞음 |
| [ ] | Linux (Wayland) | IME: `text-input-v3` | `native/`, `event.avo`, `ui.avo` | 한글 조합 중 글자가 입력란에 표시되고 확정 후 커서 위치가 맞음 |
| [ ] | Linux (X11) | IME: XIM | `native/`, `event.avo`, `ui.avo` | 한글 조합 중 글자가 입력란에 표시되고 확정 후 커서 위치가 맞음 |
| [ ] | 공통 | 텍스트 편집: 선택, 커서 이동, 실행 취소, 단어 단위 이동 | `ui.avo` | `text_input`, `text_area` 편집 테스트 |
| [ ] | Windows | 클립보드: 텍스트와 이미지 | `clipboard.avo`, `native/` | 다른 앱과 복사·붙여넣기 |
| [ ] | Linux (Wayland) | 클립보드: 텍스트와 이미지 | `clipboard.avo`, `native/` | 다른 앱과 복사·붙여넣기 |
| [ ] | Linux (X11) | 클립보드: 텍스트와 이미지 | `clipboard.avo`, `native/` | 다른 앱과 복사·붙여넣기 |
| [x] | 공통 | 드래그 앤 드롭: 앱 내부 끌기 | `ui.avo` | 끌기와 놓기의 `gui.testing` 테스트 |
| [ ] | Windows | 드래그 앤 드롭: 파일 드롭(`WM_DROPFILES`) | `native/` | 파일 탐색기에서 파일을 끌어 경로 수신 |
| [ ] | Linux (Wayland) | 드래그 앤 드롭: 파일 드롭(`wl_data_device`) | `native/` | 파일 탐색기에서 파일을 끌어 경로 수신 |
| [ ] | Linux (X11) | 드래그 앤 드롭: 파일 드롭(`Xdnd`) | `native/` | 파일 탐색기에서 파일을 끌어 경로 수신 |
| [x] | 공통 | 키보드 포커스 이동과 단축키(`keymap`) | `ui.avo` | Tab·Shift+Tab 순서, 포커스 표시, 단축키 테스트 |
| [x] | Windows | 커서 모양, 터치·펜, 트랙패드 제스처(확대·회전) | `window.avo`, `event.avo`, `native/` | 지원 장치에서 이벤트 수신. 장치가 없는 조합은 미검증으로 기록 |
| [ ] | Linux (Wayland) | 커서 모양, 터치·펜, 트랙패드 제스처(확대·회전) | `window.avo`, `event.avo`, `native/` | 지원 장치에서 이벤트 수신. 장치가 없는 조합은 미검증으로 기록 |
| [ ] | Linux (X11) | 커서 모양, 터치·펜, 트랙패드 제스처(확대·회전) | `window.avo`, `event.avo`, `native/` | 지원 장치에서 이벤트 수신. 장치가 없는 조합은 미검증으로 기록 |

미완료 사유:

- IME (Wayland, X11): 실행 검증 기록이 없음
- 텍스트 편집: `editor_field`는 지원하지만, `text_input`과 `text_area`는 문자열 끝의 추가와 삭제만 지원
- 클립보드 (Windows): 클립보드 읽기와 쓰기는 확인. 다른 앱과 주고받은 기록이 없음
- 클립보드 (Wayland, X11): 실행 검증 기록이 없음
- 파일 드롭 (Windows): 합성 `WM_DROPFILES` 메시지로만 확인. 파일 탐색기를 사용한 기록이 없음
- 파일 드롭 (Wayland, X11): 실행 검증 기록이 없음
- 커서·터치·제스처 (Wayland, X11): 장치가 필요 없는 커서 모양도 실행 검증 기록이 없음
