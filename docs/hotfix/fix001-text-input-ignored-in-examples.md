# FIX001: m008, m009 예제에서 텍스트가 입력되지 않음

- 상태: 원인 확인
- 심각도: 높음
- 플랫폼: 공통
- 발견일: 2026-12-27
- 발견 버전: `gui 0.0.1` (`fb18369`), `avocet 0.1.6`
- 관련 마일스톤: [M005](../milestone/m005-input.md), [M008](../milestone/m008-accessibility-multi-window-os-integration.md), [M009](../milestone/m009-stabilization.md)

## 증상

- 기대 동작: 입력 박스를 클릭하고 키보드로 입력하면 글자가 표시된다.
- 실제 동작: 포커스는 표시되지만 글자가 입력되지 않는다. 오류 메시지는 없다.

## 재현 방법

1. `avocet run examples/m008`을 실행하고 "Notes editor" 입력 박스를 클릭해 글자를 입력한다.
2. `avocet run examples/m009`를 실행하고 Todo 탭의 "New task" 입력 박스에 글자를 입력한다.

항상 재현된다. 창 없이 `editor_field`에 포커스를 주고 `gui.handle_multi_event`로 `TextInput("X")`를 보냈을 때도 메시지가 0개이고 값이 바뀌지 않았다.

## 원인

두 예제가 텍스트 입력 이벤트를 `editor.State`에 반영하지 않는다.

1. 네이티브 계층(`native/win32/window.c`)은 `WM_CHAR`와 IME 메시지를 이벤트로 보낸다.
2. 두 예제의 입력 박스는 `ui.editor_field`다. 이 위젯은 상태를 그리고 포커스만 받으며, 값 변경 콜백이 없다. 앱이 `editor.insert`, `editor.handle_key`, `editor.apply_ime`를 직접 호출해야 한다.
3. 두 예제는 이벤트를 `gui.handle_multi_event`에만 넘긴다. 이 함수가 호출하는 `handle_view_event`(`src/lib.avo`)에는 `TextInput`과 `Ime` 처리가 없어 이벤트가 버려진다.

같은 위젯을 쓰는 `examples/m005`는 이벤트를 직접 처리하므로 정상이다. m009 스모크 테스트는 `editor.insert`를 직접 호출해 이벤트 경로를 검사하지 않으므로 이 문제를 찾지 못했다.

## 영향 범위

- 영향: `examples/m008`, `examples/m009`. `editor_field`를 쓰면서 이벤트를 직접 처리하지 않는 앱에도 같은 문제가 생긴다.
- 우회 방법: 앱에서 `examples/m005`의 `handle`처럼 키, 텍스트, IME 이벤트를 처리한다.

## 수정 방안

두 예제에 `examples/m005`와 같은 이벤트 처리를 추가한다. 키, 텍스트, IME, 포커스 해제, 포인터 이벤트를 처리하고 `window.set_ime_area`로 IME 위치를 갱신한다. 공개 API는 바뀌지 않는다.

- `ui.text_input`으로 교체: 콜백이 `gui.run` 경로에서만 동작하고 문자열 끝에서만 편집할 수 있어 선택하지 않는다.
- 라이브러리가 `editor_field` 입력을 자동 처리: 근본적인 방법이지만 상태 소유 방식과 공개 API를 바꾸므로 별도 논의가 필요하다.

## 완료 확인

| 상태 | 플랫폼 | 확인할 내용 | 확인 방법 |
| :---: | :--- | :--- | :--- |
| [ ] | 공통 | `TextInput`, `Ime`, 키 이벤트를 보내면 값이 바뀜 | 두 예제의 `--smoke`에 이벤트 경로 검사 추가 |
| [ ] | Windows | 영문과 한글 입력, 커서 이동, 선택 | 두 예제를 실행해 직접 입력 |
| [ ] | Linux (Wayland) | 영문과 한글 입력, 커서 이동, 선택 | 두 예제를 실행해 직접 입력 |
| [ ] | Linux (X11) | 영문과 한글 입력, 커서 이동, 선택 | 두 예제를 실행해 직접 입력 |

## 해결 기록

- 해결일:
- 수정 커밋:
- 남은 문제:
