# FIX007: 보조 창과 모달 창에서 콜백형 위젯이 동작하지 않음

- 상태: 원인 확인
- 심각도: 높음
- 플랫폼: 공통
- 발견일: 2026-12-27
- 발견 버전: `gui 0.0.1` (`fb18369`), `avocet 0.1.6`
- 관련 마일스톤: [M005](../milestone/m005-input.md), [M008](../milestone/m008-accessibility-multi-window-os-integration.md)

## 증상

- 기대 동작: `gui.run` 앱의 보조 창과 모달 창에서도 `text_input`, `slider` 등의 콜백이 호출된다.
- 실제 동작: 주 창에서만 콜백이 호출된다.

## 재현 방법

1. `gui.run` 앱에서 `ui.window` 안에 `ui.text_input`을 배치한다.
2. 보조 창의 입력 박스에 글자를 입력한다.

코드 분석으로 확인했으며, 보조 창을 띄워 재현하지는 않았다. 같은 처리 경로인 `gui.handle_multi_event`에 `TextInput`을 보내면 `text_input`의 메시지가 0개이고, `gui.handle_app_view_event`에 보내면 1개인 것은 확인했다.

## 원인

`handle_app_multi_event`(`src/lib.avo`)는 이벤트 대상이 주 창이고 모달 창이 없을 때만 콜백을 처리하는 `handle_app_view_event`를 호출한다. 그 외에는 `handle_multi_event`로 보내며, 이 함수는 콜백 처리가 없는 `handle_view_event`를 사용한다.

## 영향 범위

- 영향: 보조 창과 모달 창의 `text_input`, `text_area`, `combo_box`, `slider`, `number_input`과 콜백형 드롭, 분할 창, 캔버스. `gui.handle_multi_event`를 직접 호출하는 앱은 주 창에서도 같은 제약이 있다.
- 우회 방법: 콜백형 위젯을 주 창에만 배치한다.

## 수정 방안

자식 창 이벤트도 `handle_app_view_event`로 처리하도록 `handle_app_multi_event`를 고친다. 모달 창이 있을 때 주 창의 입력을 막는 동작과 자식 창의 닫기 처리는 유지한다.

`gui.handle_multi_event`도 콜백을 처리하게 할지는 직접 만든 이벤트 루프의 동작에 영향을 주므로 별도 논의가 필요하다.

## 완료 확인

| 상태 | 플랫폼 | 확인할 내용 | 확인 방법 |
| :---: | :--- | :--- | :--- |
| [ ] | 공통 | 보조 창의 `text_input`과 `slider`가 메시지를 전달함 | 창 없는 다중 창 테스트 추가 |
| [ ] | 공통 | 모달 창의 콜백은 동작하고 주 창 입력은 차단됨 | 창 없는 다중 창 테스트 추가 |
| [ ] | 공통 | 기존 다중 창 동작 유지 | `avocet run examples/m008 -- --smoke` |

## 해결 기록

- 해결일:
- 수정 커밋:
- 남은 문제:
