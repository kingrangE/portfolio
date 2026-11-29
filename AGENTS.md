# Repository guidance

## Project context

- This repository contains Kilwon Jeon's portfolio for LLM service, RAG, Agent, and Data Engineering roles.
- Current website source: `sites/kilwon-portfolio/` (Next.js App Router with static export).
- Main page: `app/page.jsx`; shared UI: `components/`; project content and section IDs: `content/projects.mjs`; project pages: `app/projects/[slug]/page.jsx`.
- Keep project-specific contents in `content/projects.mjs`. Section IDs are public deep links; preserve existing IDs when revising headings.
- Preserve the CSS hover/focus interactions and reduced-motion support when editing project visuals.
- Current preference: a bright visual atmosphere. Treat the existing palette and layout as a draft, not an approved design system; follow newer user direction when provided.
- Base content on the supplied resume and project evidence. Distinguish team results from personal contributions, rebuilt projects from their earlier versions, and illustrative graphics from measured results.

## Frontend design skill

Before creating or substantially reshaping UI, open and follow [.agents/skills/frontend-design/SKILL.md](.agents/skills/frontend-design/SKILL.md). Apply it when choosing or changing the visual direction, typography, palette, layout, or presentation copy. Routine nonvisual fixes do not need the design workflow.

1. Use the established subject, audience, purpose, and user preferences. Ask only when material context is missing; do not repeat questions already answered in the conversation or this file.
2. Before implementation, share a compact plan: 4–6 named hex colors, typeface roles, layout alternatives with ASCII wireframes and alignment, and the subject-specific visual idea.
3. Review the plan against the brief and the skill's generic-design patterns. Revise generic choices and briefly explain the changes before coding. This is a design review step, not an additional user approval gate.
4. Implement the revised plan, preserving existing behavior and the authorized scope. Keep one memorable visual idea and remove decoration that does not explain the work.
5. Preserve responsive layouts, keyboard focus, reduced motion, and readability in the implementation. Perform checks or screenshot reviews only when the user explicitly requests them.

Keep detailed design principles in the skill as the single source of truth. Do not copy the full skill into this file or require it for unrelated tasks.

## Checks

- 사용자가 요청한 수정만 수행한다. 사용자가 명시적으로 “검사해줘”, “확인해줘”라고 요청할 때만 검사·확인을 수행한다.
- 요청이 없으면 테스트, 빌드, 정적 내보내기 검사, 브라우저·스크린샷 검토, 배포 상태 조회, 실제 사이트 접속 확인을 추가로 수행하지 않는다. 사소한 변경에 반복 확인 절차를 붙여 시간과 토큰을 쓰지 않는다.
- 수정에 필요한 소스 읽기는 허용한다. GitHub Actions의 기존 자동 검사는 그대로 두되, 요청 없이 별도로 실행하거나 결과를 추적하지 않는다.
- 검사를 요청받으면 변경 범위에 필요한 검사만 수행한다. 사이트 검사 명령은 `sites/kilwon-portfolio/`의 `npm test`, `npm run build`, `npm run check:export`이며, 로컬 미리보기는 `npm run dev`다.
- The `out/` directory is generated; edit `app/`, `components/`, and `content/` instead.

## 포트폴리오 작성의 목적과 독자

- 주된 지원 직무는 LLM Engineer와 AI Agent Engineer다. DCBA, Orecast, Softeer처럼 데이터 처리가 중심인 프로젝트는 Data Engineer와 Data Architect 역량을 중심으로 설명한다. 실제 성격과 다른 Agent 경험을 덧붙이지 않는다.
- 비개발자 HR이 처음 읽어도 제품의 목적, 해결한 문제, 본인의 기여를 이해할 수 있어야 한다. 개발자에게 익숙하다는 이유로 설명을 생략하지 않는다.
- 기술의 난도를 과장하기보다 문제의 원인, 선택의 이유와 결과로 역량을 보여준다. 기술명은 실제 사용한 것만 쓴다.

## 소재를 고르는 판단 기준

- 기본 REST API 구성, CRUD, 단순 저장과 전송, 도구 설치, 일반적인 설정 변경은 그 자체로 주요 성과가 아니다. 의미가 있더라도 누구나 할 법한 구현을 독립 성과로 나열하지 않는다.
- 실제 제약과 실패 조건을 어떻게 다뤘는지 드러나는 소재를 우선한다. 데이터 규모, 처리 지연, 동시 실행, 장애 시점, 비용, 정합성, 검색과 평가의 실패가 어떤 선택으로 이어졌는지 살핀다.
- “멱등성을 설계했다”만으로 끝내지 않는다. 어떤 중복 상황에서 무엇을 같은 작업으로 판단했고, 어떤 저장 방식과 실행 경계로 결과를 재사용했는지 설명한다.
- 결과를 나열하기 전에 문제의 원인과 대안을 살핀다. 선택한 방법이 다른 방법보다 해당 조건에 맞았던 이유, 포기한 대안과 비용을 설명할 수 있는 사례를 고른다.
- 근거가 있는 수치를 우선하되, 수치가 없어도 중요한 설계 판단과 문제 해결 과정이 확인되면 선정한다. 수치가 있다는 이유로 사소한 변경을 더 중요한 설계보다 앞세우지 않는다.
- 같은 원인과 해결 과정에 속하는 사례는 통합한다. 단, 개수를 줄이려고 서로 다른 설계 판단을 억지로 한 사례에 넣지 않는다.
- 기능 개수, 테스트 개수, 로그 추가와 정상 실행 확인만을 핵심 성과로 삼지 않는다. 검증은 선택한 설계가 어떤 조건에서 작동했는지 보여주는 근거로 사용한다.

## 조사와 사실 확인

- GitHub 커밋과 PR의 설명을 실제 코드, README와 관련 기술 문서에 대조한다. 사용자가 지정한 Notion 문서도 함께 읽는다. README만 읽고 구현을 추정하지 않는다.
- 최신 커밋뿐 아니라 설계가 바뀐 과정과 실패한 접근도 살핀다. 사용자는 좋은 소재를 찾기 위한 폭넓은 커밋과 코드 탐색을 승인했다.
- 팀 성과와 개인의 판단 및 구현을 구분한다. 팀원의 최적화를 문서로 정리했다는 이유로 개인 구현 성과로 바꾸지 않는다.
- 최초 팀 프로젝트와 이후 개인 고도화, 현재 구현과 제거된 과거 기능, 구현과 계획, 개발 실험과 운영 결과를 구분한다. 예전 측정값을 현행 기능의 성과처럼 보이게 쓰지 않는다.
- 확인되지 않은 수치, 정확도, 업무시간 절감, 운영 적용과 기술 스택을 만들어 넣지 않는다. 자료가 부족하면 확인된 범위에서 설명한다.
- 회사 프로젝트에는 비공개 저장소 주소, 원본 코드와 커밋 해시를 공개하지 않는다. 재직 중 담당 업무와 확인된 경험으로 설명한다.
- 설명용 애니메이션과 예시 데이터는 실제 성능 측정이나 운영 화면으로 오인되지 않게 구분한다.

## 문체와 표현

- 모든 포트폴리오 문구를 작성하거나 수정할 때 humanizer:humanizer 스킬을 적용한다. 실제 사실과 수치, 조건을 유지하면서 자연스럽고 간결한 한국어로 다듬는다.
- 중간점을 사용하지 않는다. 본문, 제목, 표, 배지, 그림의 설명, 버튼, 문서와 사용자에게 보내는 답변에도 적용한다. U+00B7, U+318D, U+30FB, U+2027, U+2219 등 중간점 계열을 구분 기호로 쓰지 않는다.
- 병렬 항목을 나열할 때는 쉼표를 쓴다. 짧은 항목의 구분이나 기술 조합 표기에는 공백을 둔 /를 사용할 수 있다. 단순 문자 치환으로 어색해지면 조사와 연결어도 다듬는다. 코드 문법, URL과 외부 원본 라이선스는 임의로 바꾸지 않는다.
- 변수명, 함수명, 테이블명, 파일명과 내부 호출 순서를 그대로 설명에 나열하지 않는다. 처음 읽는 사람이 이해할 수 있는 대상과 동작으로 풀어 쓴다.
- Spark, Great Expectations, PostgreSQL, Neo4j, LangGraph 등 실제 기술명은 필요한 곳에 유지하고 무엇을 맡겼는지 설명한다. “분산 검증”처럼 방식만 모호하게 쓰지 않는다.
- “개선했다”, “최적화했다”, “안정성을 높였다”만으로 끝내지 않는다. 무엇이 문제였고, 무엇을 어떻게 바꿨으며, 어떤 결과가 나왔는지 적는다.
- “흔한 검색어”처럼 맥락 없이는 의미가 모호한 표현을 피한다. “여러 문항에 공통으로 등장하는 단어”처럼 대상을 설명하고 필요하면 예시를 든다.
- “상대 향상” 같은 표현을 쓰지 않는다. 불필요한 수식어, 추상적인 홍보 문구, 같은 결론을 반복하는 문장을 덜어낸다.
- 일반 문단은 문장이나 고정 너비에 맞춰 강제로 줄바꿈하지 않는다. 새 문단, 목록, 표, 코드처럼 구조상 필요한 곳에만 줄바꿈을 넣는다.
- STAR는 내부 편집 기준으로 사용한다. 화면에 틀의 이름을 늘어놓기보다 문제, 접근과 결과가 자연스럽게 이어지게 쓴다.

## 수치와 강조

- 향상은 이전 값 대비 비율로 표현한다. %p는 사용하지 않는다. 0.5에서 1.0은 100% 향상이다.
- 100%를 넘는 향상은 변경 후 값 / 변경 전 값의 배수로 표현한다. 4.4%에서 70.8%는 기존의 약 16배다. 증가분의 배수와 최종 값의 배수를 혼동하지 않는다.
- 시간, 비용과 접근량의 감소는 (이전 값 - 이후 값) / 이전 값의 %로 표현한다. 이전 값이 0이면 향상률이나 배수를 계산하지 않는다.
- 전후 원값, 지표의 의미와 표본 및 부하 조건을 함께 남긴다. 합성 데이터, 개발 평가, 단일 측정, SQL 실행 계획과 로컬 구현 단계라는 조건을 운영 성과로 확대하지 않는다.
- 검색 재현율과 답변 정답률, 정확도와 재현율, SQL 시간과 전체 API 응답 시간, DB 접근량과 지연 시간, 중간 실험과 최종 운영 결과를 서로 바꾸어 표현하지 않는다.
- 핵심 기술과 중요한 판단, 수치는 적절히 bold 처리한다. 문장 전체나 모든 항목을 굵게 표시하지 않는다.
- 적용 결과는 짧은 bullet point로 정리한다. 같은 내용을 본문과 결과에서 반복하거나 불필요하게 긴 조건 설명을 붙이지 않는다. 해석에 꼭 필요한 측정 조건은 가까운 위치에 둔다.

## 카드와 상세 페이지의 구성

- 프로젝트명 아래 한 줄 소개는 기획자의 관점으로 쓴다. 누구의 어떤 문제를 해결하고 어떤 이점을 주는 제품인지 비개발자도 이해할 수 있어야 한다.
- 팀과 수상 정보를 프로젝트명 위에 놓지 않는다. 한 줄 소개 아래에 회사 프로젝트 / 개인 프로젝트 / 대회 출품작 등 유형을 적고 수상명이나 확인된 업무 성과를 표시한다. 담당 역할도 별도 한 줄로 적는다.
- 카드의 핵심 성과는 정확히 2개로 구성한다. 서로 다른 역량을 보여주는 중요한 소재를 고르고, 문제 상황 - 구체적인 접근 - 결과가 한 문장으로 읽히게 쓴다.
- 상세 사례는 프로젝트당 최대 6개로 선별한다. 모든 프로젝트를 일률적으로 2~3개로 축소하거나 개수를 채우려고 평범한 사례를 추가하지 않는다.
- 상세 본문과 목차는 “핵심 설계”와 “문제 해결”로 나눈다. 성격이 겹치는 사례는 중심 내용에 따라 한 곳에만 둔다.
- 사례 제목은 문제나 설계 판단을 짧게 전달한다. 제목 아래 설명에서 실제 처리 방식과 중요한 결과를 제시하고, 본문에서는 문제 상황, 선택과 구현, 적용 결과를 간결하게 설명한다.
- 기존 공개 section ID는 유지한다. 사례를 통합할 때는 이전 ID와 별칭으로 기존 링크가 관련 사례에 이어지게 한다.
- 전체 개편의 방향을 논의 중이면 선정표와 제목 초안을 먼저 보여준다. 합의한 내용은 일괄 반영하고, 이미 승인된 범위의 일상적인 수정을 매번 다시 승인받지 않는다.

## 기술 스택과 화면 표현

- 주요 언어와 실제 사용한 프레임워크는 기술 스택에 포함한다. 포트폴리오 가치가 있는 주요 기술만 선별하고 모든 의존성을 나열하지 않는다.
- 기술명과 해당 기술의 대표 아이콘을 함께 표시한다. 모든 기술에 같은 아이콘을 붙이거나, 대표 이미지가 확인되지 않은 기술에 임의의 로고를 넣지 않는다.
- 메인, 전체 프로젝트와 상세 페이지 모두 기술 배지는 필요한 만큼 줄바꿈한다. 한 줄이나 두 줄에 고정하지 않고 가로 스크롤을 만들지 않는다.
- 대표 프로젝트 순서는 Softeer, DCBA, Talky, Orecast, Semo다. 사용자 후속 요청에 따라 맥락은 대표 프로젝트에서 제외하고 전체 목록과 상세 페이지에 유지한다. 넓은 화면에서 최대 3열과 2행으로 배치하고 화면이 좁아지면 같은 순서로 재배치한다.
- 서비스 접속 링크는 프로젝트명 바로 옆에 여백을 둔 작은 버튼으로 둔다. “DCBA 접속하기”처럼 프로젝트명과 동작을 적고 코드 저장소 링크와 구분한다.
- AI 활용 방식은 이력서 확인 버튼 옆에서 모달로 연다. 기존 화면을 밀어내지 않도록 하고 내용을 간결한 bullet point로 제공한다.
- 기술 분야 필터는 실제 사례의 기여를 기준으로 한다. DB를 사용했다는 이유만으로 DBA를 붙이지 않고, 인덱스, 실행 계획, 제약, 잠금, 이관과 복구를 다룬 사례에 연결한다.
- 자기소개 상단과 하단 원문, 현재 보류된 메인 제목은 명시적 요청 없이 변경하지 않는다. 삭제 요청한 “실패한 뒤의 데이터 상태까지 설계에 포함합니다.” 섹션을 다시 추가하지 않는다.

## 프로젝트별 고정 기준

- Softeer에서는 합성 데이터 파이프라인을 성과로 쓰지 않는다. 전체 행 품질 검증과 SUCCESS 마커, 실제 내용과 설정에 따른 버전 식별, 실패 격리와 재처리, 개인이 수정한 Spark 실행 병목을 구체적으로 설명한다.
- DCBA는 검색과 데이터 이관 및 복구의 선택 이유를 강조한다. B-tree는 최신 문항 순서로 후보를 확인하는 용도이며 본문 검색 인덱스라고 설명하지 않는다. 후보가 부족할 때 전체 검색으로 넘어가는 경로를 함께 설명한다.
- Talky는 관련 주제 3홉 탐색을 기준으로 설명한다. 검색 근거 재현율을 대화 정답률로 바꾸지 않는다. 사용자가 제외한 평가 전송 중단 후 기록 복구 사례를 다시 성과로 추가하지 않는다.
- Talky의 팀 구성은 App 개발 1명 / AI Agent 개발 1명이다. 본인은 AI Agent 개발과 App 외 전 과정을 담당했다. 당시 역할의 표기는 “학술제 AI Agent 담당”으로 하고, 사용자 요청에 따라 팀장과 기획 및 일정 관리 문구는 생략한다. 현재 고도화에서는 웹, Agent와 Memory, 백엔드를 주도한다. 팀 구성과 당시 담당, 현재 고도화 범위를 나눠 표시한다.
- Semo는 4인 팀 해커톤의 수상과 이후 개인 재개발을 구분하고 RAG 챗봇으로 설명한다.
- Semo의 해커톤 팀 구성은 웹 2명 / 백엔드 1명 / AI 1명이며 본인은 AI를 담당했다. 해커톤 당시 RAG 챗봇, 데이터 수집과 정제, ChromaDB 최적화와 이후 웹, 백엔드, AI 전 과정의 개인 고도화를 구분한다.
- 맥락은 Research Agent라는 이름 대신 “맥락”을 사용하고 뉴스, 기업 관계와 관측 시세를 연결해 필요한 대상을 좁히는 제품 목적을 먼저 설명한다.
- 맥락의 대시보드 성능은 사용자 지시에 따라 기존 p95 1.38초와 더 높은 부하에서 얻은 후속 기록 중 느린 1.12초를 비교한 약 19% 단축으로 설명한다. 후속 부하와 공유 호스트 조건이 달랐다는 사실도 남긴다.
- CBT의 제거된 분석 기능과 과거 집계 최적화를 현재 제공하는 AI 채점 성과로 쓰지 않는다.
- 경도 인지 장애 분류 PoC의 딥러닝 프레임워크는 사용자가 확인한 PyTorch다. 초기 정확도와 최종 재현율을 같은 지표의 전후 개선으로 계산하지 않는다.
- 단일 이미지 3D 생성의 SSIM 향상을 전체 3D 품질 향상률로 확대하지 않는다. 무대 공포증 VR의 서버 및 LLM 기여와 Unity 담당자의 수신 변경도 구분한다.

## 반영과 게시

- 현재 요청과 최신 사용자 정정이 이 문서의 기존 기준보다 우선한다.
- 사용자가 하지 말라고 한 경우를 제외하고 승인된 수정은 커밋하고 push한다. 관련 없는 로컬 파일은 포함하지 않는다.
- 테스트, 빌드와 배포 확인은 위 Checks의 사용자 요청 기준을 따른다. 기존 GitHub Actions가 자동 실행되더라도 요청 없이 별도로 실행하거나 결과를 추적하지 않는다.

