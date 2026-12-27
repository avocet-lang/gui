# FIX008: 위젯의 `tooltip` 속성이 무시됨

- 상태: 원인 확인
- 심각도: 보통
- 플랫폼: 공통
- 발견일: 2026-12-27
- 발견 버전: `gui 0.0.1` (`fb18369`), `avocet 0.1.6`
- 관련 마일스톤: [M004](../milestone/m004-declarative-ui-core.md), [M007](../milestone/m007-advanced-widgets-and-animation.md)

## 증상

- 기대 동작: 위젯 props의 `tooltip`에 문자열을 지정하면 마우스를 올렸을 때 도움말이 표시된다.
- 실제 동작: 값을 지정해도 아무것도 표시되지 않고 오류도 없다.

## 재현 방법

1. `ui.button<Msg>("OK", Msg.Ok, ui.Button { tooltip: Some("확인") })`을 표시한다.
2. 버튼에 마우스를 올린다.

코드 분석으로 확인했으며, 화면에서 재현하지는 않았다.

## 원인

`src/ui.avo`에서 props 구조체에 `tooltip` 필드가 선언되어 있지만, 이 값을 읽는 코드가 없다. 공통 속성을 담는 `WidgetBox`에도 `tooltip` 필드가 없어 위젯을 만들 때 값이 버려진다.

`EditorField`와 `VirtualTable`에는 `tooltip` 필드 자체가 없어, 모든 props가 공통 필드를 가진다는 [API 규약](../api/conventions.md)과 다르다.

## 영향 범위

- 영향: `tooltip` 필드가 있는 모든 위젯
- 우회 방법: 위젯을 `ui.tooltip<Msg>(child, "내용")`으로 감싼다.

## 수정 방안

`WidgetBox`에 `tooltip`을 추가하고, 값이 있으면 기존 `ui.tooltip`과 같은 표시 경로를 사용한다. `EditorField`와 `VirtualTable`에는 기본값이 `none`인 필드를 추가한다. 두 구조체의 공개 API에 필드가 추가된다.

## 완료 확인

| 상태 | 플랫폼 | 확인할 내용 | 확인 방법 |
| :---: | :--- | :--- | :--- |
| [ ] | 공통 | `tooltip`을 지정한 위젯에 마우스를 올리면 도움말이 표시됨 | `testing.hover_view`를 사용하는 테스트 추가 |
| [ ] | 공통 | 기존 `ui.tooltip` 동작 유지 | `avocet run examples/m007 -- --smoke` |
| [ ] | 공통 | 공개 API의 기존 선언 유지 | `node tools/api-snapshot.mjs --check` |

## 해결 기록

- 해결일:
- 수정 커밋:
- 남은 문제:
