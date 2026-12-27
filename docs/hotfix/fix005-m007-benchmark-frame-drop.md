# FIX005: 10만 행 표 스크롤의 프레임 누락으로 m007 벤치마크 실패

- 상태: 발견
- 심각도: 보통
- 플랫폼: Windows
- 발견일: 2026-12-27
- 발견 버전: `gui 0.0.1` (`fb18369`), `avocet 0.1.6`
- 관련 마일스톤: [M007](../milestone/m007-advanced-widgets-and-animation.md), [M006](../milestone/m006-gpu-rendering-and-performance.md)

## 증상

- 기대 동작: 60 Hz와 120 Hz에서 프레임 누락이 1% 미만이고 벤치마크가 정상 종료한다.
- 실제 동작: 누락률이 목표를 넘어 `contract or assertion failed (trap_id=13, call_site=0)` 오류로 종료한다.

## 재현 방법

1. `$env:AVOCET_GUI_RENDERER = "gpu"; avocet run examples/m007 -- --bench`
2. `cpu`로 바꿔 다시 실행한다.

Windows 11, 디버그 빌드에서 각각 한 번 측정했다.

| 렌더러 | 평균 | 최대 | 60 Hz 누락 | 120 Hz 누락 |
| :--- | ---: | ---: | ---: | ---: |
| GPU (Direct3D 11) | 7.96 ms | 38.27 ms | 2/120 (1.7%) | 28/120 (23.3%) |
| CPU (Blend2D) | 12.54 ms | 17.43 ms | 2/120 (1.7%) | 120/120 (100%) |

## 원인

오류는 비정상 종료가 아니라 `benchmark`(`examples/m007/src/main.avo`) 끝의 `assert drop60_pct < 1.0` 또는 `assert drop120_pct < 1.0`이 실패한 결과다.

프레임이 느린 원인은 미확인이다. 다음은 추정이다.

- 디버그 빌드로 측정했다. 목표는 Release 빌드 기준이다.
- 프레임마다 전체 트리의 배치와 그리기 명령을 다시 만든다.

## 영향 범위

- 영향: `examples/m007 -- --bench`와 [성능 목표](../milestone/README.md#성능-목표)의 표 스크롤 항목. CI는 `m009` 벤치마크만 사용하므로 이 실패를 감지하지 못한다.
- 우회 방법: 없음

## 수정 방안

Release 빌드로 여러 번 측정해 목표 미달이 맞는지 확인한 뒤, 레이아웃과 그리기 중 느린 단계를 찾는다. 벤치마크는 목표 미달일 때 원인을 알 수 있는 메시지를 출력하도록 고친다.

## 완료 확인

| 상태 | 플랫폼 | 확인할 내용 | 확인 방법 |
| :---: | :--- | :--- | :--- |
| [ ] | Windows | Release 빌드에서 두 주사율 모두 누락 1% 미만 | `examples/m007 -- --bench`를 여러 번 실행 |
| [ ] | Linux | 하드웨어 GPU에서 두 주사율 모두 누락 1% 미만 | `examples/m007 -- --bench`를 여러 번 실행 |
| [ ] | 공통 | 목표 미달 시 측정값과 기준을 메시지로 출력 | 기준을 임시로 낮춰 실행 |

## 해결 기록

- 해결일:
- 수정 커밋:
- 남은 문제:
