# FIX003: 포맷 검사 실패

- 상태: 해결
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

- `src/image.avo`: 여러 줄로 나눈 함수 호출 두 곳이 `avocet 0.1.6` 포매터의 표준 형식과 다르다.
- `tests/memory_layout.avo`: 여러 줄 문자열이 들어 있다. Windows에서 Git이 줄바꿈을 CRLF로 바꾸면 내용이 같아도 검사에 실패하고, `avocet fmt`를 적용해도 해결되지 않는다. LF로 저장하면 통과한다.

## 영향 범위

- 영향: CI와 로컬 CI(`node tools/ci.mjs`)의 포맷 검사. 라이브러리 동작에는 영향이 없다.
- 우회 방법: 없음

## 수정 방안

CI의 Avocet을 `0.1.6`으로 맞추고 `src/image.avo`에 `avocet fmt`를 적용한다. `.gitattributes`에 `*.avo text eol=lf`를 추가해 `.avo` 파일을 항상 LF로 체크아웃한다. 이미 CRLF로 체크아웃된 다른 파일은 검사를 통과하므로 바꾸지 않아도 된다.

## 완료 확인

| 상태 | 플랫폼 | 확인할 내용 | 확인 방법 |
| :---: | :--- | :--- | :--- |
| [x] | 공통 | 포맷 검사 통과 | `avocet fmt --check src tests examples/design examples/window-events examples/m009` |
| [x] | 공통 | 포맷 적용 후 동작이 바뀌지 않음 | `avocet check`, `avocet test` |

## 해결 기록

- 해결일: 2026-12-27
- 수정 커밋: `eea9657`
- 남은 문제: 없음
