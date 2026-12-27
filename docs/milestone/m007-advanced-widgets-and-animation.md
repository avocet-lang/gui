# M007: 고급 위젯과 애니메이션

전체 일정, 상태 표시, 플랫폼 구분은 [마일스톤 README](README.md)를 참고합니다.

| 상태 | 플랫폼 | 과제 | 대상 경로 | 완료 기준 |
| :---: | :--- | :--- | :--- | :--- |
| [ ] | Windows | 가상화 `list`, `table`(정렬, 열 크기 조절, 고정 머리글, 행 선택, 스크롤바 썸 드래그·트랙 클릭) | `ui.avo`, `lib.avo` | 10만 행에서 [성능 목표](README.md#성능-목표) 충족 |
| [ ] | Linux | 가상화 `list`, `table`(정렬, 열 크기 조절, 고정 머리글, 행 선택, 스크롤바 썸 드래그·트랙 클릭) | `ui.avo`, `lib.avo` | 10만 행에서 [성능 목표](README.md#성능-목표) 충족 |
| [x] | 공통 | 탐색과 오버레이: `tabs`, `split`, `tree`, `menu_bar`, `context_menu`, `popover`, `tooltip`, `dialog`, `toast` (오버레이 포인터 우선순위·캡처 해제 포함) | `ui.avo`, `lib.avo` | 위젯마다 `gui.testing` 및 좌표 기반 포인터 테스트 |
| [x] | 공통 | 애니메이션: 속성 전환, 이징, 스프링, `animate`, 프레임 대기 타임아웃(`next_frame_timeout`) | `anim.avo`, `ui.avo`, `lib.avo` | 프레임 시간 기준 결정적 테스트 |
| [x] | 공통 | `canvas`: 위젯 트리 안에 `gfx.Scene` 삽입과 포인터 이벤트 | `ui.avo`, `lib.avo` | 그림판 예제 |

미완료 사유:

- 가상화 `list`, `table` (Windows): 10만 행 스크롤의 프레임 누락률이 목표를 넘음 ([성능 목표](README.md#성능-목표) 참고)
- 가상화 `list`, `table` (Linux): 하드웨어 GPU와 120 Hz 측정 기록이 없음
