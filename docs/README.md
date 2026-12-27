# AVOCET GUI 문서

프로젝트 소개와 목표는 [프로젝트 README](../README.md)에 있습니다. 처음 사용한다면 [개발 환경 설정](manual/setup.md)과 [튜토리얼](manual/tutorial.md)을 순서대로 읽으세요.

## 사용법 (`manual/`)

- [개발 환경 설정](manual/setup.md): Windows와 Linux의 도구 설치, 네이티브 라이브러리 빌드, 실행 옵션, 문제 해결
- [튜토리얼](manual/tutorial.md): 앱 작성, 헤드리스 테스트, 렌더러 선택
- [예제 안내](manual/examples.md): 예제별로 확인할 수 있는 기능
- [개발 검사](manual/development-checks.md): 변경 후 실행할 테스트와 검사 명령

## API 사용 (`api/`)

- [API 규약](api/conventions.md): 이름, 위젯 호출 형태, 단위, 오류, 스레드 규칙
- [모듈 구성](api/modules.md): 모듈별 역할과 주요 선언, 위젯 목록
- [API 안정성 정책](api/stability.md): 동결 계획과 허용되는 변경
- [공개 API 스냅숏](../api/gui.api): 전체 공개 시그니처

## 설계 (`design/`)

- [설계 원칙](design/principles.md): API와 상태 관리의 기본 원칙
- [아키텍처](design/architecture.md): 계층 구조, 네이티브 계층의 역할, 디렉터리 구조
- [extern 기반 개발 전략](design/extern-strategy.md): 선언을 먼저 확정하고 구현하는 방식

## 프로젝트 관리

- [마일스톤](milestone/README.md): 전체 일정, 완료 상태, 성능 목표, 버전 정책
- [RFC](rfcs/README.md): API 변경 제안과 작성 규칙
- 핫픽스 (`hotfix/`): 발견된 문제와 수정 기록. [양식](hotfix/template.md)을 `fixNNN-<영어-제목>.md`로 복사해 작성합니다.
- 논의 (`discuss/`): 설계 검토처럼 결정 전에 논의가 필요한 주제. [양식](discuss/template.md)을 `discNNN-<영어-제목>.md`로 복사해 작성합니다.
- 보고서 (`reports/`): [M001 공개 API 검토](reports/m001-api-review.md), [M006 성능 측정](reports/m006-performance.md), [M009 안정화](reports/m009-stabilization.md)

## Avocet 언어

- [Avocet 언어 명세](https://github.com/doosik71/avocet/blob/main/docs/spec/avocet-spec.ko.md)
- [Avocet 제로 코스트 FFI (RFC-0004)](https://github.com/doosik71/avocet/blob/main/docs/rfcs/0004-zero-cost-ffi.md)
