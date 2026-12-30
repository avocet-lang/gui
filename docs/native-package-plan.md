# 네이티브 패키지 분리 계획

- 상태: 검토 중
- 작성일: 2026-12-31
- 대상 버전: `gui 0.0.2` 이후, `avocet 0.1.8`(`8c8a92e` 이상)

네이티브 계층(`native/`)을 별도 저장소의 Avocet 패키지 `gui_native`로 옮기고, CMake 대신 `Avocet.toml`의 `[[native.build]]`로 빌드합니다. `gui`는 이 패키지를 Git 의존성으로 사용합니다.

## 1. 목표

| 항목 | 현재 | 변경 후 |
| :--- | :--- | :--- |
| Windows에 필요한 도구 | Avocet, MSVC, CMake 4.x, vcpkg | Avocet, MSVC |
| Linux에 필요한 도구 | Avocet, GCC, CMake, pkg-config, wayland-scanner, glslang, 시스템 개발 패키지 | Avocet, GCC, 시스템 개발 패키지 |
| 빌드 방법 | CMake 구성·빌드 후 `avocet run` | `avocet run` |
| `gui`를 Git 의존성으로 사용 | 불가능. `native/build/`가 저장소에 없음 | 가능 |
| 외부 라이브러리 소스 | CMake와 vcpkg가 내려받음 | `gui_native` 저장소에 포함 |

공개 API와 `src/`의 동작은 바꾸지 않습니다. macOS, 크로스 컴파일, 외부 라이브러리의 버전 변경은 이 계획에 포함하지 않습니다.

## 2. 구조

```text
앱 ──▶ gui (avocet-lang/gui)
        │  src/*.avo: use c "avogui.h"
        ▼
      gui_native (avocet-lang/gui-native)
         avogui.dll / libavogui.so
```

### `gui-native` 저장소

```text
Avocet.toml
THIRD_PARTY_NOTICES.md
src/lib.avo              패키지 진입 파일. version()만 제공
native/                  현재 gui의 native/에서 이동
├── include/avogui.h     gui가 사용하는 C API
├── linux/include/dbus/  D-Bus 헤더 경로를 연결하는 헤더
├── render/vulkan/*_spv.h      미리 생성한 셰이더
└── wayland/protocols/         미리 생성한 프로토콜 코드
third_party/
├── licenses/
├── blend2d/ asmjit/ lunasvg/ plutovg/ freetype/ harfbuzz/   원본 소스
└── *.c, *.cpp           원본 여러 개를 묶어 컴파일하는 래퍼
tools/                   외부 소스 갱신, 생성 파일 갱신
```

### 외부 소스

외부 소스는 고치지 않고 그대로 넣습니다. 컴파일에 필요 없는 테스트, 예제, 문서는 뺍니다.

| 라이브러리 | 버전 | 크기 | Windows | Linux |
| :--- | :--- | ---: | :--- | :--- |
| Blend2D | 0.21.2 | 5.9MB | 포함한 소스 | 포함한 소스 |
| AsmJit | Blend2D 0.21.2에 포함된 버전 | 4.9MB | 포함한 소스 | 포함한 소스 |
| LunaSVG | 3.5.0 | 0.3MB | 포함한 소스 | 포함한 소스 |
| PlutoVG | LunaSVG 3.5.0에 포함된 버전 | 1.1MB | 포함한 소스 | 포함한 소스 |
| FreeType | 2.15.0 | 7.2MB | 포함한 소스 | 헤더만 사용, 시스템 라이브러리 연결 |
| HarfBuzz | 15.1.0 | 6.6MB | 포함한 소스 | 헤더만 사용, 시스템 라이브러리 연결 |

합계는 약 26MB, 파일 약 1,400개이고 압축하면 약 5MB입니다. Linux에서는 fontconfig가 시스템 FreeType을 함께 불러오므로, FreeType 두 벌이 섞이지 않도록 시스템 라이브러리를 사용합니다.

### 매니페스트

`gui_native`는 플랫폼마다 `[[native.build]]` 항목을 하나씩 둡니다. 다음은 줄인 예입니다.

```toml
[package]
name = "gui_native"
version = "0.0.1"
edition = "2026"
entry = "src/lib.avo"

[native]
include-dirs = ["native/include"]

[[native.build]]
name = "avogui"
language = "cpp"
kind = "shared"
standard = "c++20"
platforms = ["windows"]
sources = ["native/gui.c", "native/render/renderer.cpp", "third_party/blend2d_core.cpp"]  # 이하 생략
include-dirs = ["native", "native/include", "third_party/blend2d"]                         # 이하 생략
defines = ["BL_STATIC", "BL_BUILD_OPT_SSE4_2"]                                             # 이하 생략
libs = ["user32", "gdi32", "dwrite", "d3d11", "dxgi"]                                      # 이하 생략
```

`gui`의 매니페스트에서는 `[native]`의 기존 경로를 모두 지우고 다음만 남깁니다.

```toml
[dependencies]
gui_native = { git = "https://github.com/avocet-lang/gui-native", tag = "v0.0.1" }

[native]
libs = []
```

`libs = []`는 반드시 있어야 합니다. 없으면 Avocet이 `use c "avogui.h"`에서 라이브러리 이름 `avogui`를 추론해 다시 링크하려고 하므로 앱 빌드가 실패합니다.

## 3. 확인한 사실

임시 디렉터리의 시제품과 작은 시험 패키지로 확인했습니다. 시제품은 `gui` 한 패키지 안에서 `[[native.build]]`를 사용했으며, 전체 코드를 두 패키지로 나눈 상태는 아직 시험하지 않았습니다.

| 확인한 내용 | 결과 |
| :--- | :--- |
| 라이브러리 패키지를 분리하고 `use c`로 호출 | 시험 패키지에서 path와 Git 태그 의존성 모두 `run`, `test` 성공 |
| Windows에서 CMake와 vcpkg 없이 빌드 | 성공. 단위 테스트, m004·m006·m007·m009 스모크 테스트, 성능 검사 통과 |
| Linux(Ubuntu 24.04, GCC 13.3) | 컴파일 성공, 링크 실패. [4장 2단계](#2단계-linux-빌드)에서 수정 |
| 앱의 첫 Debug 빌드 | 약 75초. 이후 캐시를 사용하면 약 2초 |
| 다른 앱에 네이티브 캐시 복사 | path 의존성에서 다시 컴파일하지 않고 재사용됨 |

최적화하지 않은 Debug 네이티브의 성능은 기준 안에 있지만 현재보다 느립니다.

| 측정 항목 | 현재(Release DLL) | Debug 네이티브 | 기준 |
| :--- | ---: | ---: | ---: |
| 10만 행 표의 평균 스크롤 프레임 | 7.65ms | 25.2ms | 35ms |
| 노드 1,000개 중 하나 변경 | 29.1ms | 65.79ms | 80ms |

## 4. 작업 단계

앞 단계의 완료 조건을 충족한 뒤 다음 단계로 넘어갑니다. 3단계 전까지 `gui` 저장소의 기존 CMake 빌드는 그대로 동작합니다.

### 1단계: `gui-native` 저장소와 Windows 빌드

1. `avocet-lang/gui-native` 저장소를 만들고 `native/`와 라이선스 파일을 옮깁니다.
2. 외부 소스와 래퍼를 추가하고, 출처 URL·버전·SHA-256을 `THIRD_PARTY_NOTICES.md`에 기록합니다.
3. `avogui.h`의 공개 함수 73개에 `__declspec(dllexport)`를 붙입니다. 지금은 CMake가 모든 심볼을 자동으로 내보냅니다.
4. `renderer.h`가 `avogui.h`를 먼저 포함하게 해 선언 충돌을 없앱니다.
5. `native/tests/win32_event_run.c`를 옮길 방법을 정합니다. 이 테스트는 CMake의 자동 내보내기에 의존하므로, 공개 함수만으로 다시 작성할 수 있는지 먼저 확인합니다.

**완료 조건:** CMake와 vcpkg를 사용하지 않는 Windows 환경에서 `avocet build`와 `avocet test`가 통과합니다.

### 2단계: Linux 빌드

1. Wayland 프로토콜 코드와 SPIR-V 셰이더를 미리 생성해 저장소에 넣고, 갱신 명령을 `tools/`에 둡니다.
2. D-Bus 헤더 경로를 연결합니다. 의존성 패키지는 `/usr/include/dbus-1.0`을 직접 지정할 수 없습니다.
3. Blend2D의 SSSE3·SSE4.2 함수가 빠지는 링크 오류를 고칩니다. GCC에서 `#pragma GCC target`만으로는 Blend2D가 검사하는 매크로가 정의되지 않습니다. 래퍼에서 매크로를 직접 정의하는 방법을 먼저 시험합니다.
4. D-Bus와 Vulkan 헤더를 필수로 바꿉니다. `[[native.build]]`는 설치 여부에 따라 기능을 끌 수 없습니다. Vulkan 실행 환경이 없을 때 CPU 렌더링으로 바뀌는 동작은 유지합니다.

**완료 조건:** Ubuntu 24.04에서 `avocet build`와 `avocet test`가 통과하고, Wayland와 X11 창 스모크 테스트가 통과합니다.

### 3단계: `gui` 전환

1. `gui-native`에 `v0.0.1` 태그를 붙이고 `gui`의 `Avocet.toml`과 `Avocet.lock`을 바꿉니다.
2. `gui`에서 `native/`, `third_party/`와 CMake 관련 설정을 삭제합니다.
3. `tools/build-m002.mjs`, `tools/ci.mjs`, `.github/workflows/ci.yml`에서 CMake 단계를 없앱니다.
4. `docs/manual/setup.md`, `docs/manual/tutorial.md`, `docs/design/architecture.md`, `tools/README.md`, 예제 README의 빌드 안내를 고칩니다.
5. [FIX002](hotfix/fix002-ci-cmake-configure-failure.md)에 해결 내용을 기록합니다.

**완료 조건:** 새로 복제한 `gui`에서 네이티브 빌드를 따로 하지 않고 `node tools/ci.mjs`의 모든 항목이 두 OS에서 통과합니다.

### 4단계: 성능과 빌드 시간

1. 외부 라이브러리 래퍼에서 Debug 빌드도 최적화하는 pragma를 적용하고 효과를 측정합니다. Windows에서 빌드와 m004 스모크 테스트는 통과했고, 성능은 아직 측정하지 않았습니다.
2. 검사 도구가 첫 앱에서 만든 네이티브 캐시를 나머지 앱에 복사하게 합니다. 그러지 않으면 예제와 검사용 앱마다 네이티브 계층을 다시 컴파일합니다.
3. CI에서 `.avocet/build/native/`를 작업 사이에 보존할지 측정 결과로 정합니다.

**완료 조건:** 성능 검사가 통과하고, 로컬 CI에서 네이티브 계층을 프로필마다 한 번만 컴파일합니다.

### 5단계: 배포 확인

별도 디렉터리의 새 앱이 `gui`를 Git 의존성으로 추가해 두 OS에서 `build`, `run`, `test`, `build --release`에 성공하는지 확인합니다.

## 5. 두 저장소의 운영

- **버전 고정:** `gui`는 `gui_native`의 태그 하나를 정확히 지정합니다. 이미 배포한 태그는 옮기지 않습니다.
- **변경 순서:** C API가 바뀌면 `gui-native`를 먼저 수정해 태그를 붙이고, 그다음 `gui`의 태그와 `src/`를 한 커밋에서 바꿉니다.
- **함께 개발할 때:** 두 저장소를 나란히 복제하고 `gui`의 의존성을 `{ path = "../gui-native" }`로 잠시 바꿉니다. 이 변경은 커밋하지 않으며, CI가 path 의존성을 발견하면 실패하게 합니다.
- **외부 라이브러리 갱신:** 라이브러리 하나를 한 커밋에서 갱신하고 버전과 해시를 함께 고칩니다. 보안 수정은 직접 확인해 반영해야 합니다.

## 6. 위험과 대응

| 위험 | 영향 | 대응 |
| :--- | :--- | :--- |
| 앱마다 첫 빌드가 오래 걸림 | 처음 사용하는 사람이 멈춘 것으로 오해할 수 있음 | 문서에 안내하고, 소스 병렬 컴파일을 Avocet 개선 항목으로 제안 |
| Debug 화면 갱신이 느려짐 | 개발 중 체감 성능 저하 | 4단계의 pragma. 효과가 없으면 `--release` 실행을 안내 |
| Windows FreeType의 기능 감소 | libpng와 Brotli를 넣지 않으므로 PNG 비트맵 이모지 글꼴과 WOFF2 글꼴을 읽지 못함 | 문서에 제한으로 기록. 필요하면 라이브러리를 추가 |
| Windows C 런타임이 `/MT`에서 `/MD`로 바뀜 | 배포할 PC에 Visual C++ 재배포 가능 패키지가 필요 | 배포 안내에 추가. Avocet 실행 파일에도 이미 필요 |
| Blend2D의 정적 AVX 코드를 사용하지 않음 | 일부 픽셀 변환이 느려질 수 있음 | 실행 중 생성하는 렌더링 코드는 계속 AVX2 이상을 사용. 성능 검사로 확인 |
| 두 저장소의 버전이 어긋남 | 빌드 실패 또는 잘못된 호출 | 정확한 태그 고정과 5장의 변경 순서 |

문제가 생기면 3단계의 `gui` 커밋을 되돌려 CMake 빌드로 돌아갈 수 있습니다.

## 7. 시작 전에 결정할 사항

| 항목 | 제안 |
| :--- | :--- |
| 저장소와 패키지 이름 | 저장소 `avocet-lang/gui-native`, 패키지 `gui_native` |
| `native/`의 Git 이력 | 이력을 보존해 옮김. 현재 이력이 작아 부담이 적음 |
| Windows의 PNG·WOFF2 글꼴 지원 | 첫 버전에서는 제외 |
| 첫 버전 번호 | `0.0.1`. `gui`의 버전과 맞추지 않음 |

`avocet` 저장소의 [ADR-0035](https://github.com/avocet-lang/avocet/blob/develop/docs/adr/0035-cpp-in-native-builds.md)는 외부 라이브러리를 내려받거나 빌드 중에 코드를 생성하는 패키지로 `gui`를 들며, 미리 만든 라이브러리를 계속 연결하는 대상으로 분류합니다. 이 계획은 외부 소스와 생성 코드를 저장소에 넣어 그 제약을 없애므로, 전환이 끝나면 ADR의 설명도 고쳐야 합니다.
