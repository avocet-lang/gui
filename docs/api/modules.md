# 모듈 구성

| 모듈 | 역할 | 주요 선언 |
| :--- | :--- | :--- |
| `gui` | 앱 실행 진입점 | `App<S, M>`, `run`, `version` |
| `gui.error` | 공통 오류 | `GuiError`, `ErrorKind` |
| `gui.geom` | 기하 값 타입 | `Point`, `Size`, `Rect`, `Insets`, `Transform` |
| `gui.color` | 색과 그라디언트 | `Color`, `rgb`, `rgba`, `hex`, `mix`, `Gradient` |
| `gui.window` | 창·모니터·커서 (저수준) | `WindowId`, `WindowOptions`, `open`, `close`, `set_title`, `set_size`, `set_fullscreen`, `scale_factor`, `monitors`, `Cursor` |
| `gui.event` | 입력·창 이벤트 (저수준) | `Event`, `PointerEvent`, `KeyEvent`, `Key`, `Modifiers`, `ImeEvent`, `poll`, `wait`, `Handler`, `RunControl`, `run` |
| `gui.gfx` | 2D 그리기 모델 | `Scene`, `Paint`, `Path`, `Stroke`, `Shadow`, `fill_rect`, `fill_path`, `stroke_path`, `draw_text`, `draw_image`, `push_clip`, `push_transform`, `push_layer`, `present` |
| `gui.text` | 글꼴·텍스트 배치 | `Font`, `FontWeight`, `TextStyle`, `Span`, `load_font`, `measure` |
| `gui.image` | 이미지 디코딩 | `Image`, `load`, `decode`, `from_rgba` (PNG, JPEG, SVG) |
| `gui.layout` | 배치 값 타입 | `Length`, `Align`, `Justify`, `Axis`, `Wrap`, `Track` |
| `gui.style` | 테마와 디자인 토큰 | `Theme`, `ThemeMode`, `Palette`, `Typography`, `light`, `dark`, `system` |
| `gui.ui` | 선언형 위젯 트리 | `Node<M>`, 위젯·컨테이너 생성 함수와 props 구조체 |
| `gui.cmd` | `update`가 반환하는 부수 효과 | `Cmd<M>`, `empty`, `batch`, `after`, `perform`, `next_frame`, `focus`, `copy_text`, `open_files`, `save_file`, `close_window` |
| `gui.anim` | 전환 애니메이션 | `Easing`, `Transition`, `Spring` |
| `gui.clipboard` | 클립보드 (저수준) | `read_text`, `write_text`, `read_image`, `write_image` |
| `gui.dialog` | OS 기본 대화상자 옵션 | `FileFilter`, `OpenOptions`, `SaveOptions`, `MessageOptions` |
| `gui.testing` | 창 없는 UI 테스트 | `Harness`, `mount`, `click`, `type_text`, `press_key`, `find`, `render`, `snapshot` |

## 위젯 목록

`gui.ui`가 제공할 위젯은 다음과 같습니다.

- **기본**: `text`, `rich_text`, `icon`, `image`, `divider`, `spacer`
- **입력**: `button`, `icon_button`, `checkbox`, `switch`, `radio`, `slider`, `text_input`, `text_area`, `number_input`, `select`, `combo_box`
- **상태 표시**: `progress`, `spinner`, `badge`
- **배치**: `row`, `column`, `stack`, `grid`, `wrap`, `scroll`, `container`, `card`
- **탐색과 오버레이**: `tabs`, `split`, `tree`, `menu_bar`, `context_menu`, `popover`, `tooltip`, `dialog`, `toast`
- **데이터**: `list`(가상화), `table`(가상화, 열 정렬·크기 조절)
- **고급**: `canvas`(`gfx.Scene` 삽입), `window`(보조 창), `keymap`(단축키), `focus_scope`, `drag_source`, `drop_target`, `animate`
