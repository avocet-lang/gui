# FIX003: 포맷 검사 실패

- 상태: 원인 확인
- 심각도: 낮음
- 플랫폼: 공통
- 발견일: 2026-12-27
- 발견 버전: `gui 0.0.1` (`fb18369`), `avocet 0.1.6`
- 관련 마일스톤: [M000](../milestone/m000-project-foundation.md)

## 증상

- 기대 동작: `avocet fmt --check`가 통과한다.
- 실제 동작: 두 파일에서 실패하고 종료 코드 1을 반환한다.

## 재현 방법

1. `avocet fmt --check src tests`

```text
would reformat src\image.avo
would reformat tests\memory_layout.avo
```

## 원인

두 파일이 `avocet 0.1.6` 포매터의 표준 형식과 다르다. 파일을 잘못 작성했는지, 포매터의 규칙이 바뀌었는지는 미확인이다.

## 영향 범위

- 영향: CI의 "Check package, API and README" 단계. 라이브러리 동작에는 영향이 없다.
- 우회 방법: 없음

## 수정 방안

CI와 로컬의 Avocet 버전을 먼저 맞춘 뒤 두 파일에 `avocet fmt`를 적용한다. 버전이 다르면 한쪽에서 통과해도 다른 쪽에서 실패할 수 있다.

## 완료 확인

| 상태 | 플랫폼 | 확인할 내용 | 확인 방법 |
| :---: | :--- | :--- | :--- |
| [ ] | 공통 | 포맷 검사 통과 | `avocet fmt --check src tests examples/design examples/window-events examples/m009` |
| [ ] | 공통 | 포맷 적용 후 동작이 바뀌지 않음 | `avocet check`, `avocet test` |

## 해결 기록

- 해결일:
- 수정 커밋:
- 남은 문제:
