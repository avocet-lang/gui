# 개발 도구

아래 명령은 저장소 루트에서 실행합니다. Node.js 24를 사용하며 Avocet은 `PATH`에서 찾습니다. 특정 Avocet 실행 파일을 사용하려면 `AVOCET` 환경 변수에 경로를 지정합니다.

## `ci.mjs`

원격 CI와 같은 검사를 현재 OS에서 실행하고 항목별 결과를 표시합니다. 푸시하기 전에 사용합니다. [로컬 CI 안내](../docs/manual/development-checks.md#로컬-ci)

```sh
node tools/ci.mjs
node tools/ci.mjs --checks
```

두 번째 명령은 네이티브 빌드와 창 스모크 테스트를 생략하며, 원격 CI가 사용합니다.

## `api-snapshot.mjs`

공개 API의 시그니처를 정렬해 `api/gui.api`와 비교합니다. `avocet doc`이 생성한 `llms.txt`에서 공개 선언을 읽고, 내장 MCP의 API 인덱스와 소스 파일을 사용해 열거형 변형과 구현된 함수의 매개변수 기본값을 보완합니다. 문서 생성 결과는 `target/api-doc-*/`에 저장합니다. [API 기준 파일](../api/gui.api)

```sh
node tools/api-snapshot.mjs --check
node tools/api-snapshot.mjs --write
```

일상 검사에는 `--check`를 사용합니다. 새 시그니처가 추가되면 통과하고, 기준 시그니처가 변경되거나 삭제되면 실패합니다. `--write`는 현재 API로 기준 파일을 덮어쓰므로 승인된 변경을 기준에 반영할 때 사용합니다.

## `api-snapshot.test.mjs`

스냅숏 비교 함수의 동작을 검증하는 Node.js 단위 테스트입니다. 새 항목 추가와 순서 변경은 허용하고, 열거형 변형 삭제와 함수 기본값 변경은 검출하는지 검사합니다.

```sh
node --test tools/api-snapshot.test.mjs
```

## `avocet.mjs`

다른 스크립트가 가져다 쓰는 공통 모듈입니다. 저장소 루트 경로를 제공하고, 그 디렉터리에서 Avocet 명령을 실행합니다. `checkedAvocet`은 명령이 실패하면 진단과 함께 오류를 발생시킵니다. `targetDirectory`는 임시 디렉터리를 `target/` 아래에 만들고, `publicDeclarations`는 `avocet doc` 결과에서 공개 선언과 멤버를 읽습니다.

## `check-readme.mjs`

저장소 루트 `README.md`에서 `<!-- avocet:typecheck -->` 표시가 붙은 창 예제를 `target/readme-check-*/`의 소비자 패키지로 복사합니다. 현재 `gui` 라이브러리에 연결해 실행 파일을 빌드합니다. 먼저 현재 OS용 네이티브 라이브러리를 빌드해야 합니다. [프로젝트 README](../README.md)

```sh
node tools/check-readme.mjs
```

## `check-design.mjs`

`examples/design/`의 각 예제를 별도 소비자 패키지로 만들고 `avocet doc`으로 타입 검사한 뒤 네이티브 실행 파일을 빌드합니다. 먼저 현재 OS용 네이티브 라이브러리를 빌드해야 합니다. 작업 파일과 문서 출력은 `target/api-design-*/`에 저장합니다.

```sh
node tools/check-design.mjs
node tools/check-design.mjs target/review-examples
```

두 번째 명령은 검사할 `.avo` 파일이 담긴 별도 폴더를 지정하는 예입니다. 한 예제가 실패해도 나머지를 검사하고 최종 통과 수를 출력합니다.

## `test-prerequisites.mjs`

Avocet 버전을 표시하고 `gui_prerequisite` 패키지의 P1~P7 검사를 실행하는 Node.js 진입점입니다. 패키지를 Avocet으로 직접 실행하는 명령도 사용할 수 있습니다. [패키지 매니페스트](../tests/prerequisite/Avocet.toml)

```sh
node tools/test-prerequisites.mjs
avocet test --manifest-path tests/prerequisite/Avocet.toml
```

네이티브 검사에는 CMake와 호스트 C 컴파일러가 필요합니다. [검사 항목과 플랫폼별 준비 방법](../tests/prerequisite/README.md)
