# 개발 환경 설정

AVOCET GUI는 **Avocet 컴파일러**로 작성한 라이브러리(`src/`)와 **CMake로 빌드하는 네이티브 계층**(`native/`)으로 구성됩니다. 예제를 실행하거나 테스트를 수행하기 전에 아래 도구와 네이티브 라이브러리를 먼저 준비해야 합니다.

## 공통 필수 도구

| 도구 | 최소 버전 | 용도 | 확인 명령 |
| :--- | :--- | :--- | :--- |
| [Avocet CLI](https://github.com/doosik71/avocet) | `0.1.1` 개발 빌드 이상 | `.avo` 타입 검사, 테스트, AOT 빌드·실행 | `avocet --version` |
| Node.js | `24` 이상 | API 스냅숏, README·설계 예제 검사, 벤치마크 스크립트 | `node --version` |
| Git | 최신 | 저장소 복제 및 CMake `FetchContent`(LunaSVG) | `git --version` |
| CMake | `3.24` 이상 (VS 2026 사용 시 `4.x` 이상) | `native/` 공유 라이브러리(`avogui`) 빌드 | `cmake --version` |

> Avocet CLI 설치·소스 빌드 방법은 [Avocet 저장소 안내](https://github.com/doosik71/avocet)를 참고하세요.

---

## Windows (Windows 10/11, x64)

### 1. 빌드 도구, CMake, Node.js 설치

Windows PowerShell에서 Visual Studio C++ 빌드 도구(MSVC 컴파일러·Windows SDK 포함), 최신 CMake, Node.js 24를 설치합니다. 설치 후 터미널을 다시 열거나 필요 시 재부팅하세요.

```powershell
# Visual Studio Build Tools (최신 VS 18 / 2026) + C++ 워크로드
winget install --id Microsoft.VisualStudio.BuildTools -e --source winget --override "--wait --passive --add Microsoft.VisualStudio.Workload.VCTools --includeRecommended"

# CMake (VS 18 2026 제너레이터를 지원하는 최신 4.x 버전)
winget install --id Kitware.CMake -e

# Node.js 24
winget install --id OpenJS.NodeJS.24 -e
```

> - 이미 구버전 CMake가 설치되어 있으면 `winget upgrade --id Kitware.CMake -e`로 업그레이드하거나 기존 버전을 제거한 뒤 `winget install --id Kitware.CMake -e`로 다시 설치하세요.
> - Visual Studio 2022를 사용하려면 `Microsoft.VisualStudio.2022.BuildTools`를 설치해도 됩니다.

### 2. `cmake` 경로·버전 확인 (중요)

새 터미널에서 실제 실행되는 `cmake`의 경로와 버전을 확인합니다.

```powershell
Get-Command cmake
cmake --version
```

- `"Visual Studio 18 2026"` 제너레이터는 **CMake 4.x 이상**에서만 지원됩니다.
- 최신 CMake를 다시 설치했는데도 `cmake --version`이 3.x로 나오거나 Strawberry Perl(`C:\Strawberry\c\bin\cmake.exe`) 등 다른 도구의 구버전 CMake가 먼저 잡히면 `could not create named generator Visual Studio 18 2026` 오류가 발생합니다.
- 이 경우 Windows 환경 변수 `PATH`에서 아래 경로 중 하나를 구버전 `cmake` 경로(예: `C:\Strawberry\c\bin`)보다 **위**에 배치하세요.
  - Kitware CMake (권장): `C:\Program Files\CMake\bin`
  - Visual Studio Build Tools 내장 CMake: `C:\Program Files (x86)\Microsoft Visual Studio\18\BuildTools\Common7\IDE\CommonExtensions\Microsoft\CMake\CMake\bin`
  - Visual Studio Community 내장 CMake: `C:\Program Files\Microsoft Visual Studio\18\Community\Common7\IDE\CommonExtensions\Microsoft\CMake\CMake\bin`

### 3. vcpkg로 FreeType·HarfBuzz 설치

Windows 네이티브 빌드는 `Freetype`과 `harfbuzz`가 필요합니다. `x64-windows-static` 트리플릿으로 설치하면 별도의 외부 DLL 복사 없이 단일 `avogui.dll`을 만들 수 있습니다. (`VCPKG_ROOT` 경로는 원하는 위치로 바꿀 수 있습니다.)

```powershell
$env:VCPKG_ROOT = "D:\dev\vcpkg"
git clone https://github.com/microsoft/vcpkg $env:VCPKG_ROOT
& "$env:VCPKG_ROOT\bootstrap-vcpkg.bat"
& "$env:VCPKG_ROOT\vcpkg.exe" install freetype harfbuzz --triplet x64-windows-static
```

> 이후 새 터미널에서도 유지하려면 Windows 사용자 환경 변수에 `VCPKG_ROOT`를 등록해 두세요.

### 4. 네이티브 라이브러리(`avogui.dll`) 빌드

저장소 루트에서 아래 명령으로 CMake 구성 및 Release 빌드를 실행합니다. (`Blend2D`와 `LunaSVG`는 첫 configure 시 CMake `FetchContent`가 자동으로 내려받아 빌드합니다.)

**PowerShell**에서 실행할 때:

```powershell
cmake --fresh -S native -B native/build/windows `
  -G "Visual Studio 18 2026" `
  -A x64 `
  "-DCMAKE_TOOLCHAIN_FILE=$env:VCPKG_ROOT/scripts/buildsystems/vcpkg.cmake" `
  -DVCPKG_TARGET_TRIPLET=x64-windows-static `
  '-DCMAKE_MSVC_RUNTIME_LIBRARY=MultiThreaded$<$<CONFIG:Debug>:Debug>' `
  -DFETCHCONTENT_BASE_DIR="$((Get-Location).Path -replace '\\','/')/native/build/windows/_deps-msvc"

cmake --build native/build/windows --config Release --target avogui
```

**명령 프롬프트(`cmd.exe` / x64 Native Tools Command Prompt)**에서 실행할 때 (`cmd.exe`는 작은따옴표 `'...'`를 따옴표로 인식하지 않으므로 반드시 큰따옴표 `"..."`와 `%변수%` 문법을 사용합니다):

```bat
cmake --fresh -S native -B native/build/windows ^
  -G "Visual Studio 18 2026" ^
  -A x64 ^
  "-DCMAKE_TOOLCHAIN_FILE=%VCPKG_ROOT:\=/%/scripts/buildsystems/vcpkg.cmake" ^
  -DVCPKG_TARGET_TRIPLET=x64-windows-static ^
  "-DCMAKE_MSVC_RUNTIME_LIBRARY=MultiThreaded$<$<CONFIG:Debug>:Debug>" ^
  "-DFETCHCONTENT_BASE_DIR=%CD:\=/%/native/build/windows/_deps-msvc"

cmake --build native/build/windows --config Release --target avogui
```

> - `PATH`를 바꾸지 않고 실행하려면 `cmake` 대신 `"C:\Program Files\CMake\bin\cmake.exe"` 또는 VS 내장 CMake(`"C:\Program Files (x86)\Microsoft Visual Studio\18\BuildTools\Common7\IDE\CommonExtensions\Microsoft\CMake\CMake\bin\cmake.exe"`)를 호출하세요.
> - Visual Studio 2022를 사용하는 경우 `-G "Visual Studio 17 2022"`로 바꾸면 됩니다. 빌드가 끝나면 `native/build/windows/lib/avogui.dll`과 `avogui.lib`가 생성됩니다.

### 5. Avocet 빌드·실행용 MSVC 링커 환경

Windows에서 `avocet build`와 `avocet run`은 MSVC 링커(`link.exe`)를 사용합니다.
- **권장**: 시작 메뉴의 **Developer PowerShell for VS** 또는 **x64 Native Tools Command Prompt for VS**에서 실행합니다.
- 일반 `cmd`나 PowerShell에서는 실행 전에 `vcvars64.bat`을 불러와야 합니다.

```bat
"C:\Program Files (x86)\Microsoft Visual Studio\18\BuildTools\VC\Auxiliary\Build\vcvars64.bat"
avocet run examples/m007
```

---

## Linux (Ubuntu / Debian, x86_64)

### 1. 네이티브 빌드 도구와 시스템 라이브러리 설치

```sh
sudo apt update
sudo apt install -y build-essential cmake pkg-config git curl ca-certificates \
  libwayland-dev libxkbcommon-dev libx11-dev libxrandr-dev wayland-protocols \
  libharfbuzz-dev libfreetype-dev libfontconfig1-dev libdbus-1-dev \
  libvulkan-dev glslang-tools
```

- `wayland-protocols`는 **1.31 이상**이 필요합니다. 배포판 기본 저장소가 더 오래된 경우 백포트나 최신 저장소를 사용하세요.
- `libdbus-1-dev`는 AT-SPI2 접근성 노출에 사용됩니다(없으면 접근성 D-Bus 연동 없이 빌드).
- `libvulkan-dev`와 `glslang-tools`가 없으면 자동으로 CPU(Blend2D) 렌더링 경로로 대체 빌드됩니다.
- 헤드리스 창 스모크 테스트를 실행하려면 추가로 `weston xvfb xauth`를 설치합니다.

### 2. Node.js 24 설치

```sh
curl -fsSL https://deb.nodesource.com/setup_24.x | sudo -E bash -
sudo apt install -y nodejs
```

### 3. 네이티브 라이브러리(`libavogui.so`) 빌드

저장소 루트에서 실행합니다.

```sh
cmake -S native -B native/build/linux -DCMAKE_BUILD_TYPE=Release
cmake --build native/build/linux --config Release --target avogui
```

빌드가 완료되면 `native/build/linux/lib/libavogui.so`가 생성됩니다.

### 4. Wayland / X11 백엔드 선택

Linux는 Wayland 연결을 먼저 시도하고, 필수 프로토콜을 사용할 수 없으면 X11로 연결합니다. X11 경로를 직접 검사하려면 아래처럼 환경 변수를 해제합니다. [M002의 플랫폼별 동작](../milestone/m002-window-and-events.md)

```sh
unset WAYLAND_DISPLAY WAYLAND_SOCKET
```

---

## 실행 옵션 및 빠른 시작

네이티브 라이브러리 빌드가 끝나면 저장소 루트에서 예제와 도구를 실행할 수 있습니다. 사용자가 만든 Avocet 패키지는 `gui` 의존성의 `[native]` 설정을 상속하며, 창과 이벤트 API는 메인 스레드에서 호출해야 합니다.

```sh
# 저수준 창·이벤트 예제 빌드 및 실행 (결과물: target/m002/)
node tools/build-m002.mjs --run

# 마일스톤 예제 실행 예시
avocet run examples/m007
```

> Windows에서 `node tools/build-m002.mjs`를 사용하려면 `PATH`의 `cmake`가 VS 18/최신 CMake를 가리키고 `native/build/windows`가 먼저 구성되어 있어야 합니다.

- **렌더러 강제 선택**: 환경 변수 `AVOCET_GUI_RENDERER`를 `gpu` 또는 `cpu`로 설정해 GPU(Direct3D 11 / Vulkan 1.1)와 CPU(Blend2D) 경로를 전환할 수 있습니다.
  - PowerShell: `$env:AVOCET_GUI_RENDERER = "cpu"; avocet run examples/m007`
  - Bash: `AVOCET_GUI_RENDERER=cpu avocet run examples/m007`

## 자주 발생하는 문제 해결

| 증상 | 원인 | 해결 방법 |
| :--- | :--- | :--- |
| `could not create named generator Visual Studio 18 2026` | 구버전 `cmake`가 설치되어 있거나 `PATH`에서 Strawberry Perl 등 구버전 CMake가 먼저 실행됨 | `Kitware.CMake`를 최신 버전(4.x+)으로 재설치·업그레이드하고 `Get-Command cmake`로 경로를 확인해 `C:\Program Files\CMake\bin`(또는 VS 18 내장 CMake)을 `PATH` 상단에 배치 |
| `Could NOT find Freetype` 또는 `harfbuzz` 오류 | vcpkg 툴체인 미지정 또는 이전 실패 캐시 잔존 | `-DCMAKE_TOOLCHAIN_FILE=.../vcpkg.cmake`, `-DVCPKG_TARGET_TRIPLET=x64-windows-static` 지정 후 `--fresh`로 재구성 |
| `avocet build` / `avocet run` 시 `link.exe` 실행 실패 | 일반 터미널에 MSVC 환경 변수 미설정 | **Developer PowerShell for VS**를 사용하거나 `vcvars64.bat` 실행 후 빌드 |
| 실행 시 `avogui.dll` / `libavogui.so` 로드 실패 | 네이티브 라이브러리 미빌드 또는 작업 디렉터리 불일치 | 저장소 루트에서 `native/build/<os>/lib/` 산출물 존재 여부 확인 후 재빌드 |
