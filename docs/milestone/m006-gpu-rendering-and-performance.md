# M006: GPU 렌더링과 성능

전체 일정, 상태 표시, 플랫폼 구분은 [마일스톤 README](README.md)를 참고합니다.

| 상태 | 플랫폼 | 과제 | 대상 경로 | 완료 기준 |
| :---: | :--- | :--- | :--- | :--- |
| [x] | Windows | Direct3D 11 렌더러 (WARP 대체) | `native/render/d3d11/` | CPU 경로 기준 이미지와 허용 오차 내 일치 |
| [ ] | Linux | Vulkan 1.1 렌더러 (사용 불가 시 CPU 경로) | `native/render/vulkan/` | CPU 경로 기준 이미지와 허용 오차 내 일치 |
| [x] | 공통 | 변경 영역만 다시 그리기, 그리기 명령 일괄 처리, 레이아웃·텍스트 캐시 | `ui.avo`, `gfx.avo`, `native/render/` | [성능 목표](README.md#성능-목표) 측정 보고서 |
| [x] | Windows | 렌더러 선택: 환경 변수 `AVOCET_GUI_RENDERER`에 `cpu` 또는 `gpu`를 지정해 강제 | `native/` | 두 값 모두 동작 |
| [x] | Linux | 렌더러 선택: 환경 변수 `AVOCET_GUI_RENDERER`에 `cpu` 또는 `gpu`를 지정해 강제 | `native/` | 두 값 모두 동작 |

미완료 사유:

- Vulkan (Linux): 소프트웨어 Vulkan(`llvmpipe`) 실행 기록은 있으나 CPU 기준 이미지와의 일치 검증 기록이 없음
