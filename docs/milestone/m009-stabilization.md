# M009: 안정화 (`0.0.1` 유지)

전체 일정, 상태 표시, 플랫폼 구분은 [마일스톤 README](README.md)를 참고합니다.

상세 검증 및 측정 결과는 [M009 안정화 보고서](../reports/m009-stabilization.md)를 참고합니다.

| 상태 | 플랫폼 | 과제 | 대상 경로 | 완료 기준 |
| :---: | :--- | :--- | :--- | :--- |
| [x] | 공통 | 남은 `extern` 선언 구현 | `src/` | `pub extern fn` 0개 |
| [x] | 공통 | 예제와 튜토리얼 | `examples/`, `docs/manual/tutorial.md` | M001의 7종 예제 실제 `gui` 검증 및 `examples/m009` 실행 검증 |
| [ ] | Windows | 성능·메모리 회귀 벤치마크를 CI에 추가 | `tools/run-benchmarks.mjs`, `.github/workflows/ci.yml` | [성능 목표](README.md#성능-목표) 회귀 시 실패 |
| [ ] | Linux | 성능·메모리 회귀 벤치마크를 CI에 추가 | `tools/run-benchmarks.mjs`, `.github/workflows/ci.yml` | [성능 목표](README.md#성능-목표) 회귀 시 실패 |
| [x] | 공통 | API 스냅숏 비교 | `api/gui.api` | 기존 선언 변경 0건 (1189개 기준선 일치) |

미완료 사유:

- 회귀 벤치마크 (Windows, Linux): CI에 추가했지만 앞 단계 실패로 실행되지 않음. 1,000노드와 10만 행 표의 허용 한도(CI 80 ms, 35 ms)도 성능 목표보다 느슨함
