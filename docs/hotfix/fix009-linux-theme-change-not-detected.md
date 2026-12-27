# FIX009: Linux에서 OS 테마 변경을 감지하지 못함

- 상태: 원인 확인
- 심각도: 보통
- 플랫폼: Linux
- 발견일: 2026-12-27
- 발견 버전: `gui 0.0.1` (`fb18369`), `avocet 0.1.6`
- 관련 마일스톤: [M004](../milestone/m004-declarative-ui-core.md)

## 증상

- 기대 동작: `ThemeMode.System`을 사용하는 앱이 데스크톱의 밝은 테마와 어두운 테마를 따르고, 실행 중 변경도 반영한다.
- 실제 동작: 환경 변수 `GTK_THEME`만 확인하므로 데스크톱 설정을 따르지 않고, 실행 중 변경도 반영하지 않는다.

## 재현 방법

1. Linux에서 `GTK_THEME`을 설정하지 않고 데스크톱을 어두운 테마로 바꾼다.
2. `ThemeMode.System`을 사용하는 예제(`avocet run examples/m008`)를 실행하고, 실행 중에 테마를 다시 바꾼다.

코드 분석으로 확인했으며, Linux에서 재현하지는 않았다.

## 원인

- `native/gui.c`의 Linux 경로는 `GTK_THEME` 값에 `:dark` 또는 `-dark`가 있는지만 확인한다.
- 테마 변경 이벤트 `AG_THEME_CHANGED`는 `native/win32/window.c`에서만 보낸다. Wayland와 X11 백엔드에는 없다.

## 영향 범위

- 영향: `ThemeMode.System`을 사용하는 Linux 앱
- 우회 방법: 앱에서 테마를 직접 지정하거나 `GTK_THEME=Adwaita:dark`처럼 환경 변수를 설정하고 실행한다.

## 수정 방안

XDG Desktop Portal의 `org.freedesktop.appearance color-scheme` 설정을 읽고, 변경 신호를 받으면 `AG_THEME_CHANGED`를 보낸다. D-Bus는 접근성과 대화상자에서 이미 사용한다. 포털이 없으면 지금처럼 `GTK_THEME`을 사용한다. 공개 API는 바뀌지 않는다.

## 완료 확인

| 상태 | 플랫폼 | 확인할 내용 | 확인 방법 |
| :---: | :--- | :--- | :--- |
| [ ] | Linux (Wayland) | 시작할 때와 실행 중에 데스크톱 테마를 따름 | `examples/m008` 실행 중 테마 변경 |
| [ ] | Linux (X11) | 시작할 때와 실행 중에 데스크톱 테마를 따름 | `examples/m008` 실행 중 테마 변경 |
| [ ] | Linux | 포털이 없어도 정상 실행됨 | 포털을 끈 환경에서 실행 |

## 해결 기록

- 해결일:
- 수정 커밋:
- 남은 문제:
