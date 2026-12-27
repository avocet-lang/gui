# M008: 접근성, 다중 창, OS 통합

전체 일정, 상태 표시, 플랫폼 구분은 [마일스톤 README](README.md)를 참고합니다.

| 상태 | 플랫폼 | 과제 | 대상 경로 | 완료 기준 |
| :---: | :--- | :--- | :--- | :--- |
| [x] | 공통 | 접근성 트리: 역할, 이름, 상태, 포커스 | `ui.avo` | 모든 위젯이 역할과 이름을 가짐 |
| [ ] | Windows | UI Automation 노출 | `native/win32/` | NVDA로 README 예제 조작 |
| [ ] | Linux | AT-SPI2 노출 | `native/linux/` | Orca로 README 예제 조작 |
| [x] | Windows | 보조 창(`ui.window`), 모달 창 | `ui.avo`, `window.avo` | 창 열기·닫기 메시지와 창별 DPI |
| [x] | Linux (Wayland) | 보조 창(`ui.window`), 모달 창 | `ui.avo`, `window.avo` | 창 열기·닫기 메시지와 창별 DPI |
| [ ] | Linux (X11) | 보조 창(`ui.window`), 모달 창 | `ui.avo`, `window.avo` | 창 열기·닫기 메시지와 창별 DPI |
| [ ] | Windows | OS 대화상자: 파일 열기·저장, 메시지 상자 | `dialog.avo`, `cmd.avo`, `native/` | 결과가 메시지로 전달 |
| [ ] | Linux | OS 대화상자: 파일 열기·저장, 메시지 상자 (XDG Desktop Portal) | `dialog.avo`, `cmd.avo`, `native/` | 결과가 메시지로 전달 |
| [x] | Windows | 모니터별 DPI 변경, 모니터 이동 | `window.avo` | 배율이 다른 두 모니터 사이 이동 시 선명도 유지. 장비가 없으면 미검증으로 기록 |
| [x] | Linux | 모니터별 DPI 변경, 모니터 이동 | `window.avo` | 배율이 다른 두 모니터 사이 이동 시 선명도 유지. 장비가 없으면 미검증으로 기록 |

미완료 사유:

- UI Automation (Windows): NVDA로 조작한 기록이 없음
- AT-SPI2 (Linux): Orca로 조작한 기록이 없음
- 보조 창, 모달 창 (X11): 실행 검증 기록이 없음
- OS 대화상자 (Windows, Linux): 실제 대화상자의 결과를 메시지로 받은 기록이 없음
