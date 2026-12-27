# API 규약

| 항목 | 규칙 | 예 |
| :--- | :--- | :--- |
| 이름 | 함수는 `snake_case`, 타입은 `PascalCase`. 위젯 생성 함수는 명사, 동작은 동사, 질의는 `is_`·`has_` | `ui.button`, `window.set_title`, `window.is_focused` |
| 위젯 props | 위젯과 같은 이름의 구조체. 모든 필드에 기본값이 있음 | `ui.button<Msg>("OK", Msg.Ok, ui.Button { variant: ui.Variant.Primary })` |
| 메시지 타입 | `ui`·`cmd` 생성 함수에는 메시지 타입 인자를 명시. `cmd.perform`에는 작업 결과 타입도 명시 | `ui.text<Msg>("Hi")`, `cmd.empty<Msg>()` |
| 값 변환 이벤트 | 입력값을 메시지로 바꾸는 함수를 받음 | `ui.slider<Msg>(state.volume, \|v\| Msg.Volume(v))` |
| 공통 props 필드 | 모든 위젯 props에 같은 이름으로 존재 | `key`, `width`, `height`, `padding`, `margin`, `enabled`, `visible`, `tooltip`, `label` |
| 단위 | 좌표·크기는 논리 픽셀 `f32`, 시간은 `std.time.Duration`, 각도는 라디안, 색은 sRGB | `geom.Rect { x: 0.0, y: 0.0, w: 100.0, h: 40.0 }` |
| 오류 | `gui.error.GuiError { kind: gui.error.ErrorKind, message: str }` | `Err(e) => e.kind` |
| 스레드 | `gui.run`과 창·그리기 함수는 메인 스레드에서 호출. `cmd.perform<M, T>`는 작업의 반환 타입 `T`를 받아 결과를 GUI 스레드에서 메시지로 변환 | `cmd.perform<Msg, str>(\|\| load(path), \|r\| Msg.Loaded(r))` |
| 확장 가능 열거형 | `event.Event`, `event.Key`, `gui.error.ErrorKind`는 이후 버전에 변형이 추가될 수 있으므로 `match`에 `_` 갈래를 둠 | `_ => {}` |

메시지 타입 인자를 항상 적는 규칙은 현재 Avocet 컴파일러가 기대 타입으로부터 제네릭 인자를 추론하지 못하기 때문입니다. 추론이 지원된 뒤에도 이 표기는 그대로 유효합니다. [선행 조건](../milestone/README.md#avocet-선행-조건)

Avocet은 문장을 줄바꿈으로 구분하고, 선택 값은 `Some(value)`와 `none`으로 표현합니다. Avocet 0.1.0에서 구조체 리터럴을 인자로 받은 호출 결과를 `match`할 때는 결과를 먼저 변수에 담습니다. 애니메이션은 전환을 `ui.animate`의 위치 인자로 받습니다. 드롭 대상과 단축키는 `ui.drop_target`과 `ui.keymap`에 자식 노드를 먼저 넘깁니다. [설정 화면 예제](../../examples/design/settings.avo) · [파일 뷰어 예제](../../examples/design/file_viewer.avo) · [저수준 게임 루프](../../examples/design/game_loop.avo)
