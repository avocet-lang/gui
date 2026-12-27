# extern 기반 개발 전략

공개 API 전체를 먼저 `pub extern fn`으로 선언하고, 구현할 때 `extern`을 지우고 본문을 채웁니다.

```avocet
// 설계 단계: 시그니처만 존재
pub extern fn set_title(id: WindowId, title: str) -> Result<(), error.GuiError>

// 구현 단계: 시그니처는 그대로, 본문만 추가
pub fn set_title(id: WindowId, title: str) -> Result<(), error.GuiError> {
    ...
}
```

- Avocet은 `extern fn`을 문서용 메타데이터로 다룹니다. 선언은 `avocet check`와 `avocet build`를 통과하고 `avocet doc`에 포함됩니다.
- 아직 구현하지 않은 함수를 호출하면 컴파일 단계에서 `E4002 Undefined symbol`이 납니다. 실행 중에 실패하는 임시 구현은 만들지 않습니다.
- 구조체와 열거형에는 `extern` 형태가 없으므로 설계 단계에서 필드와 변형을 모두 확정합니다. 계산만 하는 값 타입(`geom`, `color`, `layout`)은 설계 단계에서 바로 구현합니다.
- `impl` 블록 안에는 `extern`을 쓸 수 없으므로, 구현이 필요한 공개 API는 모두 모듈 수준 함수로 제공합니다.
- 라이브러리 내부 코드도 `extern` 함수를 호출할 수 없으므로, 구현은 의존 관계 순서(창·이벤트 → 그리기·텍스트 → 위젯 → 앱 실행)로 진행합니다.
