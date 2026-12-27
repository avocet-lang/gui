# M000: 프로젝트 기반 (`v0.0.1`)

전체 일정, 상태 표시, 플랫폼 구분은 [마일스톤 README](README.md)를 참고합니다.

| 상태 | 플랫폼 | 과제 | 대상 경로 | 완료 기준 |
| :---: | :--- | :--- | :--- | :--- |
| [x] | 공통 | 패키지 매니페스트 정리: 패키지 이름 `gui`, `entry = "src/lib.avo"`, `exports` 목록 | `Avocet.toml` | 다른 패키지에서 `use gui.ui`로 가져오는 로컬 의존성 테스트 통과 |
| [x] | 공통 | 템플릿 `src/main.avo`를 라이브러리 진입 모듈 `src/lib.avo`로 교체 | `src/` | `avocet check` 통과 |
| [x] | 공통 | API 스냅숏 도구: `avocet doc` 출력에서 공개 시그니처를 정렬해 `api/gui.api`로 저장·비교 | `tools/`, `api/` | 선언 변경·삭제 시 실패, 추가 시 통과를 확인하는 테스트 |
| [x] | 공통 | API 타입 검사 도구: `extern fn`을 즉시 중단하는 임시 본문으로 바꾼 사본을 만들어 예제 코드를 `avocet check`로 검사. 사본은 `target/`에만 생성하고 배포하지 않음 | `tools/` | README 예제를 검사해 P4 외의 오류가 없음 |
| [ ] | Windows | CI: `avocet fmt --check`, `avocet check`, `avocet test`, API 스냅숏 비교 | CI 설정 | Windows CI에서 통과 |
| [ ] | Linux | CI: `avocet fmt --check`, `avocet check`, `avocet test`, API 스냅숏 비교 | CI 설정 | Linux CI에서 통과 |
| [x] | 공통 | 기여 규칙: API 변경 RFC 양식 | `docs/rfcs/` | RFC 템플릿과 인덱스 |

미완료 사유:

- CI (Windows): 최근 `main` 실행(2026-12-17)이 네이티브 라이브러리의 CMake 구성 단계에서 실패해 이후 검사가 실행되지 않음
- CI (Linux): 같은 실행에서 CMake 구성 단계에 실패해 이후 검사가 실행되지 않음
- CI (Windows, Linux): 로컬 `avocet fmt --check`가 `src/image.avo`, `tests/memory_layout.avo`에서 실패하므로 함께 수정해야 함
