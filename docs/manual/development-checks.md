# 개발 검사

공개 API 선언, 단위 테스트, 헤드리스 스모크 테스트, 성능 회귀를 Windows와 Linux에서 검사합니다. 저장소 루트에서 먼저 네이티브 계층을 빌드한 뒤 다음 명령을 실행합니다.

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
- 설계 예제 검사는 `extern` 선언을 대체한 라이브러리 사본을 사용해 각 예제를 타입 검사합니다. [설계 예제](../../examples/design)
- 컴파일러 버전별 지원 여부는 `avocet test --manifest-path tests/prerequisite/Avocet.toml`로 검사합니다. [선행 조건 테스트 안내](../../tests/prerequisite/README.md)
