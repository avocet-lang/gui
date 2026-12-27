# M004: 선언형 UI 핵심

전체 일정, 상태 표시, 플랫폼 구분은 [마일스톤 README](README.md)를 참고합니다.

선행 조건 P2, P3, P4가 해결되어야 완료할 수 있습니다.

| 상태 | 플랫폼 | 과제 | 대상 경로 | 완료 기준 |
| :---: | :--- | :--- | :--- | :--- |
| [ ] | Windows | 앱 실행 루프: `gui.run`, 메시지 처리, `Cmd` 실행, 변경이 없으면 다시 그리지 않음 | `lib.avo`, `cmd.avo` | README 예제가 동작 |
| [ ] | Linux | 앱 실행 루프: `gui.run`, 메시지 처리, `Cmd` 실행, 변경이 없으면 다시 그리지 않음 | `lib.avo`, `cmd.avo` | README 예제가 동작 |
| [ ] | 공통 | 트리 비교: `key`와 위치 기반 비교, 바뀐 하위 트리만 레이아웃·그리기 | `ui.avo` | 노드 1,000개 중 1개 변경 시 해당 경로만 다시 계산함을 테스트로 확인 |
| [x] | 공통 | 레이아웃 엔진: row, column, stack, grid, wrap, scroll | `ui.avo`, `layout.avo` | 배치 결과 좌표의 인라인 테스트 |
| [ ] | 공통 | 기본 위젯: 기본·입력·상태 표시·배치 그룹 ([위젯 목록](../api/modules.md#위젯-목록)) | `ui.avo` | 위젯마다 `gui.testing` 테스트 |
| [x] | Windows | 테마: 밝게·어둡게·OS 설정 따르기, 디자인 토큰 | `style.avo`, `native/` | OS 테마 변경 시 화면 갱신 |
| [ ] | Linux | 테마: 밝게·어둡게·OS 설정 따르기, 디자인 토큰 | `style.avo`, `native/` | OS 테마 변경 시 화면 갱신 |
| [ ] | Linux | `gui.testing` 구현: 창 없이 마운트·입력·렌더링 | `testing.avo` | CI(화면 없는 Linux)에서 UI 테스트 실행 |
| [ ] | 공통 | `cmd.perform`: 작업 스레드 실행과 결과 메시지 전달 | `cmd.avo` | 긴 작업 중에도 UI가 입력에 응답 |

미완료 사유:

- 앱 실행 루프 (Windows, Linux): README 예제의 빌드만 Windows에서 확인했고, 실행해 조작한 기록이 없음
- 트리 비교: 텍스트 측정값만 재사용하며, 배치와 그리기는 전체 트리를 다시 계산
- 기본 위젯: `checkbox`, `switch`, `slider`, `text_input`, `text_area`, `number_input`, `select`, `combo_box`, `icon`, `icon_button`의 `gui.testing` 테스트가 없음
- 테마 (Linux): OS 테마 변경 이벤트를 보내지 않음
- `gui.testing` (Linux): CI가 앞 단계에서 실패해 UI 테스트가 실행되지 않음
- `cmd.perform`: 작업을 호출한 스레드에서 동기로 실행하므로 긴 작업 중 UI가 멈춤
