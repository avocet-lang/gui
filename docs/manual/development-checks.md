# 개발 검사

## 로컬 CI

푸시하기 전에 저장소 루트에서 다음 명령을 실행하면 원격 CI와 같은 검사를 현재 OS에서 실행합니다.

```sh
node tools/ci.mjs
```

- 네이티브 계층을 빌드하고 창 스모크 테스트를 실행한 뒤 나머지 검사를 차례로 실행합니다. 테스트 창이 잠시 열립니다.
- 중간에 실패해도 끝까지 진행하고 마지막에 항목별 결과를 표시합니다. 하나라도 실패하면 종료 코드는 `1`입니다.
- 설치된 Avocet의 버전이 CI에서 사용하는 버전과 다르면 실패로 표시합니다. 다른 실행 파일을 사용하려면 `AVOCET` 환경 변수에 경로를 지정합니다.
- `--checks`를 붙이면 네이티브 빌드와 창 스모크 테스트를 생략합니다. 원격 CI도 이 명령을 호출하므로, 검사를 추가할 때는 `tools/ci.mjs`만 고칩니다.

다음 문제는 로컬 CI로 찾을 수 없습니다.

- 다른 OS에서만 생기는 문제. Windows와 Linux에서 각각 실행해야 합니다.
- CI 서버에 설치되지 않은 패키지. 의존성을 추가하면 `.github/workflows/ci.yml`의 설치 단계도 고칩니다.
- 커밋하지 않은 파일 때문에 생기는 차이. 이런 파일이 있으면 마지막에 알려 줍니다.

## 개별 검사

공개 API 선언, 단위 테스트, 헤드리스 스모크 테스트, 성능 회귀를 Windows와 Linux에서 검사합니다. 네이티브 계층을 빌드한 뒤 다음 명령을 하나씩 실행할 수도 있습니다.

```sh
avocet fmt --check src tests examples/design examples/window-events examples/m009
avocet pkg lock --check
avocet check
avocet test
avocet test tests/local_dependency
node --test tools/api-snapshot.test.mjs
node tools/api-snapshot.mjs --check
node tools/check-readme.mjs
node tools/check-design.mjs
avocet run examples/m004 -- --smoke
avocet run examples/m005 -- --smoke
avocet run examples/m006 -- --smoke
avocet run examples/m007 -- --smoke
avocet run examples/m008 -- --smoke
avocet run examples/m009 -- --smoke
node tools/run-benchmarks.mjs --ci
```

- API 스냅숏은 [`api/gui.api`](../../api/gui.api)에 저장합니다. 기존 항목의 변경·삭제는 검사에 실패하고 새 항목의 추가는 통과합니다. 승인된 기준 변경은 `node tools/api-snapshot.mjs --write`로 반영합니다.
- README 검사는 코드 블록을 `target/` 아래의 별도 소비자 패키지에 복사하고, 현재 `gui` 패키지에 연결해 네이티브 실행 파일을 빌드합니다.
- 설계 예제 검사는 각 예제를 현재 `gui` 패키지에 연결해 타입 검사하고 네이티브 실행 파일을 빌드합니다. [설계 예제](../../examples/design)
- 컴파일러 버전별 지원 여부는 `avocet test --manifest-path tests/prerequisite/Avocet.toml`로 검사합니다. [선행 조건 테스트 안내](../../tests/prerequisite/README.md)
