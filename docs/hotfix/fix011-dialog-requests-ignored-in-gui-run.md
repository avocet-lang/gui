# FIX011: `gui.run` 앱에서 대화상자 요청이 실행되지 않음

- 상태: 원인 확인
- 심각도: 높음
- 플랫폼: 공통
- 발견일: 2026-12-27
- 발견 버전: `gui 0.0.1` (`58d23fc`), `avocet 0.1.6`
- 관련 마일스톤: [M004](../milestone/m004-declarative-ui-core.md), [M008](../milestone/m008-accessibility-multi-window-os-integration.md)

## 증상

- 기대 동작: `update`가 `cmd.request_open_files`, `cmd.request_save_file`, `cmd.request_show_message`를 반환하면 대화상자가 열리고 결과가 앱에 전달된다.
- 실제 동작: 대화상자가 열리지 않고 오류도 없다.

## 재현 방법

1. `gui.run` 앱의 버튼 메시지에서 `cmd.request_show_message`를 반환한다.
2. 버튼을 누른다.

코드 분석으로 확인했으며, 앱을 만들어 실행하지는 않았다.

## 원인

`request_*` 명령은 요청을 `Runtime.pending_dialogs`에 쌓는다. 쌓인 요청은 `gui.run_pending_dialogs`가 실행하는데, `gui.run`(`src/lib.avo`)은 이 함수를 호출하지 않는다. 결과를 앱 메시지로 바꾸는 방법도 없다.

## 영향 범위

- 영향: `gui.run`을 사용하면서 `cmd.request_*`로 대화상자를 여는 앱. `examples/m008`은 이벤트 루프에서 `run_pending_dialogs`를 직접 호출하므로 정상이다.
- 우회 방법: `cmd.open_files`, `cmd.save_file`, `cmd.show_message`를 사용한다. 단, 부모 창이 지정되지 않고 명령을 만드는 시점에 대화상자가 열린다([FIX004](fix004-cmd-perform-blocks-ui.md)).

## 수정 방안

`gui.run`이 메시지 처리 후 대기 중인 대화상자를 주 창을 부모로 열도록 한다. 결과를 `update`에 전달하려면 다음 중 하나가 필요하며, 공개 API에 영향을 주므로 먼저 결정해야 한다.

- 기존 `cmd.open_files` 등이 요청을 대기열에 넣고 콜백으로 결과를 전달하도록 바꾼다. 시그니처는 유지할 수 있다.
- `App`에 `DialogOutcome`을 메시지로 바꾸는 함수를 추가한다.

## 완료 확인

| 상태 | 플랫폼 | 확인할 내용 | 확인 방법 |
| :---: | :--- | :--- | :--- |
| [ ] | Windows | 대화상자가 주 창 위에 열리고 결과가 `update`에 전달됨 | `gui.run` 예제를 실행해 직접 조작 |
| [ ] | Linux | 대화상자가 주 창 위에 열리고 결과가 `update`에 전달됨 | `gui.run` 예제를 실행해 직접 조작 |
| [ ] | 공통 | 기존 대화상자 동작 유지 | `avocet run examples/m008 -- --smoke` |

## 해결 기록

- 해결일:
- 수정 커밋:
- 남은 문제:
