# AVOCET GUI

[Avocet](https://github.com/doosik71/avocet) 언어(`.avo`)로 작성하는 Windows·Linux용 네이티브 GUI 라이브러리입니다.

> **상태: M009 안정화 (`0.0.1`).** Win32·Wayland·X11 창, GPU(D3D11/Vulkan 1.1)·CPU(Blend2D) 렌더링, 선언형 위젯, IME, 가상화 목록·표, 접근성(UIA/AT-SPI2), 다중 창·모달, OS 대화상자와 헤드리스 테스트를 제공합니다. [튜토리얼](docs/manual/tutorial.md) · [개발 마일스톤](docs/milestone/README.md) · [M009 안정화 보고서](docs/reports/m009-stabilization.md)

## 목표

- **다중 OS**: 같은 소스로 Windows와 Linux(Wayland, X11)에서 빌드하고 같은 결과를 얻습니다.
- **간결하고 체계적인 API**: 사람과 AI 에이전트가 문서 없이도 호출 형태를 예측할 수 있도록 하나의 규칙으로 API를 구성합니다.
- **빠른 실행**: GPU 렌더링, 변경된 부분만 다시 계산·그리기, 화면에 보이는 항목만 만드는 가상화 목록을 기본으로 합니다.
- **최신 GUI 기능**: HiDPI, 다크 모드와 테마, 애니메이션, 벡터 그래픽, 리치 텍스트, 한글 IME, 접근성, 다중 창, 클립보드, 드래그 앤 드롭을 지원합니다.
- **안정된 API**: 버전이 바뀌어도 공개 API의 시그니처는 바뀌지 않습니다. [API 안정성 정책](docs/api/stability.md)을 참고하세요.

## 예제

`gui.event.run`은 `Handler`를 구현한 상태를 받아 이벤트를 전달합니다. 이 예제는 창 크기가 바뀌면 새 크기를 저장하고 `RedrawRequested`에서 창 전체를 채웁니다.

<!-- avocet:typecheck -->
```avocet
use gui.color
use gui.error
use gui.event
use gui.geom
use gui.gfx
use gui.window

struct Demo {
    id: window.WindowId
    size: geom.Size
}

impl event.Handler for Demo {
    fn handle(self, current: event.Event) -> Result<event.RunControl<Demo>, error.GuiError> {
        match current {
            event.Event.Window(event.WindowEvent.Resized { window: _, size: size }) => {
                return Ok(event.RunControl.Continue(Demo { id: self.id, size: size }))
            }
            event.Event.Window(event.WindowEvent.RedrawRequested(_)) => {
                let mut scene = gfx.scene()
                let bounds = geom.Rect { w: self.size.w, h: self.size.h }
                gfx.fill_rect(scene, bounds, gfx.Paint.Solid(color.hex(0x2468A0)))
                gfx.present(self.id, scene)?
            }
            event.Event.Window(event.WindowEvent.CloseRequested(_)) => {
                return Ok(event.RunControl.Exit(self))
            }
            _ => {}
        }
        return Ok(event.RunControl.Continue(self))
    }
}

fn run_demo() -> Result<(), error.GuiError> {
    let options = window.WindowOptions { title: "Avocet GUI", width: 640.0, height: 400.0 }
    let id = window.open(options)?
    let result = event.run<Demo>(Demo { id: id, size: geom.Size { w: options.width, h: options.height } })
    let closed = window.close(id)
    result?
    return closed
}

pub fn main() -> i32 {
    match run_demo() {
        Ok(_) => { return 0 }
        Err(e) => {
            std.io.eprintln("gui error: {e.message}")
            return 1
        }
    }
}
```

`Continue`는 다음 이벤트에서 사용할 상태를 넘기고, `Exit`는 이벤트 루프를 끝냅니다. [RFC 0001](docs/rfcs/0001-event-run.md)

[네이티브 라이브러리를 빌드한 뒤](docs/manual/setup.md) 저장소 루트에서 같은 API를 사용하는 `solid_resize`를 실행할 수 있습니다.

```sh
avocet run examples/m002/solid_resize
```

다른 예제와 기능별 설명은 [예제 안내](docs/manual/examples.md)에 있습니다.

## 푸시 전 검사

원격 CI의 실패를 미리 찾으려면 [개발 환경을 설정한 뒤](docs/manual/setup.md) 푸시하기 전에 저장소 루트에서 로컬 CI를 실행합니다.

```sh
node tools/ci.mjs
```

원격 CI와 같은 검사를 현재 OS에서 실행하고, 실패가 있어도 끝까지 진행해 결과를 모아 보여 줍니다. 다른 OS의 문제나 CI 서버에만 없는 패키지는 찾지 못합니다. [개발 검사](docs/manual/development-checks.md)

## 지원 플랫폼

| OS | 최소 버전 | 창·입력 | 렌더링 | 텍스트 |
| :--- | :--- | :--- | :--- | :--- |
| Windows | Windows 10 1809 이상, x64 | Win32 | Direct3D 11 (WARP·CPU 대체) | FreeType, HarfBuzz |
| Linux | glibc 2.31 이상, x86_64 | Wayland 우선, X11 대체 | Vulkan 1.1 (CPU 대체) | FreeType, HarfBuzz, fontconfig |

ARM64와 macOS는 현재 범위에 포함하지 않습니다. 플랫폼별 코드는 `native/` 아래에만 두어 이후 추가할 수 있게 합니다.

## 문서

전체 목록은 [문서 안내](docs/README.md)에 있습니다.

- **사용법**: [개발 환경 설정](docs/manual/setup.md) · [튜토리얼](docs/manual/tutorial.md) · [예제 안내](docs/manual/examples.md) · [개발 검사](docs/manual/development-checks.md)
- **API**: [API 규약](docs/api/conventions.md) · [모듈 구성](docs/api/modules.md) · [API 안정성 정책](docs/api/stability.md)
- **설계**: [설계 원칙](docs/design/principles.md) · [아키텍처](docs/design/architecture.md) · [extern 기반 개발 전략](docs/design/extern-strategy.md)
- **프로젝트 관리**: [마일스톤](docs/milestone/README.md) · [RFC](docs/rfcs/README.md)

## 라이선스

AVOCET GUI는 [Apache License 2.0](LICENSE)에 따라 배포됩니다.
