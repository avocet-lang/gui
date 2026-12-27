# FIX002: CI의 네이티브 라이브러리 CMake 구성 실패

- 상태: 원인 확인
- 심각도: 높음
- 플랫폼: Windows, Linux
- 발견일: 2026-12-27
- 발견 버전: `gui 0.0.1` (`63da880`), CI의 `avocet 0.1.1` 개발 버전
- 관련 마일스톤: [M000](../milestone/m000-project-foundation.md), [M002](../milestone/m002-window-and-events.md)

## 증상

- 기대 동작: CI가 네이티브 라이브러리와 예제를 빌드하고 이후 검사를 실행한다.
- 실제 동작: Windows와 Linux 모두 "Build M002 window example" 단계에서 실패해 이후 검사가 한 번도 실행되지 않는다.

## 재현 방법

1. `main`에 푸시하거나 CI를 수동으로 실행한다.
2. [2026-12-17 실행](https://github.com/avocet-lang/gui/actions/runs/49953709491)의 로그를 확인한다.

```text
Windows: Could NOT find Freetype (missing: FREETYPE_LIBRARY FREETYPE_INCLUDE_DIRS)
Linux:   Package 'xrandr', required by 'virtual:world', not found
```

## 원인

`native/CMakeLists.txt`에 필수 의존성이 추가됐지만 `.github/workflows/ci.yml`의 설치 단계는 갱신되지 않았다.

- Windows: FreeType과 HarfBuzz를 설치하지 않고 vcpkg 툴체인도 지정하지 않는다.
- Linux: `libxrandr-dev`가 설치 목록에 없다. 이어서 필수로 찾는 `harfbuzz`, `freetype2`, `fontconfig` 개발 패키지도 목록에 없다.

## 영향 범위

- 영향: CI의 모든 후속 검사. 포맷, 테스트, API 스냅숏, 스모크 테스트, 벤치마크가 실행되지 않는다. 로컬 빌드에는 영향이 없다.
- 우회 방법: 로컬에서 [개발 검사](../manual/development-checks.md)를 실행한다.

## 수정 방안

- Linux: 설치 목록을 [개발 환경 설정](../manual/setup.md)의 패키지 목록과 맞춘다.
- Windows: vcpkg로 `freetype`, `harfbuzz`(`x64-windows-static`)를 설치하고, `tools/build-m002.mjs`를 실행하기 전에 툴체인을 지정해 CMake를 구성한다.

이 문제를 고치면 뒤 단계의 문제가 드러날 수 있다.

- [FIX003](fix003-format-check-failure.md)의 포맷 검사 실패
- CI가 고정한 Avocet은 `0.1.1` 개발 버전이지만 `Avocet.lock`은 형식 버전 2로 바뀌었다. 이 버전이 새 형식을 읽는지는 미확인이다.

## 완료 확인

| 상태 | 플랫폼 | 확인할 내용 | 확인 방법 |
| :---: | :--- | :--- | :--- |
| [ ] | Windows | CMake 구성과 빌드 통과 | CI 실행 |
| [ ] | Linux | CMake 구성과 빌드 통과 | CI 실행 |
| [ ] | Windows | 이후 모든 단계 통과 | CI 실행 |
| [ ] | Linux | 이후 모든 단계 통과 | CI 실행 |

## 해결 기록

- 해결일:
- 수정 커밋:
- 남은 문제:
