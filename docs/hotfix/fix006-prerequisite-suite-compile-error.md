# FIX006: 선행 조건 테스트 모음이 컴파일되지 않음

- 상태: 수정 중
- 심각도: 낮음
- 플랫폼: 공통
- 발견일: 2026-12-27
- 발견 버전: `gui 0.0.1` (`fb18369`), `avocet 0.1.6`
- 관련 마일스톤: [M000](../milestone/m000-project-foundation.md)

## 증상

- 기대 동작: P1~P7을 한 명령으로 검사한다.
- 실제 동작: 컴파일 오류로 테스트가 하나도 실행되지 않는다.

## 재현 방법

1. `avocet test --manifest-path tests/prerequisite/Avocet.toml`

```text
error[E4029]: Async function 'run_child' is called without 'await'.
  --> tests/prerequisite/src/suite.avo:39:11
```

## 원인

`tests/prerequisite/src/suite.avo`의 `probe`는 일반 함수인데 비동기 함수 `run_child`를 `await` 없이 호출한다. `avocet 0.1.6`은 이를 오류로 처리한다. 이전 버전에서 통과했는지는 미확인이다.

## 영향 범위

- 영향: 선행 조건 일괄 검사와 `node tools/test-prerequisites.mjs`. P1~P7의 개별 테스트는 모두 통과한다.
- 우회 방법: [선행 조건 테스트 안내](../../tests/prerequisite/README.md)의 개별 명령을 사용한다.

## 수정 방안

`probe`와 이를 호출하는 함수를 비동기로 바꾸고 `await`를 붙인다. `avocet 0.1.6`의 `test` 블록에서는 `await`를 바로 쓸 수 있다.

## 완료 확인

| 상태 | 플랫폼 | 확인할 내용 | 확인 방법 |
| :---: | :--- | :--- | :--- |
| [x] | Windows | P1~P7 모두 PASS | `avocet test --manifest-path tests/prerequisite/Avocet.toml` |
| [ ] | Linux | P1~P7 모두 PASS | `avocet test --manifest-path tests/prerequisite/Avocet.toml` |

## 해결 기록

- 해결일:
- 수정 커밋: `eea9657`
- 남은 문제: Linux에서 확인하지 않음
