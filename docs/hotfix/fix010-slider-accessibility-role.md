# FIX010: 슬라이더가 진행률 표시로 노출됨

- 상태: 원인 확인
- 심각도: 보통
- 플랫폼: 공통
- 발견일: 2026-12-27
- 발견 버전: `gui 0.0.1` (`fb18369`), `avocet 0.1.6`
- 관련 마일스톤: [M008](../milestone/m008-accessibility-multi-window-os-integration.md)

## 증상

- 기대 동작: 화면 낭독기가 슬라이더를 조절할 수 있는 컨트롤로 안내한다.
- 실제 동작: `slider`가 접근성 트리에 진행률 표시(`ProgressBar`) 역할로 노출된다.

## 재현 방법

1. `ui.slider`가 있는 화면의 접근성 트리를 `testing.a11y_tree_view`로 확인한다.

코드 분석으로 확인했으며, 화면 낭독기로 확인하지는 않았다.

## 원인

`src/ui.avo`의 `a11y_role_for`가 `Visual.Slider`를 `A11yRole.ProgressBar`로 변환한다. `A11yRole`에 슬라이더 역할이 없어 비슷한 역할을 사용한 것으로 추정한다.

`select`는 `Button`, `switch`는 `CheckBox`, `combo_box`는 `TextInput`으로 노출되므로 함께 검토해야 한다.

## 영향 범위

- 영향: 화면 낭독기로 `slider`를 사용하는 경우. 마우스와 키보드 조작에는 영향이 없다.
- 우회 방법: 없음

## 수정 방안

`A11yRole`에 `Slider`를 추가하고 UI Automation과 AT-SPI2의 슬라이더 역할로 연결한다. 값의 범위와 변경 동작도 노출한다. 열거형에 변형을 추가하면 이를 모두 나열해 `match`하는 기존 코드가 컴파일되지 않을 수 있으므로 API 동결 전에 처리한다.

## 완료 확인

| 상태 | 플랫폼 | 확인할 내용 | 확인 방법 |
| :---: | :--- | :--- | :--- |
| [ ] | 공통 | `slider`가 슬라이더 역할과 현재 값을 가짐 | `testing.a11y_find_view`를 사용하는 테스트 추가 |
| [ ] | Windows | NVDA가 슬라이더로 읽고 값을 조절할 수 있음 | NVDA로 직접 조작 |
| [ ] | Linux | Orca가 슬라이더로 읽고 값을 조절할 수 있음 | Orca로 직접 조작 |

## 해결 기록

- 해결일:
- 수정 커밋:
- 남은 문제:
