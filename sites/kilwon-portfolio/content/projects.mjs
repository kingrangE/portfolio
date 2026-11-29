export const projectEvidenceNotice = '개인 / 팀 프로젝트의 설계와 구현은 GitHub 커밋 기록과 코드를 바탕으로 정리했습니다. 회사 프로젝트는 재직 중 수행한 업무와 구현 경험을 정리했습니다.';

export const dcbaAnimation = {
  subject: '데이터베이스 / 보통',
  question: '인덱스로 조회가 빨라지는 이유는?',
  generate: {
    description: 'Spring Boot가 접수한 요청을 Redis Streams에 보관합니다. FastAPI 워커가 NVIDIA NIM에 문제 생성을 요청하고, 관계형 DB에 문제와 작업 ID를 저장한 뒤 메시지를 완료 처리합니다.',
    early: '요청 접수 / 대기열에 보관',
    middle: 'NVIDIA NIM이 질문과 답안을 생성 중',
    final: 'DB 저장 후 메시지 처리 완료',
  },
  recover: {
    description: 'DB 저장 뒤 완료 확인 전에 중단된 작업을 회수합니다. 같은 작업 ID로 저장된 문제를 찾아, 새 문제를 만들지 않고 완료 처리합니다.',
    early: '저장 완료 / 완료 확인 전 중단',
    middle: '시간 경과 후 회수 / 같은 작업 #07',
    final: '기존 문제 확인 / 추가 생성 없이 완료',
  },
};

export const researchAnimation = {
  name: '맥락',
  label: '지금 살펴볼 테마와 종목 찾기',
  window: '같은 5분 구간의 변화율 비교',
  series: ['테마 평균', '시장 비교 ETF'],
  start: '5분 전',
  end: '비교 시점',
  focus: '살펴볼 테마와 종목',
  context: '관련 뉴스, 연결 근거와 관측 차트',
  replay: '탐색 흐름 다시 보기',
  footnote: '시장 탐색 미리보기 흐름 / 실제 시세가 아닌 설명용 예시',
  description: '같은 5분 구간의 테마 평균 변화율을 시장 비교 ETF와 대조해 살펴볼 테마와 종목을 좁힙니다. 선택한 대상의 관련 뉴스와 종목 연결 근거, 실제 관측 차트로 이어지는 시장 탐색 미리보기입니다.',
};

export const projects = [
  {
    "featured": true,
    "organization": "소프티어 부트캠프",
    "period": "2026.07–08",
    "role": "데이터 품질 검증 로직 구현 / Airflow 기반 데이터 파이프라인 설계 / Spark 최적화",
    "decision": "파일 저장과 품질 검증의 성공을 구분해 SUCCESS 마커가 있는 데이터만 후속 계산에 사용했습니다. 재처리 전에는 이전 성공 상태를 무효화하고, 검증 실패는 원인을 남겨 격리했습니다.",
    "source": "https://app.notion.com/p/40eab4402a3180c6ac08cefc7ea8ee0f",
    "sourceReviewed": "2026-11-17",
    "slug": "softeer",
    "group": "수상",
    "name": "Softeer / NEXT MOVE",
    "subtitle": "뉴욕 택시 운행 데이터(HVFHV)로 리스 업체의 객단가를 높일 교체 차량을 추천하는 대시보드",
    "category": "데이터 엔지니어링",
    "categories": [
      "data"
    ],
    "status": "소프티어 DE 최종 팀프로젝트 / 우수상 수상",
    "summary": "택시 운행 자료로 차량 추천을 계산하는 팀 프로젝트에서 품질 검증과 재처리, 결과 적재를 맡았습니다. 검증을 통과한 데이터만 SUCCESS 마커로 공개하고, Spark에서는 단일 파일 출력이 읽기와 변환까지 직렬화하던 실행 경계를 수정했습니다. 같은 입력과 설정으로 재시도한 적재는 기존 결과 버전을 재사용하도록 했습니다.",
    "tags": [
      "Airflow",
      "Spark",
      "AWS S3 / EMR",
      "PostgreSQL",
      "Great Expectations",
      "멱등성",
      "데이터 품질",
      "파티션과 실행 계획",
      "재처리"
    ],
    "url": null,
    "flow": [
      "원본 수집과 보관",
      "Spark 정제 전 전체 행 검증",
      "건수 대조 후 SUCCESS 발행",
      "추천 결과와 입력 이력 저장",
      "실패 격리와 월별 재처리"
    ],
    "sections": [
      {
        "id": "quality",
        "title": "검증된 데이터만 추천 계산에 사용",
        "tags": [
          "데이터 파이프라인",
          "품질 검증",
          "재처리",
          "Great Expectations",
          "데이터 품질",
          "Reconciliation"
        ],
        "lead": "**Spark / Great Expectations**에서 전체 행을 검사하고, 통과한 입력에만 **SUCCESS 마커**를 발행했습니다.",
        "situation": "운행 기록과 차량 정보가 파일로 저장됐어도, 누락되거나 잘못 연결된 값이 추천 계산에 들어갈 수 있었습니다.",
        "task": "파일 저장 완료와 데이터 검증 통과를 구분하고, 후속 작업이 검증된 입력만 읽도록 했습니다.",
        "actionTitle": "선택과 구현",
        "action": [
          "대용량 레코드 검사는 **Spark 안에서 전체 행을 대상으로** 수행했습니다. Airflow는 스키마와 건수 대조 결과를 확인하도록 책임을 나눴습니다.",
          "재처리 전에는 이전 SUCCESS 마커를 무효화하고, 검증을 통과한 뒤 다시 발행했습니다. 실패한 입력은 격리해 이전의 성공 상태가 새 데이터에 적용되지 않게 했습니다.",
          "추천 계산은 데이터 파일과 완료 표식이 함께 있는 입력만 사용하게 했습니다."
        ],
        "result": [
          "파일이 있다는 이유만으로 **검증하지 않은 데이터가 후속 계산에 사용되는 경로를 차단**했습니다.",
          "팀은 차량 교체 추천 대시보드를 구현했고 **우수 소프티어**로 선정됐습니다."
        ],
        "fields": [
          "data"
        ],
        "problemTypes": [
          "design",
          "quality"
        ],
        "caseGroup": "design",
        "note": "품질 검증과 후속 사용 통제는 개인 기여이며, 대시보드와 수상은 팀 성과입니다.",
        "aliases": [
          "context",
          "architecture",
          "overview",
          "scope",
          "recommendation-policy",
          "synthetic-allocation",
          "synthetic-state",
          "synthetic-constraints",
          "synthetic-memory",
          "context-title"
        ]
      },
      {
        "id": "idempotency",
        "title": "같은 입력의 재시도에는 기존 적재 결과 재사용",
        "tags": [
          "멱등성",
          "PostgreSQL",
          "데이터 계보"
        ],
        "lead": "경로가 같아도 내용이 달라질 수 있어, **파일 내용과 계산 설정의 해시**로 결과 버전을 구분했습니다.",
        "situation": "DB에 추천 결과를 저장한 직후 작업이 실패하면, 재시도로 같은 결과가 새 버전으로 다시 적재될 수 있었습니다.",
        "task": "같은 작업의 반복과 입력이 바뀐 새 계산을 구분하도록 했습니다.",
        "actionTitle": "선택과 구현",
        "action": [
          "지역과 월, 입력 파일의 실제 내용, 알고리즘 버전과 계산 상수로 **SHA-256 지문**을 만들었습니다. 파일 경로만 같은 경우를 동일 입력으로 보지 않았습니다.",
          "같은 지역과 월의 적재는 **DB 잠금**으로 순서를 정하고, 결과와 입력 이력을 하나의 트랜잭션으로 저장했습니다.",
          "지문이 같은 성공 결과가 있으면 해당 버전을 재사용하고, 내용이나 설정이 달라졌을 때만 새 버전을 만들었습니다."
        ],
        "result": [
          "**DB 저장 직후 실패한 작업도 기존 결과 버전을 재사용**하도록 했습니다.",
          "같은 경로의 입력 내용이나 계산 설정이 달라지면 별도 결과로 구분합니다."
        ],
        "aliases": [
          "retrospective"
        ],
        "fields": [
          "data",
          "dba"
        ],
        "problemTypes": [
          "quality",
          "recovery"
        ],
        "caseGroup": "design"
      },
      {
        "id": "spark-execution",
        "title": "단일 파일 출력 때문에 사라진 Spark 병렬성 복원",
        "lead": "**쓰기 직전에 셔플 경계를 추가**해, 읽기와 변환까지 한 태스크에 묶이던 실행 계획을 바꿨습니다.",
        "situation": "후속 작업에 전달할 파일을 하나로 만들려던 설정이 앞선 읽기와 변환까지 직렬로 실행하게 했습니다.",
        "task": "출력 파일은 하나로 유지하면서 그 이전 처리의 병렬성을 되살렸습니다.",
        "actionTitle": "선택과 구현",
        "action": [
          "Spark 실행 흐름을 확인해, 셔플 없이 파티션을 하나로 줄이는 설정이 상류 연산까지 단일 태스크로 묶는 지점을 찾았습니다.",
          "최종 출력 직전에 **재파티셔닝으로 셔플을 발생**시켰습니다. 읽기와 변환은 여러 태스크에서 처리하고, 마지막 쓰기만 하나로 모았습니다."
        ],
        "result": [
          "**단일 파일 출력 계약을 유지하면서 읽기와 변환의 병렬 실행을 복원**했습니다."
        ],
        "fields": [
          "data"
        ],
        "problemTypes": [
          "performance",
          "design"
        ],
        "version": "단일 파일 Silver 출력 당시의 개인 최적화",
        "note": "단일 파일 Silver 출력 당시의 개인 최적화입니다. 전후 처리 시간은 측정하지 않았습니다.",
        "tags": [
          "Spark",
          "실행 계획",
          "파티션",
          "병렬 처리"
        ],
        "aliases": [
          "performance"
        ],
        "caseGroup": "troubleshooting"
      },
      {
        "id": "monthly-reprocessing",
        "title": "중단된 수집 작업에서 완료된 입력만 다시 처리",
        "tags": [
          "Airflow",
          "장애 복구",
          "운영 안정성",
          "재처리",
          "데이터 계보",
          "파티션"
        ],
        "lead": "**완료 표식으로 수집본을 선택**하고, 재시도로 복구할 오류와 입력을 고쳐야 할 오류를 나눴습니다.",
        "situation": "가장 최근에 생성된 경로가 아직 작성 중이거나, Lambda 호출은 성공했지만 함수 내부에서 처리가 실패할 수 있었습니다.",
        "task": "실행 시각이나 호출 성공만으로 데이터 준비를 판단하지 않고, 필요한 월을 안전하게 재처리하도록 했습니다.",
        "actionTitle": "선택과 구현",
        "action": [
          "지역과 월별로 완료 표식을 확인해 사용할 수집본을 골랐습니다. 작성 중인 최신 경로를 곧바로 후속 입력으로 사용하지 않았습니다.",
          "Lambda의 전송 결과와 함수 실행 오류를 함께 확인했습니다. 일시적인 네트워크 실패는 재시도하고, 형식이 틀린 입력은 원인을 남겨 중단했습니다.",
          "다시 처리할 지역과 월을 지정하고, 검증을 통과한 결과만 후속 계산에 전달했습니다."
        ],
        "result": [
          "미완료 수집본을 건너뛰고 **필요한 월의 완료 데이터만 재처리**하도록 했습니다.",
          "반복 호출로 해결되지 않는 입력 오류는 자동 재시도와 구분합니다."
        ],
        "fields": [
          "data"
        ],
        "problemTypes": [
          "recovery",
          "quality"
        ],
        "caseGroup": "troubleshooting",
        "aliases": [
          "recovery",
          "recovery-title"
        ]
      }
    ],
    "evidence": [
      "https://github.com/softeerbootcamp-8th/DE_team1-TheOne/pull/1113",
      "https://github.com/softeerbootcamp-8th/DE_team1-TheOne/pull/976",
      "https://github.com/softeerbootcamp-8th/DE_team1-TheOne/pull/1061",
      "https://github.com/softeerbootcamp-8th/DE_team1-TheOne/commit/f5cc6491687c0a0eedb7bf1849c3fbb0a0fb3b32",
      "https://github.com/softeerbootcamp-8th/DE_team1-TheOne/commit/5d9976e989b6fd64a57bb8102c07a6db2ba68781",
      "https://github.com/softeerbootcamp-8th/DE_team1-TheOne/commit/9e528c16bf73885848180980fc4dc2ee85d96c37",
      "https://github.com/softeerbootcamp-8th/DE_team1-TheOne/commit/2d8375cb6a6f3d748002380596a6c5b1ddc768dc"
    ],
    "highlights": [
      "검증 전 자료가 차량 추천에 쓰이지 않도록 **Spark와 Great Expectations**로 전체 운행 기록의 결측값, 자료형과 값 범위를 검사했습니다. 통과한 자료에만 **SUCCESS 마커**를 발행하고 재처리 전에는 이전 마커를 지웠습니다.",
      "**Spark**의 단일 파일 출력 설정이 읽기와 변환까지 직렬화하는 원인을 찾아, 쓰기 직전에 **셔플 경계**를 추가했습니다. 읽기와 변환은 병렬로 수행하고 최종 출력만 한 파일로 합치도록 바꿨습니다."
    ],
    "projectContext": "소프티어 DE 최종 팀프로젝트 / 우수상 수상",
    "stack": [
      "Python",
      "Spark",
      "Airflow",
      "Great Expectations",
      "PostgreSQL"
    ]
  },
  {
    "featured": true,
    "organization": "개인 프로젝트",
    "period": "2026.01부터 개발 / 2026.11 검색과 데이터 전환 개선",
    "role": "Spring Boot 기반 웹 서버 구축 / Fast API 기반 LLM 서버 구축 / 최적화 등 전 과정",
    "decision": "화면에 필요한 건수와 DB가 실제로 읽는 행 수를 대조했습니다. 검색은 최신순 탐색과 본문 인덱스를 입력 조건에 따라 사용하고, 복습은 문항을 고른 뒤 상세를 읽으며, 알림은 마지막 완료 시각과 작업 ID부터 이어 읽도록 했습니다. DB 전환은 내용 해시와 다음 ID를 검증하고, 전환 후 받은 쓰기도 보존해 복구하도록 했습니다.",
    "source": "https://app.notion.com/p/3ceab4402a3180cda440f055bbdcefc8",
    "sourceReviewed": "2026-11-21",
    "slug": "dcba",
    "group": "개인 프로젝트",
    "name": "DCBA",
    "subtitle": "실무 상황을 담은 문제로 CS 지식의 활용법을 익히는 학습 플랫폼",
    "category": "백엔드 / LLM 서비스 / PostgreSQL 최적화",
    "categories": [
      "backend",
      "llm",
      "data"
    ],
    "status": "개인 프로젝트",
    "summary": "6개 CS 과목과 3단계 난이도의 문제를 생성하고 검색해 복습하는 개인 프로젝트입니다. B-tree와 GIN을 조합한 검색으로 합성 혼합 부하에서 MariaDB 대비 PostgreSQL의 검색 p95를 약 89.9% 줄였습니다. 이후 격리 환경에서 복습 문항을 먼저 고른 뒤 상세를 읽도록 바꿔 표시 문항 복습의 SQL 실행 시간을 약 86.7% 줄이고, 알림 커서 조회의 인덱스 스캔을 10,021행에서 21행으로 줄였습니다. 후속 최적화는 로컬 구현과 격리 검증 결과이며, DB 전환과 변경 데이터의 역이관 복구도 구현했습니다.",
    "tags": [
      "Java",
      "Spring Boot",
      "PostgreSQL",
      "MariaDB",
      "pg_trgm",
      "Redis Streams",
      "트랜잭션",
      "데이터 이관",
      "멱등성",
      "FastAPI",
      "NVIDIA NIM",
      "ChromaDB",
      "Prometheus",
      "Docker",
      "GitHub Actions"
    ],
    "url": "https://github.com/kingrangE/DCBA",
    "serviceUrl": "https://54.117.6.194",
    "flow": [
      "CS 문제 생성 요청",
      "Redis Streams에 작업 보관",
      "NVIDIA NIM으로 생성",
      "문제와 완료 작업을 DB에 함께 저장",
      "검색과 저장 문제 복습"
    ],
    "sections": [
      {
        "id": "schema-order",
        "title": "DB 전환 후 바뀐 데이터까지 보존하는 복구",
        "tags": [
          "PostgreSQL",
          "MariaDB",
          "데이터 정합성",
          "역이관",
          "트랜잭션"
        ],
        "lead": "**행 수, 내용 해시, 다음 ID를 검증**하고, 새 DB가 쓰기를 받았는지에 따라 복구 경로를 나눴습니다.",
        "situation": "MariaDB에서 PostgreSQL로 옮긴 뒤 이전 백업을 그대로 열면, 전환 이후 추가하거나 삭제한 데이터가 사라질 수 있었습니다.",
        "task": "문항과 계정, 저장과 차단 관계를 유지하고 전환 이후의 변경도 되돌릴 수 있도록 했습니다.",
        "actionTitle": "선택과 구현",
        "action": [
          "쓰기를 중단하고 빈 대상 DB에 복사한 뒤 **SHA-256 해시와 다음 ID**를 대조했습니다. 검증 결과와 이관 완료 표시는 데이터와 같은 트랜잭션에 기록했습니다.",
          "계정의 대소문자와 악센트 비교는 **ICU collation과 유일성 제약**으로 맞췄습니다. 문자 비교 차이로 계정이 충돌하면 복사 전체를 롤백합니다.",
          "새 DB가 쓰기를 받기 전에는 기존 MariaDB를 다시 열고, 쓰기를 받은 뒤에는 **현재 PostgreSQL 데이터를 빈 MariaDB로 역이관**하도록 했습니다."
        ],
        "result": [
          "격리 리허설에서 **300개 문항과 관련 데이터**를 옮긴 뒤 로그인, 검색, 복습, 삭제 동작을 확인했습니다.",
          "추가와 삭제 후 역이관한 **7개 테이블의 내용 해시와 ID 증가**를 대조했습니다."
        ],
        "fields": [
          "data",
          "backend",
          "cicd",
          "dba"
        ],
        "problemTypes": [
          "quality",
          "recovery",
          "operations"
        ],
        "note": "초기 이관과 역이관의 격리 리허설 결과입니다. 이후 에이전트 출제 이력도 양방향 복사 검증 대상에 포함했습니다.",
        "aliases": [
          "concurrent-preferences",
          "delivery-artifact"
        ],
        "caseGroup": "design"
      },
      {
        "id": "generation-recovery",
        "title": "다시 전달된 생성 작업과 검색 색인의 복구",
        "tags": [
          "Redis Streams",
          "장애 복구",
          "멱등성",
          "ChromaDB",
          "데이터 정합성",
          "LLM"
        ],
        "lead": "**문항과 완료 이력을 함께 저장**해 재전달을 판별하고, 중복 검사 색인은 원본 DB를 기준으로 복구했습니다.",
        "situation": "문항 저장 후 큐에 완료 확인을 보내기 전에 멈추면 같은 작업을 다시 받습니다. DB와 벡터 색인의 반영 시점도 달랐습니다.",
        "task": "재전달로 문항을 중복 생성하거나, 관리자가 삭제한 문항을 되살리지 않도록 했습니다.",
        "actionTitle": "선택과 구현",
        "action": [
          "**Redis Streams 작업 ID**에 대한 완료 이력과 문항을 같은 DB 트랜잭션에 저장했습니다. 재전달 시에는 기존 결과를 사용하고, 문항이 삭제됐어도 완료 이력으로 재생성을 막았습니다.",
          "같은 작업을 여러 워커가 처리하지 않도록 **DB 잠금**으로 실행을 조정했습니다.",
          "중복 검사에 쓰는 **ChromaDB**는 원본 DB에서 다시 만들 수 있는 색인으로 취급했습니다. 누락된 반영과 관리자 삭제를 원본과 완료 기록으로 대조해 복구합니다."
        ],
        "result": [
          "두 DB 세션에 같은 작업을 전달한 격리 검사에서 **문항 한 건만 저장**됐습니다.",
          "문항 저장, 큐 완료 확인과 벡터 반영 사이에 중단돼도 **원본 기록으로 후속 처리를 이어갈 수 있게** 했습니다."
        ],
        "note": "ChromaDB 반영은 중복 검사 활성화 시 적용됩니다.",
        "fields": [
          "backend",
          "dba",
          "llm"
        ],
        "problemTypes": [
          "recovery",
          "quality"
        ],
        "caseGroup": "design",
        "aliases": [
          "dedup-index",
          "dedup-index-title"
        ]
      },
      {
        "id": "retry-policy",
        "title": "거절된 문항을 다음 출제의 참고 자료로 전달",
        "tags": [
          "LLM",
          "오류 처리",
          "입력 검증"
        ],
        "lead": "과목과 난이도만 다시 보내는 대신, **거절된 질문과 가장 유사한 기존 문항**을 다음 생성 입력에 넣었습니다.",
        "situation": "중복 문항을 거절한 뒤 같은 조건으로 다시 출제하면, 모델이 비슷한 질문을 반복해서 만들 수 있었습니다.",
        "task": "재시도에 거절 이유를 반영하고, 통신 실패와 내용 중복을 다르게 처리했습니다.",
        "actionTitle": "선택과 구현",
        "action": [
          "중복으로 거절한 질문과 가장 유사한 기존 문항을 다음 출제의 참고 자료로 전달해, 이미 나온 내용을 피할 근거를 제공했습니다.",
          "연결 오류처럼 일시적인 연결 실패와 문항의 중복 또는 형식 오류를 구분해 재시도 조건을 정했습니다."
        ],
        "result": [
          "재출제에 **직전 거절 사유가 반영되는 흐름**을 구현했습니다."
        ],
        "fields": [
          "llm",
          "backend"
        ],
        "problemTypes": [
          "recovery",
          "design"
        ],
        "caseGroup": "design",
        "aliases": [
          "architecture",
          "architecture-title",
          "session-security",
          "generation-health",
          "review-feedback",
          "review-feedback-title"
        ]
      },
      {
        "id": "cursor-reads",
        "title": "검색 결과가 많을수록 느려지는 문제",
        "tags": [
          "PostgreSQL",
          "pg_trgm",
          "B-tree",
          "실행 계획",
          "혼합 부하",
          "복합 인덱스",
          "마이그레이션"
        ],
        "lead": "**최신 문항부터 확인하고 부족할 때 검색 범위를 넓혀**, 분야 / 난이도 검색 **p95를 약 89.9% 단축**했습니다.",
        "situation": "‘교착 상태’처럼 여러 문항에 등장하는 단어를 검색하면, 한 페이지를 보여주려고 수천 개의 본문을 읽고 정렬했습니다.",
        "task": "최신 문항을 빠르게 보여주면서도 오래된 검색 결과를 놓치지 않도록 했습니다.",
        "actionTitle": "선택과 구현",
        "action": [
          "**B-tree를 최신 문항 순서로 탐색**해 최대 128건의 후보에서 화면 9건과 다음 페이지 확인용 1건을 찾으면 반환했습니다. 부족하면 커서와 사용자 필터를 유지한 채 전체 범위를 검색합니다.",
          "분야만 선택한 목록에는 분야와 문항 ID 순서의 인덱스를 추가했습니다. 필터와 정렬 조건을 맞춰 불필요한 행 탐색을 줄였습니다.",
          "모든 검색에서 GIN을 강제하지 않았습니다. 오래된 문항에 결과가 몰린 별도 SQL 실험에서는 강제 사용 시 **약 1.80ms → 46.73ms**로 느려져, 조건에 따라 GIN이나 ID 인덱스를 선택하도록 유지했습니다."
        ],
        "result": [
          "분야 / 난이도 검색 p95 **111.98ms → 11.30ms**, **약 89.9% 단축**했습니다.",
          "목록 p99 **85.72ms → 15.37ms**, **약 82.1% 단축**했습니다.",
          "별도 PostgreSQL 실행 계획에서 본문 조회가 **9,860행 → 38행**으로 줄었습니다."
        ],
        "fields": [
          "backend",
          "dba"
        ],
        "problemTypes": [
          "performance",
          "design"
        ],
        "note": "문항 5만 건, 저장 5천 건, 차단 500건의 합성 데이터에 읽기 95% / 쓰기 5%, 초당 75건을 적용한 개발 실험입니다. 3초 워밍업 / 8초 측정을 3회 반복한 중앙값이며, 계정 비교 설정 변경 전의 MariaDB / PostgreSQL 비교입니다. 낮은 부하의 일부 조회와 쓰기는 PostgreSQL이 더 느렸습니다. 분야 인덱스와 GIN 선택의 후속 진단은 로컬 구현 / 격리 SQL 실험이며 운영 API 수치와 구분합니다.",
        "caseGroup": "troubleshooting",
        "aliases": [
          "subject-index",
          "subject-index-title"
        ]
      },
      {
        "id": "review-query",
        "title": "3문항을 보여주려고 수만 건의 상세를 읽는 복습",
        "tags": [
          "PostgreSQL",
          "부분 인덱스",
          "조인 최적화",
          "실행 계획"
        ],
        "version": "후속 최적화 / 로컬 구현 / 격리 검증",
        "lead": "**문항 ID를 먼저 고르고 상세를 결합**해, 표시 문항 복습 SQL 시간을 **약 86.7% 단축**했습니다.",
        "situation": "복습 화면은 최대 3문항을 보여주지만, 기존 쿼리는 후보 전체의 본문, 정답과 채점 기준을 결합한 뒤 문항을 골랐습니다.",
        "task": "기존 문항 선택 결과와 순서를 유지하면서 상세 조회 범위를 줄였습니다.",
        "actionTitle": "선택과 구현",
        "action": [
          "시드와 차단, 분야, 난이도 조건으로 **ID 최대 3개를 먼저 선택**하고, 선택한 문항에만 본문과 정답을 결합했습니다.",
          "다시 풀기로 표시한 행만 포함하는 **부분 인덱스**를 추가했습니다. 후보 탐색과 상세 결합이 각각 다른 비용이므로 두 변경을 함께 적용했습니다."
        ],
        "result": [
          "표시 문항 복습 SQL **3.105ms → 0.412ms**, **약 86.7% 단축**했습니다.",
          "일반 복습 SQL **63.855ms → 30.507ms**, **약 52.2% 단축**했습니다.",
          "필터와 시드 등 **324개 조건 조합**에서 결과 ID, 순서, 상세가 일치했습니다."
        ],
        "note": "로컬 구현 후 PostgreSQL 17.11의 합성 문항 5만 건, 저장 3만 건에서 5회 실행한 SQL 시간의 중앙값입니다. 운영 API 지연을 측정한 결과는 아닙니다.",
        "fields": [
          "backend",
          "dba"
        ],
        "problemTypes": [
          "performance",
          "design"
        ],
        "caseGroup": "troubleshooting",
        "aliases": []
      },
      {
        "id": "notification-cursor",
        "title": "알림 페이지를 넘길 때 이전 목록을 다시 읽는 문제",
        "tags": [
          "PostgreSQL",
          "복합 커서",
          "페이지네이션",
          "실행 계획"
        ],
        "version": "후속 최적화 / 로컬 구현 / 격리 검증",
        "lead": "**완료 시각과 작업 ID를 한 쌍으로 비교**해, 깊은 페이지의 인덱스 스캔을 **10,021행 → 21행**으로 줄였습니다.",
        "situation": "알림 20건을 보여줄 때도 페이지가 깊어질수록 앞선 알림을 읽고 버리는 비용이 커졌습니다.",
        "task": "새 알림이 끼어들어도 중복 없이 이어 읽고, 지나온 행의 재탐색을 줄였습니다.",
        "actionTitle": "선택과 구현",
        "action": [
          "OFFSET과 시각, ID를 OR로 비교하는 방식은 앞선 1만 건을 읽어 채택하지 않았습니다. PostgreSQL에서는 **시각, ID의 튜플 비교**로 복합 인덱스의 시작 위치를 지정했습니다.",
          "완료 시각이 같으면 작업 ID로 순서를 정하고, 새 알림 삽입과 마이크로초 경계를 대조했습니다. MariaDB 호환 경로와 기존 페이지 번호 API도 유지했습니다."
        ],
        "result": [
          "깊은 페이지의 인덱스 스캔 **10,021행 → 21행**, 버퍼 접근 **216회 → 4회**로 줄었습니다.",
          "격리 검사에서 **페이지 사이 새 알림이 들어와도 중복되지 않는지** 확인했습니다."
        ],
        "note": "로컬 구현 후 합성 알림 6만 행으로 비교한 실행 계획입니다. 21행 중 1행은 다음 페이지 확인용이며, API 응답 시간 개선율은 아닙니다.",
        "fields": [
          "backend",
          "dba"
        ],
        "problemTypes": [
          "performance",
          "quality",
          "design"
        ],
        "caseGroup": "troubleshooting",
        "aliases": []
      }
    ],
    "evidence": [
      "https://github.com/kingrangE/DCBA/blob/0b68b338733430b7b5c2498c28e0729fc49e4833/docs/postgresql-cutover.md",
      "https://github.com/kingrangE/DCBA/blob/0b68b338733430b7b5c2498c28e0729fc49e4833/docs/postgresql-benchmark.md",
      "https://github.com/kingrangE/DCBA/blob/0b68b338733430b7b5c2498c28e0729fc49e4833/docs/postgresql-evidence/ordered-results.jsonl",
      "https://github.com/kingrangE/DCBA/blob/0b68b338733430b7b5c2498c28e0729fc49e4833/docs/postgresql-evidence/ordered-pg-plans.json",
      "https://github.com/kingrangE/DCBA/blob/0b68b338733430b7b5c2498c28e0729fc49e4833/docs/postgresql-evidence/ordered-maria-plans.json",
      "https://github.com/kingrangE/DCBA/blob/0b68b338733430b7b5c2498c28e0729fc49e4833/DCBA/src/main/java/kingrangE/DCBA/service/OrderedPostgresSearch.java",
      "https://github.com/kingrangE/DCBA/commit/13a7207f3489d8f4df983d37cdc0554b07df8b3d",
      "https://github.com/kingrangE/DCBA/commit/0b044f0e69b4f04dbf6bfbf17232370d159a4807",
      "https://github.com/kingrangE/DCBA/commit/3cdf62b87493181a7ea263a5bdb75ca48fc0c285",
      "https://github.com/kingrangE/DCBA/commit/aa423dc90158890f3178d89c59274c65a2a3e7cb",
      "https://github.com/kingrangE/DCBA/commit/939130a3e026d6d8604bd452b1e8f926241d2038",
      "https://github.com/kingrangE/DCBA/commit/c94dd9896264242c62aa697d63f3865d38a47e06",
      "https://github.com/kingrangE/DCBA/commit/6d2fab8508ce87707ce5f255f2eb15a727ef564d",
      "https://app.notion.com/p/41fab4402a31815eb5d3f93498b03f0b",
      "https://github.com/kingrangE/DCBA/issues/64",
      "https://github.com/kingrangE/DCBA/issues/65",
      "https://github.com/kingrangE/DCBA/issues/66",
      "https://github.com/kingrangE/DCBA/issues/67"
    ],
    "highlights": [
      "검색 결과가 많은 단어는 한 페이지를 보여주려고 수천 개의 본문을 읽었습니다. **PostgreSQL의 B-tree로 최신 문항부터 찾고 부족하면 전체 검색**하도록 바꿔 검색 p95를 **약 89.9% 단축**했습니다(111.98ms → 11.30ms, 합성 5만 문항, 초당 75건의 MariaDB 대비 실험).",
      "DB 전환 뒤 예전 백업으로 돌아가면 새로 추가하거나 삭제한 내용이 사라집니다. **내용 해시, 다음 ID와 계정 비교 규칙을 검증**하고, 전환 후 변경분도 별도의 MariaDB로 되옮겨 복구하도록 설계했습니다."
    ],
    "projectContext": "개인 프로젝트",
    "stack": [
      "Java",
      "Python",
      "Spring Boot",
      "FastAPI",
      "PostgreSQL",
      "Redis"
    ]
  },
  {
    "featured": true,
    "organization": "학술제 2위",
    "period": "2025.06 / 이후 개인 고도화",
    "role": "AI Agent 개발 / 팀장(기획, 일정 관리) / Memory 설계 및 구현 / 백엔드 / 이후 웹과 Agent 고도화 주도",
    "decision": "음성 전사를 기다릴 때는 해당 요청의 상태만 읽고, 유휴 화면은 상세 조회 간격을 늘렸습니다. 작업 큐는 새 작업이 저장되면 워커를 깨우되 주기적인 재확인도 남겼습니다. 기억 검색은 3단계 관계 탐색을 유지하면서 같은 주제로 이어지는 경로를 먼저 묶고, 대화 이력은 필터와 정렬에 맞춘 인덱스로 읽도록 했습니다.",
    "source": "https://app.notion.com/p/40dab4402a3180ec9963de3f530e48a0",
    "sourceReviewed": "2026-11-17",
    "slug": "talky",
    "group": "수상",
    "name": "Talky",
    "subtitle": "사용자 대화를 기억하며 사용자 맞춤형 회화를 이어가는 영어 회화 학습 AI Agent",
    "category": "대화 Agent",
    "categories": [
      "llm",
      "product"
    ],
    "status": "2인 팀 / 개인 고도화",
    "summary": "이전 대화를 기억하며 영어 회화와 표현 교정을 제공하는 Agent입니다. 같은 개발 평가 60문항에서 답변에 필요한 과거 발화의 검색 재현율을 4.4%에서 70.8%로 높였습니다. 후속 로컬 개선에서는 유휴 화면의 반복 조회와 빈 작업 큐의 DB 확인을 줄이고, 대화 이력과 기억 검색의 실행 계획을 개선했습니다. 새 성능 수치는 격리 환경의 SQL과 그래프 접근량을 측정한 결과입니다.",
    "tags": [
      "PostgreSQL",
      "Transactional Outbox",
      "Neo4j",
      "GraphRAG",
      "LangGraph",
      "STT / TTS",
      "LLM-as-a-Judge",
      "Langfuse",
      "동시성 제어",
      "검색 평가"
    ],
    "url": "https://github.com/kingrangE/Talky",
    "serviceUrl": "https://54-180-127-236.sslip.io/",
    "flow": [
      "음성 입력 / STT",
      "기억 검색",
      "대화 Agent",
      "음성 응답 / TTS"
    ],
    "sections": [
      {
        "id": "graph-outbox",
        "title": "대화 저장과 검색용 기억의 동기화",
        "tags": [
          "PostgreSQL",
          "Transactional Outbox",
          "Neo4j",
          "멱등 처리",
          "Tombstone",
          "트랜잭션 잠금",
          "정합성"
        ],
        "lead": "**Transactional Outbox와 삭제 표식**으로, 그래프 장애와 늦은 재전송이 대화 기록을 바꾸지 않게 했습니다.",
        "situation": "PostgreSQL에 대화를 저장한 뒤 Neo4j 반영이 실패하면 기억이 빠지고, 삭제 직전에 출발한 쓰기가 늦게 도착하면 지운 기억이 되살아날 수 있었습니다.",
        "task": "원본 저장을 외부 DB의 대기에서 분리하면서, 대화 순서와 삭제 상태를 유지했습니다.",
        "actionTitle": "선택과 구현",
        "action": [
          "원문과 **그래프 반영 작업을 같은 PostgreSQL 트랜잭션에 저장**했습니다. 여러 워커는 서로 다른 대화를 나눠 처리하되, 같은 대화 안에서는 앞선 이벤트가 끝나야 다음 이벤트를 가져옵니다.",
          "재전송에도 원본 메시지 ID와 시각을 재사용하고, 이벤트별 완료 표식으로 주제 가중치가 두 번 증가하지 않게 했습니다.",
          "Neo4j의 대화별 제어 노드에 **삭제 표식**을 남겼습니다. 쓰기와 삭제가 같은 노드를 잠그게 해 늦은 쓰기를 거절하고, 네트워크 대기 중 PostgreSQL의 대화 행을 잠그던 방식은 제거했습니다."
        ],
        "result": [
          "DB 통합 검사에서 **복수 워커의 대화 순서 유지와 재전송 시 중복 집계 방지**를 확인했습니다.",
          "실제 Neo4j에서 삭제 후 쓰기를 다시 실행해도 **대화가 재생성되지 않는지** 검증했습니다."
        ],
        "note": "비동기 동기화이므로 최근 기억의 반영은 지연될 수 있습니다. 삭제 표식을 보존하고 삭제된 대화 ID는 다시 사용하지 않는 조건입니다.",
        "version": "개인 고도화 / 로컬 PostgreSQL / Neo4j 검증",
        "fields": [
          "data",
          "backend",
          "rag",
          "dba"
        ],
        "problemTypes": [
          "quality",
          "recovery",
          "design",
          "performance"
        ],
        "caseGroup": "design",
        "aliases": [
          "graph-delete-fence",
          "graph-delete-fence-title"
        ]
      },
      {
        "id": "durable-execution",
        "title": "중단된 대화를 다른 워커에 넘기는 기준",
        "tags": [
          "PostgreSQL",
          "영속 큐",
          "Lease",
          "동시성 제어"
        ],
        "lead": "**요청 ID로 재접수를 식별하고 시도 번호로 저장 권한을 구분**해, 이전 워커의 늦은 결과를 차단했습니다.",
        "situation": "화면 연결이 끊겨도 서버에서는 생성이 진행될 수 있습니다. 작업을 다른 워커에 넘긴 뒤 이전 워커가 돌아오면 새 결과를 덮어쓸 수 있었습니다.",
        "task": "접수, 실행, 저장의 기준을 분리해 중단된 작업을 이어받도록 했습니다.",
        "actionTitle": "선택과 구현",
        "action": [
          "같은 요청 ID에는 사용자, 대화, 입력 해시를 대조해 기존 작업을 반환했습니다. 같은 ID로 입력을 바꾸는 요청은 거절합니다.",
          "**SKIP LOCKED**로 작업을 나눠 가져가고, 임대가 만료돼 인계할 때 시도 번호를 올렸습니다. 결과 저장과 완료 처리는 현재 시도 번호에만 허용했습니다.",
          "텍스트와 그래프 반영 작업을 음성 합성 전에 커밋했습니다. 저장 이후 재시도는 기존 결과를 재사용하며, 사용자별 미완료 작업 한도도 접수 잠금 안에서 판단했습니다."
        ],
        "result": [
          "DB 통합 검사에서 **인계 전 워커의 뒤늦은 저장이 거절**되는지 확인했습니다.",
          "현재 시도를 반복 실행해도 **발화, 응답 2개와 그래프 반영 작업 1개**만 남았습니다."
        ],
        "note": "저장 결과의 중복 방지에 대한 검증입니다. 모델 응답을 저장하기 전에 워커가 종료되면 모델 호출 자체는 다시 수행될 수 있습니다.",
        "version": "개인 고도화 / 로컬 DB 검증",
        "fields": [
          "backend",
          "data"
        ],
        "problemTypes": [
          "recovery",
          "quality",
          "design"
        ],
        "caseGroup": "design",
        "aliases": [
          "worker-notifications",
          "worker-notifications-title",
          "runtime-budget",
          "runtime-budget-title",
          "voice-output"
        ]
      },
      {
        "id": "learning-evidence",
        "caseGroup": "design",
        "title": "힌트 사용과 실제 답변으로 다음 수업 난이도 결정",
        "lead": "**발화에 실제로 있는 근거만 인정**하고, 도움 없이 해낸 답변과 힌트를 쓴 답변을 구분해 난이도를 정했습니다.",
        "situation": "모델의 성공 판정만으로 수업을 올리면, 말하지 않은 주문 조건을 추측하거나 힌트에 의존한 답변을 독립 수행으로 볼 수 있었습니다.",
        "task": "회화의 의미 판단은 LLM에 맡기되, 학습 완료와 다음 난이도는 검증된 기록으로 결정했습니다.",
        "action": [
          "**Pydantic 구조화 응답**으로 행동과 근거를 받고, 근거 문구가 실제 전사문에 있는지 서버에서 대조했습니다. 카페 수업에서는 질문한 사이즈, 포장 선택만 인정하고 누락된 선택은 추측하지 않도록 했습니다.",
          "제출 시점의 힌트 사용 기록을 결과에 반영했습니다. 최근 수행에서 서로 다른 두 장면을 도움 없이 완료했는지, 같은 행동을 반복해서 놓쳤는지에 따라 **도움 / 기본 / 도전 난이도**를 정합니다.",
          "수업을 시작하면 질문과 난이도 정의를 저장해, 진행 도중 추천이나 카탈로그가 바뀌어도 열린 수업의 조건이 달라지지 않게 했습니다."
        ],
        "result": [
          "다음 수업의 난이도와 추천 이유를 **실제 수행과 힌트 기록에 연결**했습니다.",
          "말하지 않은 조건이 학습 완료로 인정되거나, 진행 중 평가 조건이 바뀌는 경로를 제한했습니다."
        ],
        "version": "개인 고도화 / 회화 학습 2단계",
        "tags": [
          "LLM",
          "구조화 응답",
          "개인화 학습"
        ],
        "fields": [
          "llm",
          "agent",
          "backend"
        ],
        "problemTypes": [
          "design",
          "quality",
          "evaluation"
        ],
        "actionTitle": "선택과 구현",
        "aliases": [
          "speech-language-recheck",
          "speech-language-recheck-title",
          "coaching-context",
          "coaching-context-title",
          "coaching-policy"
        ]
      },
      {
        "id": "retrieval-performance",
        "title": "이전 대화가 검색에서 빠지는 문제",
        "tags": [
          "GraphRAG",
          "Neo4j",
          "검색 재현율",
          "중복 제거",
          "Cypher",
          "통합 검사",
          "실행 계획",
          "경로 집계",
          "검색 비교 실험",
          "PostgreSQL",
          "기술 선택"
        ],
        "lead": "**원문 검색, 중복 제거, 관련도 정렬**을 적용해, 필요한 과거 발화의 검색 재현율을 **기존의 약 16배**로 높였습니다.",
        "situation": "Neo4j에서 관련 주제를 3단계까지 탐색해도, 시작 주제 이름이 다르면 검색이 시작되지 않았습니다. 여러 경로가 같은 메시지를 반복 반환하기도 했습니다.",
        "task": "질문과 관련된 서로 다른 과거 발화를 확보하고, 검색, 입력 전달, 답변 품질을 나눠 살폈습니다.",
        "actionTitle": "선택과 구현",
        "action": [
          "**Neo4j GraphRAG에 질문 원문의 단어 검색을 추가**했습니다. 조사, 질문 단어를 정리하고, 질문 관련도와 그래프 거리, 최신순으로 후보를 정렬했습니다.",
          "상위 12개를 자르기 전에 **메시지 단위로 중복을 제거**했습니다. 같은 주제에 이르는 경로도 먼저 집계해 메시지 조회가 경로 수만큼 반복되지 않게 했습니다.",
          "원문 검색만 사용하는 경로와 관계 탐색을 함께 사용하는 경로를 나눠 비교했습니다. 검색 근거가 늘어난 효과와 추가 지연을 별도로 측정했습니다."
        ],
        "result": [
          "같은 개발 평가 60문항에서 검색 재현율 **4.4% → 70.8%**, **기존의 약 16배**를 기록했습니다.",
          "별도 고밀도 그래프 실험에서 논리적 DB 접근 **5,833회 → 1,071회**, **약 81.6% 감소**했습니다."
        ],
        "note": "60문항은 합성 대화 기반 개발 평가이며 검색 재현율은 답변 정답률과 다릅니다. DB 접근량은 별도 그래프 실험의 수치로 API 지연 감소율이 아닙니다. 앞선 개선율을 관계 탐색만의 효과로 해석하지 않았습니다.",
        "version": "개인 고도화 / 개발 평가, 격리 실행 계획 비교",
        "fields": [
          "rag",
          "agent",
          "dba",
          "data"
        ],
        "problemTypes": [
          "performance",
          "quality",
          "design",
          "evaluation"
        ],
        "aliases": [
          "evaluation-tracing",
          "memory",
          "voice",
          "feedback",
          "overview",
          "scope",
          "retrieval-dedup",
          "recall-path-aggregation",
          "retrieval-comparison",
          "retrieval-dedup-title",
          "recall-path-aggregation-title",
          "retrieval-comparison-title"
        ],
        "caseGroup": "troubleshooting"
      },
      {
        "id": "answer-before-correction",
        "title": "답변이 준비돼도 교정과 음성을 기다리는 문제",
        "lead": "**LangGraph에서 답변을 먼저 저장하고 후처리를 병렬 실행**해, 교정, 음성이 끝나기 전 텍스트를 읽게 했습니다.",
        "situation": "답변 생성이 끝났어도 교정 뒤에 저장하면 화면은 계속 기다려야 했습니다. 전사 대기 중에는 같은 대화 이력을 반복 조회했습니다.",
        "task": "사용자가 먼저 읽을 수 있는 답변을 보존하고, 대기 단계에 필요한 정보만 조회했습니다.",
        "actionTitle": "선택과 구현",
        "action": [
          "사용자 발화와 답변을 먼저 저장한 뒤 **음성 / 번역 / 교정을 병렬 처리**했습니다. 교정은 현재 작업 시도를 확인한 후 같은 응답에 덧붙입니다.",
          "전사를 기다릴 때는 **400ms마다 해당 음성 요청의 상태만 조회**하고, 답변이 저장된 시점에 대화 상세를 읽게 했습니다.",
          "유휴 화면의 상세 갱신은 15초 간격으로 늘리되 창 복귀와 재연결에는 즉시 갱신했습니다."
        ],
        "result": [
          "교정이 멈춘 상태에서도 **저장된 답변을 먼저 조회**할 수 있게 했습니다.",
          "제어 타이머 실험에서 유휴 화면 45초의 상세 조회 **31회 → 4회**, **약 87.1% 감소**했습니다.",
          "전사 대기 2초의 조회가 **상세 6회 → 상세 1회와 상태 5회**로 바뀌었습니다."
        ],
        "fields": [
          "backend",
          "llm",
          "data"
        ],
        "problemTypes": [
          "performance",
          "quality"
        ],
        "version": "개인 고도화 / 응답 흐름, 조회 범위 개선",
        "tags": [
          "점진적 응답",
          "트랜잭션",
          "동시성 제어"
        ],
        "note": "조회 횟수는 제어 타이머 실험이며 운영 API 지연 개선율은 아닙니다. 유휴 상태에서 다른 기기의 변경은 다음 갱신까지 늦게 보일 수 있습니다.",
        "caseGroup": "troubleshooting",
        "aliases": [
          "conversation-read-indexes",
          "conversation-read-indexes-title"
        ]
      },
      {
        "id": "evaluation-replay",
        "title": "채점 기준 변경이 성능 향상처럼 보이는 문제",
        "tags": [
          "평가 데이터 설계",
          "실제 앱 경로",
          "Langfuse",
          "재채점",
          "실험 재현성",
          "프롬프트 버전"
        ],
        "lead": "**과거 응답을 그대로 재채점**해 채점기의 영향과 서비스 변경의 효과를 나눴습니다.",
        "situation": "서비스를 바꾸지 않았는데도 같은 응답의 날조 감지가 채점 지시 변경에 따라 13/30에서 6/30으로 달라졌습니다.",
        "task": "검색, 생성, 채점 중 어디에서 결과가 달라졌는지 비교할 수 있도록 평가 조건을 고정했습니다.",
        "actionTitle": "선택과 구현",
        "action": [
          "기억, 표현 지도, 대화 평가를 **162개 항목**으로 구성했습니다. 원본 메시지 ID로 검색한 근거와 실제 모델 입력에 남은 근거를 각각 대조했습니다.",
          "검색과 생성을 다시 실행하지 않고 보존한 응답에 **채점기만 재실행**했습니다. 전후에 같은 생성 모델과 출력 한도, 같은 채점 모델, 지시 버전을 사용했습니다.",
          "판정 이유에 근거 없는 주장을 적고도 만점을 주는 모순은 별도 검토 대상으로 분리했습니다. 채점 모델도 검증 예시로 비교해 크기만으로 교체하지 않았습니다."
        ],
        "result": [
          "개선 전 **162개 응답을 재채점**해 개선 후 **162개 응답**과 같은 기준으로 비교했습니다.",
          "채점 기준의 변화와 **검색, 생성 변경에 따른 결과 차이를 구분**할 수 있게 했습니다."
        ],
        "note": "합성 대화 144개 메시지와 개발용 LLM 채점 기준을 사용했습니다. 자동 판정은 잠정 평가이며, 검토가 필요한 판정을 일반적인 답변 정확도로 확대하지 않았습니다.",
        "version": "개인 고도화 / 동일 채점 기준의 전후 비교",
        "fields": [
          "llm",
          "rag",
          "agent"
        ],
        "problemTypes": [
          "design",
          "evaluation",
          "quality"
        ],
        "aliases": [
          "evaluation",
          "judge-reliability",
          "evaluation-title",
          "prompt-cache",
          "prompt-cache-title",
          "personalization",
          "limits",
          "exam-authoring",
          "exam-authoring-title",
          "exam-scoring",
          "exam-scoring-title",
          "exam-recovery"
        ],
        "caseGroup": "troubleshooting"
      }
    ],
    "evidence": [
      "https://github.com/kingrangE/Talky/pull/1",
      "https://github.com/kingrangE/Talky/commit/6a5e7b35d52f02c4215e3962d9c3a1cf545004be",
      "https://github.com/kingrangE/Talky/commit/f7df925042af71b92cd4ea0d20087962a450de72",
      "https://github.com/kingrangE/Talky/commit/27fbf3fd5958a3803e6d90f62f8b4b0e5f888f80",
      "https://github.com/kingrangE/Talky/commit/7951e63e5e60b04b7697bf2a8f44d73960076281",
      "https://github.com/kingrangE/Talky/blob/f7df925042af71b92cd4ea0d20087962a450de72/app/mock_exam/service.py",
      "https://github.com/kingrangE/Talky/commit/36b5ef318ffe1da7d2f5cb5a5d9eaaaa073c64fa",
      "https://github.com/kingrangE/Talky/commit/9b53a63c9133cca8a89b3399f8bc907676cd2aaa",
      "https://github.com/kingrangE/Talky/commit/7410f6693eaf0fb8a9785579e0cd065036680720",
      "https://github.com/kingrangE/Talky/commit/7fe9b6d62d845a598b3a5f0a7b72b3e42cc313ef",
      "https://github.com/kingrangE/Talky/commit/84e4d8f155fbe941a4070f00888bd799d62b6cac",
      "https://github.com/kingrangE/Talky/commit/b965a7d7ca018fae36edaf6f6dc84b02068f8e2f",
      "https://github.com/kingrangE/Talky/commit/4bb14374af1cc737f033b40dbb02f1c736912972",
      "https://github.com/kingrangE/Talky/blob/4bb14374af1cc737f033b40dbb02f1c736912972/data/test/README.md",
      "https://github.com/kingrangE/Talky/commit/47a3cb666bc77d36827f9660da2ecba2c63737fe",
      "https://github.com/kingrangE/Talky/commit/b57913f668a6058c4aad402c8cbefd64f4c4ccf1",
      "https://github.com/kingrangE/Talky/commit/1eb393e407c4671bf8fe1f6cc7f9844ddde59c3d",
      "https://github.com/kingrangE/Talky/commit/697e915bb0dc5ac7a477a0d7c13364826820634f",
      "https://github.com/kingrangE/Talky/commit/3c194f6ec4230db0fe327af9598a05b236152561",
      "https://github.com/kingrangE/Talky/commit/2f8c314cd959c70a02317f730e6977b9891164b6",
      "https://github.com/kingrangE/Talky/commit/7830564e33bc8330b9dab6be900f159199db19f7",
      "https://github.com/kingrangE/Talky/commit/59ad80090260634fa128a8ca419219542e4fd554",
      "https://github.com/kingrangE/Talky/commit/2ebed25f45c81fb5a479498ea67eb8e4a7fd8a1c",
      "https://github.com/kingrangE/Talky/commit/d58dedaf6985d59431ccb2f304d705e6e3965c59",
      "https://github.com/kingrangE/Talky/commit/ec12c7524b87cc94a2e6849f0573cdb3eaa369e7",
      "https://github.com/kingrangE/Talky/commit/88e0d56d92226db23a7da6b229903dfea08393b6",
      "https://github.com/kingrangE/Talky/blob/268184114d68912e0dbcb250bfc22cdadef1c958/operations/IMPLEMENTATION.md",
      "https://github.com/kingrangE/Talky/blob/268184114d68912e0dbcb250bfc22cdadef1c958/operations/RETRIEVAL_COMPARISON.md",
      "https://github.com/kingrangE/Talky/commit/b3cf5a4d5c41bb1fba67fc24d8bf37e4fbabe611",
      "https://github.com/kingrangE/Talky/commit/5f6d679f068a91e73472d1c187165903f5ae1a83",
      "https://github.com/kingrangE/Talky/commit/0325e98a7914a6ce73eec4c99804fcc5b3743392",
      "https://app.notion.com/p/40fab4402a318144b1fee3762c95add5",
      "https://github.com/kingrangE/Talky/issues/22",
      "https://github.com/kingrangE/Talky/issues/23",
      "https://github.com/kingrangE/Talky/issues/24",
      "https://github.com/kingrangE/Talky/issues/25"
    ],
    "highlights": [
      "**Neo4j 기반 GraphRAG**가 주제 이름이 다른 과거 대화를 놓쳤습니다. 질문 단어로 원문도 검색하고 중복을 제거한 뒤 질문 관련도순으로 전달해, 검색 재현율을 **4.4% → 70.8%, 기존의 약 16배**로 높였습니다(개발 평가 60문항).",
      "답변이 생성돼도 교정과 음성 처리를 기다리느라 화면이 비어 있었습니다. **LangGraph에서 답변을 먼저 저장하고 음성, 번역과 교정을 병렬 실행**해 후속 처리가 끝나기 전에도 답변을 읽을 수 있게 했습니다."
    ],
    "projectContext": "2인 학술제 팀프로젝트 / 수상 이후 지속적 고도화",
    "stack": [
      "Python",
      "FastAPI",
      "LangGraph",
      "Neo4j",
      "PostgreSQL"
    ],
    "teamComposition": "App 개발 1명 / AI Agent 개발 1명",
    "roleHistory": [
      {
        "label": "학술제 담당",
        "text": "AI Agent 개발 / 팀장(기획, 일정 관리) / Agent Memory(Neo4j, PostgreSQL) 설계 및 구현 / 백엔드 등 App 외 전 과정"
      },
      {
        "label": "현재 고도화",
        "text": "웹 개발 / Agent와 Memory 고도화 / 백엔드 전 과정 주도"
      }
    ]
  },
  {
    "source": "https://app.notion.com/p/40eab4402a3180e88e07d6b984db4fa2",
    "sourceReviewed": "2026-11-17",
    "slug": "orecast",
    "group": "솔브레인 인턴",
    "name": "Orecast",
    "subtitle": "원자재 가격 수집, 시차 분석과 ML 예측으로 구매 시기 판단을 돕는 대시보드",
    "category": "데이터 파이프라인 / 시계열 예측",
    "categories": [
      "data",
      "ml",
      "product"
    ],
    "organization": "솔브레인 인턴 / 회사 프로젝트",
    "period": "2026.05–06",
    "role": "가격 수집과 적재 / 시계열 분석 / 예측 서비스",
    "status": "1인 개발",
    "summary": "가격 정보 사이트 4곳의 데이터를 수집해 구매팀의 원자재 가격 분석과 예측에 활용했습니다. 수집과 로컬 DB 적재를 Redis Streams로 분리해 저장 PC가 꺼져 있어도 수집을 이어가고, 재시작 후에는 미처리 메시지를 중복 적재 없이 반영하도록 했습니다. 예측 화면에는 실제 관측 비율과 관측 공백을 함께 표시했습니다.",
    "decision": "가격을 DB에 저장한 직후 프로그램이 멈춰도, 재전달된 메시지는 품목과 날짜가 같은 행을 갱신하도록 했습니다.",
    "tags": [
      "Python",
      "Redis Streams",
      "PostgreSQL",
      "멱등성",
      "데이터 품질",
      "비동기 처리",
      "시계열",
      "평가 설계",
      "피처 선택",
      "Ridge",
      "관측성"
    ],
    "url": null,
    "flow": [
      "4개 가격 출처",
      "수집 메시지 대기열",
      "중복 방지 저장, 처리 완료 확인",
      "분석, 예측, 공유"
    ],
    "sections": [
      {
        "id": "delivery",
        "title": "로컬 PC가 꺼져도 이어받는 가격 적재",
        "tags": [
          "Redis Streams",
          "멱등성",
          "장애 복구"
        ],
        "lead": "**Redis Streams에서 DB 커밋 후 완료 확인**을 보내고, 품목, 날짜 기준 UPSERT로 재전달을 처리했습니다.",
        "situation": "상시 수집 서버와 분석용 로컬 PC의 가동 시간이 달랐습니다. 저장 직후 프로그램이 멈추면 같은 가격 묶음을 다시 받을 수도 있었습니다.",
        "task": "PC가 꺼진 동안 쌓인 데이터를 이어받고, 같은 가격의 재전달과 정정을 구분해 반영했습니다.",
        "action": [
          "상시 수집 결과를 **Redis Streams 소비자 그룹**으로 전달했습니다. 로컬 소비자는 미완료 메시지를 먼저 처리한 뒤 새 메시지를 읽습니다.",
          "가격은 **PostgreSQL에 품목, 날짜 기준 UPSERT**하고, 커밋이 끝난 뒤 메시지를 완료 처리했습니다. 저장 직후 중단돼도 다시 전달받아 같은 키를 갱신합니다."
        ],
        "result": [
          "로컬 PC가 다시 켜지면 **미완료, 누적 가격을 이어받는 경로**를 구현했습니다.",
          "재전달된 가격은 중복 행을 만들지 않고 같은 품목, 날짜에 반영합니다."
        ],
        "note": "적어도 한 번 전달되는 메시지를 중복 반영에 견디도록 처리한 구조입니다. 저장 횟수 자체가 항상 한 번이라는 의미는 아닙니다.",
        "actionTitle": "선택과 구현",
        "fields": [
          "data"
        ],
        "problemTypes": [
          "recovery",
          "quality"
        ],
        "caseGroup": "design",
        "aliases": []
      },
      {
        "id": "evaluation",
        "title": "모델 선택과 최종 성능 평가 분리",
        "tags": [
          "평가 설계",
          "시계열",
          "Nested CV",
          "ML",
          "Ridge",
          "해석 가능성",
          "예측구간",
          "Product Engineering"
        ],
        "lead": "**시간순 중첩 교차검증과 예측 기간 간격**으로 미래 가격의 유출을 막고, 현재 가격 유지 기준과 비교했습니다.",
        "situation": "미래 며칠의 가격을 예측할 때 날짜만 나누면 학습용 정답이 검증 구간에 걸칠 수 있습니다. 모델을 고른 점수를 그대로 보고해도 성능이 낙관적으로 보입니다.",
        "task": "모델 선택에 쓰는 자료와 성능을 보고하는 자료를 분리하고, 예측을 쓸 근거를 함께 제시했습니다.",
        "action": [
          "학습 정답의 마지막 시점이 검증 시작보다 앞서도록 **예측 기간만큼 경계를 분리**했습니다. 자동 선택은 내부 검증으로 모델을 고르고 외부 구간으로 선택 절차를 평가했습니다.",
          "**현재 가격을 그대로 유지하는 기준 모델** 대비 성능과 구간별 변동, 예측 불확실성을 함께 보여줬습니다.",
          "Ridge는 표준화한 값으로 학습하되, 화면의 회귀 계수는 원래 단위로 되돌려 해석하게 했습니다."
        ],
        "result": [
          "모델 선택 점수와 새 구간의 성능을 구분해 **기준 모델과 비교할 수 있는 평가 흐름**을 구성했습니다."
        ],
        "actionTitle": "선택과 구현",
        "fields": [
          "ml"
        ],
        "problemTypes": [
          "evaluation",
          "design"
        ],
        "caseGroup": "design",
        "aliases": [
          "ridge-scaling",
          "uncertainty",
          "ridge-scaling-title",
          "uncertainty-title"
        ]
      },
      {
        "id": "jobs",
        "title": "재시작 후에도 추적하는 학습 작업",
        "tags": [
          "비동기 처리",
          "SQLite",
          "동시성 제어"
        ],
        "lead": "**학습 설정과 데이터 버전과 DB 잠금**으로 중복 실행을 판별하고, 미완료 작업을 복구했습니다.",
        "situation": "학습이 느려 다시 실행하거나 서버가 재시작하면, 같은 작업이 중복되거나 화면에만 실행 중으로 남을 수 있었습니다.",
        "task": "실행 중인 요청과 완료된 결과를 재사용하고, 작업 상태를 메모리 큐와 분리했습니다.",
        "action": [
          "**SQLite 쓰기 잠금** 안에서 같은 설정, 데이터 버전의 작업과 대기열 여유를 확인하고 신규 작업을 예약했습니다.",
          "동일 작업이 실행 중이면 기존 번호를, 완료됐으면 저장된 결과를 반환합니다. 워커는 DB의 상태를 갱신하고 화면은 작업 번호로 진행을 조회합니다.",
          "재시작 시 DB의 미완료 작업을 다시 큐에 올리고, 대기열이 가득 찬 신규 요청은 거절했습니다."
        ],
        "result": [
          "**중복 요청에는 기존 작업이나 결과를 반환**하고, 재시작 뒤에도 작업을 추적하도록 했습니다."
        ],
        "note": "단일 프로세스의 학습 워커 기준입니다. 중단된 학습은 체크포인트에서 이어 학습하지 않고 처음부터 다시 실행합니다.",
        "actionTitle": "선택과 구현",
        "fields": [
          "backend"
        ],
        "problemTypes": [
          "recovery",
          "design"
        ],
        "caseGroup": "design",
        "aliases": []
      },
      {
        "id": "quality",
        "title": "채워 넣은 가격이 실제 관측처럼 보이는 문제",
        "tags": [
          "데이터 품질",
          "시계열",
          "보간",
          "캐시 무효화",
          "데이터 버전",
          "재사용 설계"
        ],
        "lead": "**원본 관측과 분석용 채움 데이터를 분리**하고, 가격 정정 시 캐시도 데이터 버전에 맞춰 갱신했습니다.",
        "situation": "직전 가격으로 빈 날짜를 채우면 수집이 오래 멈춘 품목도 관측이 충분한 것처럼 보였습니다. 기간이 같아도 원본 가격이 정정되면 분석 결과는 달라집니다.",
        "task": "계산에 필요한 날짜 정렬과 원본의 품질 판정을 분리하고, 수정 전 분석 결과가 재사용되지 않게 했습니다.",
        "action": [
          "분석 입력은 일별 달력에 맞춰 직전 값으로 채우되, **관측 비율, 공백, 마지막 관측일은 채우기 전 원본으로 계산**했습니다.",
          "출처, 단위, 통화를 함께 표시해 같은 가격 숫자라도 다른 계열로 구분했습니다.",
          "분석 캐시에 **가격 데이터 버전**을 포함해, 같은 조회 조건에서도 원본이 바뀌면 다시 계산하도록 했습니다."
        ],
        "result": [
          "실제 관측 비율과 채움 비율, 가장 긴 공백을 **구분해서 확인**할 수 있습니다.",
          "가격이 추가, 정정되면 이전 데이터로 계산한 캐시를 재사용하지 않습니다."
        ],
        "actionTitle": "선택과 구현",
        "fields": [
          "data",
          "backend"
        ],
        "problemTypes": [
          "quality",
          "performance"
        ],
        "aliases": [
          "sources",
          "cache",
          "cache-title"
        ],
        "caseGroup": "troubleshooting",
        "note": "채움 비율에는 주말과 휴일이 포함됩니다. 갱신 지연은 비교 대상의 최신 관측일을 기준으로 계산합니다."
      },
      {
        "id": "feature-screening",
        "title": "상관이 높아도 중복되거나 오래 멈춘 변수 제외",
        "tags": [
          "피처 선택",
          "시계열",
          "데이터 품질"
        ],
        "lead": "**가격 변화 빈도, 변수 간 상관, 월간 반복성**을 확인해, 순위만으로 예측 입력을 고르지 않게 했습니다.",
        "situation": "상관 순위가 높은 계열이라도 이미 고른 변수와 같은 신호를 담거나 가격이 오래 변하지 않았다면 예측 입력으로 부적절할 수 있었습니다.",
        "task": "분석 조건을 맞춘 상태에서 중복 신호와 정체된 계열을 걸렀습니다.",
        "actionTitle": "선택과 구현",
        "action": [
          "최근 가격 변화 비율과 마지막 변화 이후의 기간으로 오래 평평한 계열을 제외했습니다.",
          "이미 선택한 변수와 수익률 상관의 절댓값이 **0.9를 넘는 후보는 제외**했습니다. 시차 분석과 같은 이동평균 조건으로 비교합니다.",
          "계절 변수는 추세를 제거한 뒤 월간 반복성을 확인해 품목별로 추가했습니다."
        ],
        "result": [
          "단순 상관 순위에서 **중복 신호, 오래 정체된 계열을 제외하는 입력 선택 기준**을 적용했습니다."
        ],
        "fields": [
          "data",
          "ml"
        ],
        "problemTypes": [
          "quality",
          "evaluation"
        ],
        "caseGroup": "troubleshooting",
        "aliases": []
      }
    ],
    "featured": true,
    "highlights": [
      "가격을 저장하는 사내 PC가 꺼져도 수집을 이어가도록 **Redis Streams로 클라우드 수집과 로컬 적재를 분리**했습니다. PC 재시작 후 미처리 자료부터 읽고, 같은 품목과 날짜의 가격은 PostgreSQL의 기존 행에 반영했습니다.",
      "빈 날짜를 직전 가격으로 채우면 수집이 중단돼도 자료가 충분한 것처럼 보였습니다. **분석용으로 채운 값과 실제 관측 원본을 분리**하고, 화면에 실제 관측 비율과 가장 긴 공백을 표시했습니다."
    ],
    "projectContext": "회사 프로젝트 / 솔브레인 인턴 / 1인 개발",
    "stack": [
      "Python",
      "FastAPI",
      "PostgreSQL",
      "Redis",
      "pandas"
    ],
    "hideRole": true
  },
  {
    "featured": true,
    "organization": "SWAI 해커톤 은상",
    "period": "2024.12 / 이후 개인 재개발",
    "role": "해커톤 AI 담당 / 이후 웹, 백엔드, AI 전 과정 개인 개발",
    "decision": "새 청크의 임베딩과 저장이 모두 끝난 뒤 이전 청크를 삭제했습니다. 접수 중인 활동은 날짜로 판정하고, 출처 링크는 검증된 자료 번호와 원문 URL을 연결해 만들었습니다.",
    "source": "https://app.notion.com/p/40eab4402a31803c8ac1f0ecca871207",
    "sourceReviewed": "2026-11-17",
    "slug": "semo",
    "group": "수상",
    "name": "Semo",
    "subtitle": "흩어진 교내 공지와 학사, 취업 정보를 찾아 답하는 RAG 챗봇",
    "category": "데이터 수집 / RAG",
    "categories": [
      "data",
      "llm"
    ],
    "status": "4인 프로젝트 / 개인 고도화",
    "summary": "학교 공식 자료를 검색해 학사와 취업, 비교과 정보를 안내하는 RAG 서비스입니다. 4인 해커톤 팀에서 AI 개발을 맡았고, 이후 개인 고도화로 자동 수집과 변경분 색인, 누락 진단을 추가했습니다. 접수 기간을 확인하고 검증된 원문 링크를 답변에 붙이며, 대화 맥락을 이어가는 후속 질문도 처리합니다.",
    "tags": [
      "Airflow",
      "PostgreSQL",
      "ChromaDB",
      "데이터 품질",
      "청크 설계",
      "동시성 제어",
      "RAG",
      "Langfuse",
      "출처 검증"
    ],
    "url": "https://github.com/kingrangE/semo",
    "flow": [
      "주기적 수집",
      "원문 저장",
      "색인 동기화",
      "검색",
      "출처 기반 답변"
    ],
    "sections": [
      {
        "id": "collection",
        "title": "검색 원문으로만 출처 링크 구성",
        "tags": [
          "RAG",
          "데이터 수집",
          "ChromaDB",
          "대화 맥락",
          "검색 설계"
        ],
        "lead": "**문장별 자료 번호를 검증**하고, 모델이 만든 주소 대신 검색한 원문의 URL을 연결했습니다.",
        "situation": "RAG를 사용해도 모델이 없는 자료를 인용하거나 출처 주소를 만들어낼 수 있었습니다.",
        "task": "답변 생성과 출처 확정을 나눠, 검색 자료와 대응되는 링크만 표시했습니다.",
        "actionTitle": "선택과 구현",
        "action": [
          "일반 검색은 15개 후보에서 **문서당 최대 2개, 전체 최대 5개 청크**를 골라 한 공지의 비슷한 내용이 근거를 독점하지 않게 했습니다. 후속 질문은 최근 5회 대화로 대상을 복원한 뒤 공식 자료를 새로 조회합니다.",
          "모델에는 문장과 자료 번호를 반환하게 하고, 서버가 번호의 범위, 누락, 직접 만든 링크를 검사했습니다. 유효한 번호에만 **원문의 URL**을 붙였습니다.",
          "검색 결과가 없으면 생성 모델을 호출하지 않고, 자료가 있어도 근거가 부족하면 답변을 보류했습니다."
        ],
        "result": [
          "**4인 팀 해커톤에서 AI 개발을 맡아 은상**을 수상했습니다.",
          "이후 개인 재개발에서 **검색 자료에 대응되는 출처만 링크로 표시**하도록 했습니다."
        ],
        "aliases": [
          "overview",
          "scope",
          "evaluation",
          "retrieval",
          "limits",
          "followup",
          "followup-title"
        ],
        "version": "4인 팀 해커톤 / 이후 개인 재개발",
        "fields": [
          "data",
          "llm",
          "rag"
        ],
        "problemTypes": [
          "quality",
          "design"
        ],
        "note": "수상은 팀 성과입니다. 인용 번호, 주소 검사는 문장 의미 전체의 사실성을 보장하는 검사가 아닙니다.",
        "caseGroup": "design"
      },
      {
        "id": "indexing",
        "title": "새 색인을 저장한 뒤 이전 색인 교체",
        "tags": [
          "RAG",
          "멱등성",
          "색인 동기화",
          "데이터 품질",
          "운영 도구"
        ],
        "lead": "**신규 임베딩, 저장이 모두 끝난 뒤 삭제**하고, 청크 ID를 대조해 중간 실패와 누락을 진단했습니다.",
        "situation": "기존 검색 청크를 먼저 지우면 임베딩이나 저장 실패 때 자료가 사라집니다. 총건수만 같아도 필요한 청크가 빠질 수 있었습니다.",
        "task": "변경분만 갱신하면서 실패한 실행이 기존 검색 자료를 지우지 않도록 했습니다.",
        "actionTitle": "선택과 구현",
        "action": [
          "본문, 제목, URL, 날짜, 청크 구성으로 식별자를 만들고 **없는 청크만 최대 32개씩 임베딩, 저장**했습니다.",
          "신규 적재가 모두 성공한 뒤 오래된 청크를 지웠습니다. 중간 실패로 새 청크 일부와 이전 청크가 함께 남으면 다음 실행에서 ID를 대조해 이어갑니다.",
          "수동, 예약 갱신은 **PostgreSQL 공용 잠금**으로 직렬화하고, 예상 ID와 실제 ChromaDB ID를 비교해 총건수로 드러나지 않는 누락, 잔존을 찾았습니다."
        ],
        "result": [
          "같은 자료는 저장된 청크를 재사용하고, **중간 실패 시 기존 검색 자료를 유지**하도록 했습니다.",
          "건수가 같아도 다른 청크가 남은 상태를 ID 대조로 구분합니다."
        ],
        "version": "개인 재개발",
        "fields": [
          "data",
          "rag"
        ],
        "problemTypes": [
          "recovery",
          "quality",
          "operations"
        ],
        "aliases": [
          "collection-schedule",
          "index-health",
          "index-health-title"
        ],
        "caseGroup": "design",
        "note": "실패 중에는 이전 청크와 일부 새 청크가 공존할 수 있습니다. 색인 전체가 한 번에 원자적으로 교체되는 구조는 아닙니다."
      },
      {
        "id": "table-content",
        "title": "병합된 표에서 신청 조건이 사라지는 문제",
        "tags": [
          "데이터 수집",
          "청크 설계",
          "RAG"
        ],
        "lead": "**행과 열의 병합을 해석하고 머리글을 각 행에 붙여**, 대상과 날짜를 함께 검색하게 했습니다.",
        "situation": "학교 공지의 표를 단순 텍스트로 읽으면 어느 날짜, 조건이 어느 대상에 해당하는지 사라졌습니다.",
        "task": "표의 한 행만 검색돼도 항목의 의미를 이해할 수 있도록 청크를 구성했습니다.",
        "actionTitle": "선택과 구현",
        "action": [
          "병합 셀의 적용 범위를 복원하고 각 행에 머리글을 붙였습니다. 문단과 표 행을 블록으로 보존한 뒤 본문 최대 **1,600자**로 묶었습니다.",
          "각 청크에 제목과 작성일을 더하고, 표 구조 변경도 갱신 여부에 반영했습니다. 이미지로만 된 자료는 읽을 수 있는 텍스트처럼 색인하지 않았습니다."
        ],
        "result": [
          "표의 **대상, 조건, 날짜를 함께 검색**하고, 병합 구조 변경도 갱신 대상으로 판별합니다."
        ],
        "version": "개인 재개발",
        "fields": [
          "data",
          "rag"
        ],
        "problemTypes": [
          "quality"
        ],
        "note": "1,600자는 본문 기준이며 제목과 작성일은 별도입니다. 검색 품질 실험으로 최적화한 길이라는 의미는 아닙니다.",
        "caseGroup": "troubleshooting",
        "aliases": []
      },
      {
        "id": "application-period",
        "title": "비슷한 공지와 지금 신청 가능한 공지 구분",
        "tags": [
          "RAG",
          "데이터 품질",
          "기간 판정"
        ],
        "lead": "**접수 시각과 수집 최신성으로 후보를 먼저 걸러**, 마감된 활동을 현재 모집처럼 안내하지 않게 했습니다.",
        "situation": "행사 운영일과 신청 마감일은 다릅니다. 질문과 의미가 비슷해도 접수가 끝났거나 확인한 지 오래된 공지일 수 있었습니다.",
        "task": "현재 모집 질문에는 접수 기간이 확인된 자료만 사용했습니다.",
        "actionTitle": "선택과 구현",
        "action": [
          "한국 시간 기준 신청 시작, 종료와 마감 상태를 확인하고, **수집 확인 후 36시간 이내인 자료**만 후보로 사용했습니다.",
          "필수 정보가 빠진 자료는 제외하고, 마감이 빠른 순서로 최대 20개를 전달했습니다. 후보가 없으면 모집이 없다고 단정하지 않고 자료에서 확인하지 못했다고 안내합니다."
        ],
        "result": [
          "**기간과 최신성이 확인된 후보**로 현재 모집 질문에 답하도록 했습니다."
        ],
        "version": "개인 재개발",
        "fields": [
          "rag"
        ],
        "problemTypes": [
          "quality"
        ],
        "caseGroup": "troubleshooting",
        "note": "개인별 참여 자격과 남은 정원은 원문에서 확인해야 합니다.",
        "aliases": []
      }
    ],
    "evidence": [
      "https://github.com/kingrangE/semo/commit/1c7e653b9505b318576f7d7039275173d1c5e76d",
      "https://github.com/kingrangE/semo/commit/ec59b021e2a03563ea0e604c488db0df3c31e974",
      "https://github.com/kingrangE/semo/commit/8d2a8050d801115f844dfc0b07efc474446e35f1",
      "https://github.com/kingrangE/semo/blob/1c7e653b9505b318576f7d7039275173d1c5e76d/semo/indexing.py",
      "https://github.com/kingrangE/semo/blob/1c7e653b9505b318576f7d7039275173d1c5e76d/semo/content.py",
      "https://github.com/kingrangE/semo/commit/1ab56179db14b785b3c03afcb400c1d278794263"
    ],
    "highlights": [
      "AI가 만든 주소를 출처로 쓰면 존재하지 않는 페이지를 안내할 수 있었습니다. **답변과 자료 번호만 생성하게 하고 번호를 검증한 뒤 검색 원문의 URL을 연결**해, 모델이 만든 주소가 출처로 표시되는 경로를 차단했습니다.",
      "공지를 갱신하려고 기존 검색 자료부터 지우면 새 자료 저장 실패 시 답변 근거가 사라집니다. **변경된 청크만 임베딩하고 ChromaDB 저장을 모두 마친 뒤 이전 청크를 삭제**해, 갱신 중 실패해도 기존 자료는 남도록 했습니다."
    ],
    "projectContext": "4인 팀 프로젝트 / 제 11회 SWAI 해커톤 은상 / 이후 개인 고도화 중",
    "stack": [
      "Python",
      "FastAPI",
      "ChromaDB",
      "PostgreSQL",
      "Airflow"
    ],
    "teamComposition": "웹 2명 / 백엔드 1명 / AI 1명",
    "roleHistory": [
      {
        "label": "해커톤 AI 담당",
        "text": "RAG 챗봇 구현 / 데이터 수집, 정제 / ChromaDB 최적화"
      },
      {
        "label": "현재 고도화",
        "text": "웹 / 백엔드 / AI 전 과정 개인 개발"
      }
    ]
  },
  {
    "source": "https://github.com/kingrangE/research_agent",
    "featured": false,
    "sourceReviewed": "2026-11-17",
    "slug": "research-agent",
    "group": "개인 프로젝트",
    "name": "맥락",
    "subtitle": "뉴스와 기업 관계, 관측 시세를 연결해 살펴볼 종목을 좁히는 대시보드",
    "category": "시장 탐색 데이터 프로덕트",
    "categories": [
      "data",
      "llm"
    ],
    "organization": "개인 프로젝트",
    "period": "2026.11 / 개발 중",
    "role": "뉴스 수집 / 모델 분석 흐름 / 근거 검증 / 시장 비교",
    "status": "개인 개발",
    "summary": "국내와 미국 시장에서 지금 살펴볼 테마와 종목을 찾는 데이터 프로덕트입니다. 시장 탐색 미리보기에서는 같은 5분 구간의 테마 평균 변화율을 비교 ETF와 대조해 대상을 좁히고, 관련 뉴스와 종목 연결 근거, 관측 차트로 이어집니다. 근거 조회는 모델 없이 제공하고 LLM 분석은 별도 모드로 분리했습니다.",
    "decision": "테마와 종목의 변화율을 비교할 때 가격 관측 구간을 맞췄습니다. 기사 발행 시각과 실제 가격 관측 시각을 구분하고, 근거 조회와 선택적 모델 분석을 분리했습니다.",
    "tags": [
      "Python",
      "SQLite",
      "Airflow",
      "뉴스 수집",
      "기업 관계",
      "시계열 정렬",
      "데이터 품질"
    ],
    "url": "https://github.com/kingrangE/research_agent",
    "flow": [
      "뉴스와 기업 관계 수집",
      "같은 구간의 종목과 테마 비교",
      "살펴볼 대상과 비교 근거",
      "관련 뉴스, 원문과 관측 차트"
    ],
    "sections": [
      {
        "id": "same-window-market",
        "title": "같은 5분 동안의 테마와 시장 비교",
        "lead": "**관측 시각, 집계 분모, 비교 ETF를 고정**해, 서로 다른 기준의 가격 변화를 섞지 않았습니다.",
        "situation": "한 종목은 전일 종가, 다른 종목은 방금 관측한 가격으로 비교하면 지금 함께 움직이는 대상을 좁히기 어렵습니다.",
        "task": "같은 시간 구간의 실제 관측값으로 테마와 종목을 비교했습니다.",
        "actionTitle": "선택과 구현",
        "action": [
          "UTC 분 경계를 기준으로 5분 전과 현재의 직전 30초에서 마지막 거래 가격을 골랐습니다. 같은 정규장인지 확인하고 관측 공백이 **90초를 넘으면 계산하지 않았습니다**.",
          "테마는 같은 시장의 검토된 기업 중 발행사당 한 증권을 집계했습니다. 후보 제시에는 **최소 2개 기업, 구성의 75% 이상 관측**을 요구했습니다.",
          "국내 KODEX 200과 미국 SPY를 명시적인 비교 대상으로 삼고, 같은 구간의 차이에서 관련 뉴스, 기업 연결 근거, 차트로 이어지게 했습니다."
        ],
        "result": [
          "**LLM, 임베딩 호출 없이** 같은 구간의 테마와 종목을 비교하는 시장 탐색 미리보기를 구현했습니다."
        ],
        "tags": [
          "시계열 정렬",
          "결측 처리",
          "집계 분모",
          "시장 비교"
        ],
        "fields": [
          "data",
          "backend"
        ],
        "problemTypes": [
          "quality",
          "design"
        ],
        "version": "근거 데이터 모드 / 시장 탐색 미리보기",
        "note": "ETF는 시장 지수의 대용입니다. 후보 조건을 적용한 미리보기이며 투자 수익률이나 종목 추천 성능을 입증한 결과는 아닙니다.",
        "caseGroup": "design",
        "aliases": []
      },
      {
        "id": "continuous-and-backfill",
        "title": "과거 기사 복구와 최신 기사 수집의 예산 분리",
        "lead": "**상시 수집과 Airflow 복구에 별도 페이지 예산**을 배정해, 과거 목록 때문에 최신 수집이 밀리지 않게 했습니다.",
        "situation": "날짜별 과거 기사를 모두 복구한 뒤에야 최신 목록을 확인하면 새 뉴스가 들어오는 시점이 늦어집니다.",
        "task": "최신 발견과 미완료 구간 복구를 함께 진행하고 처리 위치를 남겼습니다.",
        "actionTitle": "선택과 구현",
        "action": [
          "상시 작업은 초기 **10초 확인 간격, 회차당 최대 3페이지**로 새 기사를 찾고, 과거 구간을 처리하는 동안에도 첫 페이지를 별도로 확인했습니다.",
          "**Airflow는 5분마다 최대 100페이지**의 미완료 날짜를 이어 읽습니다. 기사 저장과 처리 위치 갱신은 같은 SQLite 트랜잭션으로 묶고, 예산 소진, 요청 실패는 완료로 표시하지 않았습니다.",
          "본문 확보와 선택적 모델 분석은 발견 이후의 별도 작업으로 나눴습니다. 재발견한 기사는 중복 작업을 늘리지 않게 했습니다."
        ],
        "result": [
          "최신 기사 발견이 **과거 복구, 본문 처리, 모델 분석의 완료를 기다리지 않도록** 했습니다.",
          "실제 실행에서 오늘과 전날의 날짜별 기사 대조 완료를 확인했습니다."
        ],
        "tags": [
          "Airflow",
          "증분 수집",
          "처리 위치",
          "트랜잭션"
        ],
        "fields": [
          "data"
        ],
        "problemTypes": [
          "recovery",
          "design"
        ],
        "note": "10초는 목록 확인의 초기 간격이며 기사 발행 후 도착 시간을 보장하지 않습니다.",
        "caseGroup": "design",
        "aliases": []
      },
      {
        "id": "observed-price-timeline",
        "title": "사건으로 분류되지 않은 뉴스의 시세 추적 누락",
        "lead": "**사건 분류와 가격 관측을 분리**하고, 수집 시각과 실제 거래 시각을 구분해 저장했습니다.",
        "situation": "관련 종목이 있는 최신 기사도 특정 사건으로 분류되지 않으면 가격 관측 작업이 만들어지지 않았습니다.",
        "task": "분류 여부와 관계없이 뉴스 이후의 실제 관측 이력을 남겼습니다.",
        "actionTitle": "선택과 구현",
        "action": [
          "관련 종목의 가격을 별도 작업자가 기록하게 했습니다. 첫 거래 시세를 시작점으로 보존하고, **서로 다른 거래 시각의 표본이 2개 이상**일 때 변화율을 계산했습니다.",
          "기사 발행, 포털 표시, 최초 수집, 추적 시작을 구분했습니다. 같은 거래 시각의 반복 조회는 새 표본으로 세지 않고 가격 정정은 이력에 남겼습니다.",
          "차트는 실제 시간 간격으로 그리고 **90초 넘는 관측 공백은 연결하지 않았습니다**. 기사 시각은 차트 범위 안에 있을 때만 표시합니다."
        ],
        "result": [
          "사건 분류에서 제외된 실제 기사에도 **관측 표본과 가격 추이가 누적**됐습니다.",
          "재시작 뒤에도 첫 관측과 시세 이력을 유지합니다."
        ],
        "tags": [
          "시계열 관측",
          "사건 분리",
          "정정 이력",
          "데이터 품질"
        ],
        "fields": [
          "data",
          "backend"
        ],
        "problemTypes": [
          "quality",
          "design"
        ],
        "note": "추적 시작 대비 변화와 최근 5분 변화는 다른 값입니다. 관측 전 가격을 소급하거나 뉴스가 가격 변화를 일으켰다고 판정하지 않습니다.",
        "caseGroup": "troubleshooting",
        "aliases": []
      },
      {
        "id": "calendar-conflicts",
        "title": "휴장일에도 개장한다고 응답하는 일정 오류",
        "lead": "**거래소 공표와 공급자 응답을 대조**하고, 보정 전후 일정과 근거를 함께 보존했습니다.",
        "situation": "일봉 누락을 추적하다 시세 공급자가 미국 휴장일에도 정규장 시간을 반환하는 것을 발견했습니다.",
        "task": "가격이 빠진 경우와 거래 일정이 틀린 경우를 나누고, 과거 계산도 재현할 수 있게 했습니다.",
        "actionTitle": "선택과 구현",
        "action": [
          "Nasdaq, NYSE 공표와 직접 응답을 대조했습니다. 검토한 휴장, 조기 폐장만 공통 조회에서 보정하고, 현지 시각과 서머타임을 반영했습니다.",
          "**원래 일정, 보정 일정, 상충 여부, 출처와 자료 버전**을 남겼습니다. 일봉 진단, 사건 반응, 테마 통계가 같은 보정을 사용하게 했습니다."
        ],
        "result": [
          "검수 사건 **105건** 중 공개 시각이 확인된 **65건**은 별도 계산과 일봉 반응이 일치했습니다.",
          "시각이 부족한 **40건은 반응을 만들지 않았습니다**."
        ],
        "fields": [
          "data"
        ],
        "problemTypes": [
          "quality",
          "design"
        ],
        "note": "검토한 미국 현금 주식 일정 예외의 결과입니다. 투자 성과나 모든 과거 정보의 재현을 뜻하지 않습니다.",
        "tags": [
          "데이터 품질",
          "거래일 보정",
          "데이터 계보"
        ],
        "caseGroup": "troubleshooting",
        "aliases": []
      },
      {
        "id": "legal-entity-boundary",
        "title": "관련 종목이 같아도 다른 법인의 계약은 분리",
        "lead": "**계약 당사자의 원문과 공개 시점**을 확인해, 종목 코드가 같다는 이유로 사건을 합치지 않았습니다.",
        "situation": "기업 이름을 상장 종목으로 정리하면서 서로 다른 법인의 계약까지 같은 당사자로 연결하는 경로를 재현했습니다.",
        "task": "종목 연결과 법인 동일성을 구분하고, 근거가 부족한 연결은 유보했습니다.",
        "actionTitle": "선택과 구현",
        "action": [
          "원문 인용과 공개 근거에서 다른 법인임이 확인되면 같은 종목 코드여도 연결을 거절했습니다. 같은 법인의 다른 주식 종류는 재보도로 유지했습니다.",
          "기사 이후 공개된 근거는 과거 사건에 쓰지 않았습니다. 기준 변경 때도 영향받는 계약 연결만 재분석하고 나머지는 원문, 기준을 대조해 재사용했습니다."
        ],
        "result": [
          "잘못된 연결 제안 **8건을 재생해 다른 법인인 4건만 차단**했습니다.",
          "정상 재보도와 근거가 부족한 대조 사례는 유지했습니다."
        ],
        "fields": [
          "data",
          "llm"
        ],
        "problemTypes": [
          "quality",
          "design"
        ],
        "note": "등록 법인 5개와 가상 계약으로 검사한 승인 경계입니다. 실제 기사 전체의 오병합 감소율은 아닙니다.",
        "tags": [
          "법인 식별",
          "사건 병합",
          "캐시 재검증"
        ],
        "version": "선택적 모델 분석 모드 / 사건 연결 검증",
        "caseGroup": "troubleshooting",
        "aliases": []
      },
      {
        "id": "request-calendar-reuse",
        "title": "한 조회에서 반복되던 거래일 계산 제거",
        "lead": "**시장별 계산을 요청당 한 번으로 제한**해, 더 높은 부하의 후속 측정에서도 대시보드 **p95 약 19% 단축**을 기록했습니다.",
        "situation": "한 조회에서 거래일 계산이 83번 반복됐습니다. 같은 시장의 여러 수집 작업이 같은 일정을 다시 계산하고 있었습니다.",
        "task": "오래된 결과를 반환하는 캐시를 추가하지 않고, 한 요청 안의 중복 연산을 줄였습니다.",
        "actionTitle": "선택과 구현",
        "action": [
          "시장별 캘린더를 요청 안에서 한 번 읽어 보관하고, 각 수집 작업은 필요한 기간의 날짜만 선택했습니다.",
          "요청이 끝나면 재사용 범위도 끝나게 했습니다. 같은 시장의 보정이 한 번만 실행되는지 회귀 검사로 고정했습니다."
        ],
        "result": [
          "**83번 반복하던 거래일 계산을 시장별 한 번**으로 줄였습니다.",
          "기존 p95 **1.38초 → 후속 기록 1.12초**, **약 19% 단축**했습니다."
        ],
        "fields": [
          "data",
          "backend"
        ],
        "problemTypes": [
          "performance",
          "design"
        ],
        "note": "후속 측정은 등록 16종목, 동시 요청 2개의 더 높은 부하였으며 p95 0.67초와 1.12초 중 느린 값을 비교했습니다. DB 복사본과 공유 호스트 부하 조건도 달랐습니다.",
        "tags": [
          "조회 최적화",
          "프로파일링",
          "요청 범위 재사용"
        ],
        "caseGroup": "troubleshooting",
        "aliases": []
      }
    ],
    "evidence": [
      "https://github.com/kingrangE/research_agent/commit/c60db1ac3d6c63035e0dd8be6f3047a2ebb31690",
      "https://github.com/kingrangE/research_agent/commit/04d2a03b23fbd221c5db2977b16d9392d4c9f97d",
      "https://github.com/kingrangE/research_agent/commit/367f36630137a609dfc438f9827f3015d7e7a5d3",
      "https://github.com/kingrangE/research_agent/commit/5998b6dccda2ccc4057f11fd55750d7cf8816b2c",
      "https://github.com/kingrangE/research_agent/blob/main/README.md",
      "https://github.com/kingrangE/research_agent/blob/main/docs/decisions/0001-news-collection.md",
      "https://github.com/kingrangE/research_agent/blob/main/docs/decisions/0005-news-price-tracking.md",
      "https://github.com/kingrangE/research_agent/blob/main/docs/decisions/0006-market-explorer.md",
      "https://github.com/kingrangE/research_agent/blob/main/market_watch.py",
      "https://github.com/kingrangE/research_agent/blob/main/price_tracking.py"
    ],
    "highlights": [
      "같은 관련 종목으로 연결된 다른 법인의 계약이 하나의 사건으로 묶일 수 있었습니다. **계약 당사자와 원문을 대조하고 모델의 연결 판단을 SQLite에 별도 기록**해, 연결을 되돌려도 원래 사건과 분석 이력이 남도록 했습니다.",
      "종목마다 다른 시점의 가격을 비교하면 어떤 테마가 함께 움직였는지 알기 어렵습니다. **종목과 비교 ETF를 같은 5분 구간으로 맞추고 전체 유효 기업을 집계**했습니다. 관측이 부족한 대상은 비교에서 제외합니다."
    ],
    "projectContext": "개인 프로젝트 / 근거 데이터 모드, 모델 분석 선택 실행",
    "stack": [
      "Python",
      "Airflow",
      "SQLite",
      "Ollama"
    ],
    "showVisual": true
  },
  {
    "organization": "SWAI 해커톤 대상",
    "period": "2026.06",
    "role": "팀장 / 평가 설계 / LLM 채점 / 백엔드",
    "decision": "생성 모델에는 응시자의 지시만 전달하고, 채점기는 과제 요구사항을 별도로 유지하도록 했습니다. 독립된 반복 판정을 병렬로 실행해 판정 횟수를 유지하면서 대기를 줄였습니다.",
    "source": "https://app.notion.com/p/40dab4402a31800593d0e947a02fca2f",
    "sourceReviewed": "2026-11-17",
    "slug": "gaudi",
    "group": "수상",
    "name": "GAUDI",
    "subtitle": "AI에게 지시하고 결과를 검증하는 역량을 평가하는 플랫폼",
    "category": "LLM 평가",
    "categories": [
      "llm",
      "product"
    ],
    "status": "3인 팀",
    "summary": "AI에 지시하고 생성 결과를 검토하는 능력을 평가하는 플랫폼입니다. 응시자의 지시가 부족해도 생성 모델이 과제 전문을 보고 답을 완성하던 정보 누출을 차단했습니다. 합의 채점에 쓰는 독립 판정을 병렬화해 한 차례의 전체 채점 측정에서 소요 시간을 22.1초에서 7.4초로 약 66.5% 줄였습니다.",
    "tags": [
      "LLM-as-a-Judge",
      "FastAPI",
      "Next.js",
      "PostgreSQL"
    ],
    "url": "https://github.com/kingrangE/GAUDI",
    "flow": [
      "과제와 시나리오",
      "응시자 수행",
      "기준별 평가",
      "역량 리포트"
    ],
    "sections": [
      {
        "id": "test-design",
        "title": "LLM의 의미 판정과 코드의 점수 계산 분리",
        "tags": [
          "LLM-as-a-Judge",
          "테스트 설계",
          "결정적 채점",
          "평가 데이터",
          "데이터 품질",
          "Precision / Recall",
          "평가 하니스",
          "채점 일관성"
        ],
        "lead": "**표현의 의미는 LLM이 비교**하고, 같은 판정에 대한 **점수는 고정 규칙으로 계산**했습니다.",
        "situation": "정답 해석과 점수 계산을 모두 LLM에 맡기면, 점수가 달라진 원인이 판정인지 집계인지 추적하기 어려웠습니다.",
        "task": "판정의 변동과 채점 정책을 따로 분석할 수 있도록 나눴습니다.",
        "action": [
          "LLM은 테스트의 의미, 근거, 기존 항목 반복 여부를 판정하고, 코드는 발견, 오탐 수와 심각도에 따라 점수를 계산하게 했습니다.",
          "문제별 비율을 단순 평균하지 않고 **전체 판정 건수를 합산**해 지표를 냈습니다. 기존 테스트의 반복은 새 발견으로 세지 않되 무조건 오탐으로 보지도 않았습니다.",
          "반복 판정의 흔들림과 골드 라벨 일치도를 따로 계산했습니다. 모른다고 한 답변과 확신하는 오답을 혼동하는지도 분리해 추적했습니다."
        ],
        "result": [
          "**모델 판정과 점수 산출을 별도로 수정, 진단**할 수 있게 했습니다.",
          "같은 판정 결과에는 같은 계산 규칙을 적용합니다."
        ],
        "aliases": [
          "judging",
          "rubric",
          "validity",
          "retrospective",
          "judge-reliability",
          "rubric-title",
          "judge-reliability-title"
        ],
        "actionTitle": "선택과 구현",
        "fields": [
          "llm"
        ],
        "problemTypes": [
          "evaluation",
          "design",
          "quality"
        ],
        "caseGroup": "design",
        "note": "채점 가중치는 설계한 정책입니다. 반복 일관성이 높다는 사실만으로 판정의 정확성을 보장하지 않습니다."
      },
      {
        "id": "evaluation-admission",
        "title": "여러 워커가 공유하는 유료 평가 예산",
        "lead": "**PostgreSQL 잠금 안에서 작업 접수와 비용을 함께 예약**하고, 사용량이 확인된 호출만 정산했습니다.",
        "situation": "방문자가 요청 키와 세션을 바꿔 평가를 반복하거나 여러 워커가 동시에 모델을 호출하면 접수 횟수 제한만으로 비용을 관리하기 어려웠습니다.",
        "task": "중복 실행, 비용, 실제 실행 용량을 프로세스 밖의 공통 기준으로 관리했습니다.",
        "actionTitle": "선택과 구현",
        "action": [
          "사용자, 기능, 평가 단계, 입력 해시를 대조해 같은 단계의 중복 요청에는 기존 작업을 반환했습니다. 예산, 실행 한도, 대기열 확인과 신규 예약은 **같은 DB 트랜잭션**에서 처리했습니다.",
          "모델 호출 직전에 입력과 최대 출력 비용을 예약하고, 유효한 사용량이 오면 차액을 정산했습니다. 통신 단절로 사용량을 모를 때는 임의로 전액 환급하지 않았습니다.",
          "실행 슬롯은 시간 만료만으로 돌려주지 않고 **프로세스 종료, 컨테이너 정리 확인 후 회수**했습니다. 결과를 저장한 작업은 응답이 유실돼도 다시 생성하지 않습니다."
        ],
        "result": [
          "당시 PostgreSQL 병렬 검사에서 **중복 접수, 예산 예약, 정산, 실행 슬롯 경쟁**을 검증했습니다."
        ],
        "tags": [
          "PostgreSQL",
          "비용 예약",
          "멱등 처리",
          "실행량 제어"
        ],
        "fields": [
          "backend",
          "llm"
        ],
        "problemTypes": [
          "quality",
          "recovery",
          "design"
        ],
        "version": "공개 체험 운영 고도화",
        "caseGroup": "design",
        "note": "유료 모델 호출 없이 접수, 예산 경쟁을 검사한 결과입니다. 실제 운영 비용 절감률은 측정하지 않았습니다.",
        "aliases": []
      },
      {
        "id": "sandbox-execution",
        "caseGroup": "design",
        "title": "제출 코드는 제한된 컨테이너에서 실행",
        "lead": "**Docker의 네트워크와 파일 접근 제한, 자원 한도**를 적용하고, 준비 완료 뒤부터 코드 실행 시간을 쟀습니다.",
        "situation": "제출, AI 생성 코드를 호스트에서 실행하면 서버 파일과 환경변수에 접근할 수 있었습니다. 컨테이너 기동 대기까지 실행 시간으로 세면 정상 답안도 시간 초과로 볼 수 있습니다.",
        "task": "실행 경로를 통합하고 코드 실행 실패와 인프라 장애를 구분했습니다.",
        "action": [
          "두 코드 실행 경로를 **네트워크 없음, 비루트, 읽기 전용 컨테이너**로 통합했습니다. 호스트 마운트와 환경변수 전달을 차단하고 CPU, 메모리, 프로세스 수, 출력을 제한했습니다.",
          "준비 신호 뒤부터 실행 시간을 재고, 시간 초과 시 컨테이너와 자식 프로세스를 정리했습니다. Docker 장애는 호스트 실행으로 우회하지 않습니다."
        ],
        "result": [
          "실제 Docker에서 정상 실행과 **파일, 환경변수, 네트워크 접근 제한**, 자원 한도와 시간 초과 후 정리를 검증했습니다."
        ],
        "version": "평가 실행 고도화",
        "tags": [
          "Docker",
          "실행 격리",
          "자원 제한"
        ],
        "fields": [
          "backend"
        ],
        "problemTypes": [
          "design",
          "quality",
          "recovery"
        ],
        "actionTitle": "선택과 구현",
        "aliases": []
      },
      {
        "id": "spec-design",
        "title": "부실한 지시를 AI가 대신 보완하던 평가",
        "tags": [
          "LLM-as-a-Judge",
          "명세 평가",
          "평가 설계"
        ],
        "lead": "**생성 모델에는 응시자의 지시만 전달**해, 빠뜨린 요구사항이 평가에 드러나게 했습니다.",
        "situation": "의미 없는 지시를 제출해도 모델이 과제 전문에서 요구사항을 읽고 구현을 완성해 약 80점을 받았습니다.",
        "task": "반복 생성의 일관성뿐 아니라 응시자가 지시를 충분히 작성했는지를 평가하도록 바꿨습니다.",
        "action": [
          "생성 입력에서 과제 전문과 요구사항을 제거했습니다. 채점기는 고정 요구사항을 유지해 응시자가 빠뜨린 내용을 평가합니다.",
          "같은 지시의 여러 생성 결과에서 요구사항 충족, 설계 선택, 반복 일관성을 따로 확인했습니다. 같은 오답을 반복해도 높은 점수가 나오지 않도록 선택의 적절성을 함께 반영했습니다."
        ],
        "result": [
          "생성 모델이 **과제 전문으로 지시의 빈틈을 메우던 경로를 제거**했습니다.",
          "입력에 과제 전문이 섞이지 않도록 회귀 검사로 고정했습니다."
        ],
        "actionTitle": "선택과 구현",
        "note": "가중치와 감점은 설계한 채점 정책이며, 실험으로 최적화한 계수는 아닙니다.",
        "fields": [
          "llm"
        ],
        "problemTypes": [
          "evaluation"
        ],
        "aliases": [
          "overview",
          "scope"
        ],
        "caseGroup": "troubleshooting"
      },
      {
        "id": "judge-parallelism",
        "title": "순차 판정 때문에 길어진 채점 대기",
        "lead": "**독립적인 반복 판정과 평가 축을 병렬 실행**해, 단일 E2E 측정에서 채점 시간을 **약 66.5% 단축**했습니다.",
        "situation": "세 번의 합의 판정과 경계 검사가 차례로 실행되며 대기 시간이 쌓였습니다. 판정 수를 줄이면 평가 조건도 바뀌는 상황이었습니다.",
        "task": "판정 횟수와 합의 규칙을 유지하면서 독립 호출의 대기를 겹쳤습니다.",
        "actionTitle": "선택과 구현",
        "action": [
          "세 번의 반복 판정을 동시에 실행하고, 요구사항 충족과 경계 검사도 병렬로 시작했습니다. 결과를 모은 뒤 기존 규칙으로 점수를 계산합니다.",
          "동기 / 비동기 클라이언트에 호출 제한 시간과 재시도 한도를 적용해 긴 기본 대기가 누적되지 않게 했습니다."
        ],
        "result": [
          "기록된 단일 E2E 측정에서 **22.1초 → 7.4초**, **약 66.5% 단축**했습니다.",
          "판정 횟수와 합의 기준은 유지했습니다."
        ],
        "fields": [
          "llm",
          "backend"
        ],
        "problemTypes": [
          "performance",
          "design"
        ],
        "note": "한 번의 E2E 기록이며 운영 평균이나 p95가 아닙니다. 호출 제한 시간은 60초, 재시도 1회이며 요청 전체 종료 시간과는 구분합니다.",
        "tags": [
          "LLM-as-a-Judge",
          "병렬 처리",
          "응답 지연"
        ],
        "caseGroup": "troubleshooting",
        "aliases": []
      },
      {
        "id": "exam-submission",
        "caseGroup": "troubleshooting",
        "title": "채점 장애와 마감이 겹쳐도 답안 원본 보존",
        "lead": "**원본과 접수 시각을 먼저 커밋**하고, 같은 답안의 재채점과 마감 이후 새 제출을 구분했습니다.",
        "situation": "채점 성공 후에야 답안을 저장하면 모델 장애 때 원본을 잃습니다. 큐에서 기다린 시간 때문에 마감을 넘기거나, 제출한 영역만 평균내 총점이 부풀 수도 있었습니다.",
        "task": "접수, 채점과 시험 종료가 겹쳐도 원본과 점수 계산 기준을 유지했습니다.",
        "action": [
          "답안 원본, 접수 시각을 먼저 저장하고 채점 상태와 실행 권한을 관리했습니다. 같은 원본의 복구는 허용하되, 인계 전 워커의 늦은 결과와 입력 교체는 거절합니다.",
          "**DB 행 잠금과 최신 상태 재조회**로 제출, 채점, 종료 충돌을 제어했습니다. 큐 대기는 접수 시각을 바꾸지 않고, 마감 후 새 입력과 종료 후 결과 변경은 차단합니다.",
          "총점은 **전체 5개 영역을 분모**로 계산하고 채점 실패와 미제출을 구분했습니다. 개발 과제는 저장된 실행 결과를 제출해 최종 제출 때 코드가 다시 생성되지 않게 했습니다."
        ],
        "result": [
          "당시 PostgreSQL 검사에서 **중복 제출, 마감 경계, 재채점, 종료 충돌**을 검증했습니다.",
          "부분 응시가 종합 만점이 되거나 제출 때 코드가 바뀌는 경로를 막았습니다."
        ],
        "note": "원본 저장, 동시성과 점수 정책의 구현 결과입니다. 실제 유료 모델을 포함한 운영 부하 검증 결과는 아닙니다.",
        "version": "모의고사 실행 고도화",
        "tags": [
          "PostgreSQL",
          "답안 보존",
          "동시성 제어"
        ],
        "fields": [
          "backend",
          "llm"
        ],
        "problemTypes": [
          "quality",
          "recovery",
          "evaluation"
        ],
        "actionTitle": "선택과 구현",
        "aliases": []
      }
    ],
    "evidence": [
      "https://github.com/kingrangE/GAUDI/commit/8b13e1a229",
      "https://github.com/kingrangE/GAUDI/commit/2dcd8be57b",
      "https://github.com/kingrangE/GAUDI/commit/40918c6294",
      "https://github.com/kingrangE/GAUDI/commit/5a9c94ed1a",
      "https://github.com/kingrangE/GAUDI/commit/e6f1a9fbb6",
      "https://github.com/kingrangE/GAUDI/blob/main/backend/feature_demo/limits.py",
      "https://github.com/kingrangE/GAUDI/blob/main/backend/feature_demo/meter.py",
      "https://github.com/kingrangE/GAUDI/blob/main/backend/feature_demo/slots.py"
    ],
    "highlights": [
      "응시자의 지시가 부실해도 AI가 과제 설명을 보고 부족한 내용을 대신 채웠습니다. **생성 AI에는 응시자의 지시만 전달하고 평가 단계에서 과제 요구사항과 비교**하도록 나눠, 지시문의 부족한 부분이 평가에 드러나게 했습니다.",
      "반복 요청과 여러 작업자의 동시 호출로 유료 사용량이 예산을 넘을 수 있었습니다. **PostgreSQL에서 실행 접수와 비용 예약을 함께 처리하고 호출 후 실제 사용량을 정산**했습니다. 사용량이 불명확하면 임의로 환급하지 않습니다."
    ],
    "projectContext": "3인 팀 프로젝트 / SWAI 해커톤 대상",
    "stack": [
      "Python",
      "TypeScript",
      "FastAPI",
      "Next.js",
      "PostgreSQL"
    ]
  },
  {
    "source": "https://app.notion.com/p/40eab4402a31805cb280d05ea385c0ae",
    "sourceReviewed": "2026-11-17",
    "slug": "meeting-assistant",
    "group": "솔브레인 인턴",
    "name": "MeetNote",
    "subtitle": "다국어 자막과 회의록을 만들고 이전 회의의 결정 근거를 찾아주는 회의 도구",
    "category": "음성 AI 서비스",
    "categories": [
      "llm",
      "product"
    ],
    "organization": "솔브레인 인턴 / 회사 프로젝트",
    "period": "2026.04–06",
    "role": "서비스 제안 / 음성 처리, 회의록과 검색 1인 개발",
    "status": "1인 개발",
    "summary": "직접 제안해 1인 개발한 다국어 회의 지원 서비스를 팀과 그룹사 다국적 임원 회의에 적용했습니다. 자막이 밀리면 오래된 음성 구간을 건너뛰고, 회의록은 별도로 보존한 전체 녹음에서 작성하도록 경로를 나눴습니다. 이후에는 회의 간 결정 변경을 원문 근거와 사용자 승인으로 연결하고, 원문이 바뀌면 기존 연결을 무효화하도록 고도화했습니다.",
    "decision": "자막 대기열이 차면 오래된 음성 구간을 건너뛰었습니다. 건너뛴 내용도 회의록에 반영할 수 있도록 전체 녹음은 별도로 보존했습니다.",
    "tags": [
      "Python",
      "LLM",
      "실시간 음성 처리",
      "SQLite / FTS5",
      "STT",
      "비동기 처리",
      "Human-in-the-loop"
    ],
    "url": null,
    "flow": [
      "녹음, 4개 국어 자막",
      "전체 녹음본 전사",
      "회의록, 후속 할 일 추출",
      "저장, 검색, 이전 회의 참조"
    ],
    "sections": [
      {
        "id": "latency",
        "title": "밀린 자막과 회의록 원본의 처리 기준 분리",
        "tags": [
          "STT / TTS",
          "실시간 처리",
          "큐 설계"
        ],
        "lead": "**실시간 자막 큐는 제한**하고, 회의록에 쓸 **전체 녹음은 별도로 보존**했습니다.",
        "situation": "밀린 음성을 모두 자막으로 처리하면 화면이 현재 발화를 따라가지 못합니다. 그렇다고 같은 기준으로 원본까지 버리면 회의록 내용이 빠집니다.",
        "task": "지금 보여줄 자막과 나중에 전사할 원본을 용도에 따라 나눴습니다.",
        "action": [
          "자막 전송 대기열의 크기를 제한하고 밀리면 오래된 청크를 건너뛰어 최신 발화를 따라가게 했습니다.",
          "전체 녹음은 별도 경로로 유지해, 회의 종료 후 정식 전사에는 자막 큐에서 빠진 구간도 사용할 수 있게 했습니다."
        ],
        "result": [
          "자막 지연을 따라잡는 처리와 **회의록 원본 보존을 별도 기준으로 운영**하도록 했습니다."
        ],
        "aliases": [
          "overview"
        ],
        "actionTitle": "선택과 구현",
        "fields": [
          "backend"
        ],
        "problemTypes": [
          "performance",
          "design"
        ],
        "caseGroup": "design"
      },
      {
        "id": "caption-alignment",
        "title": "언어별로 늦게 도착하는 자막 정렬",
        "tags": [
          "실시간 음성 처리",
          "동시성 제어",
          "다국어"
        ],
        "lead": "**발화의 종료와 번역 보완 시점을 분리**해, 뒤늦은 번역이 다음 발화와 섞이지 않게 했습니다.",
        "situation": "여러 언어의 자막은 같은 발화라도 도착 시점이 달랐습니다. 새 문장이 먼저 들어오면 이전 번역과 잘못 묶일 수 있었습니다.",
        "task": "발화 단위의 묶음을 유지하면서 지연된 언어 결과를 보완했습니다.",
        "actionTitle": "선택과 구현",
        "action": [
          "발화 종료 신호와 문장 경계를 기준으로 자막 묶음을 정하고, 언어별 마지막 결과와 완성 상태를 따로 관리했습니다.",
          "다음 발화가 시작돼도 늦게 온 이전 번역은 해당 발화에 반영하도록 보완 시점을 분리했습니다."
        ],
        "result": [
          "**같은 발화의 언어별 자막을 함께 표시**하고, 도착 순서 때문에 다른 발화와 섞이는 경로를 줄였습니다."
        ],
        "fields": [
          "backend"
        ],
        "problemTypes": [
          "quality",
          "design"
        ],
        "caseGroup": "design",
        "aliases": []
      },
      {
        "id": "reviewed-knowledge",
        "title": "원문이 바뀌면 승인된 회의 관계도 다시 검토",
        "lead": "**양쪽 원문의 인용 구간과 버전, 사용자 승인**을 저장해, 오래된 근거로 결정 이력을 연결하지 않게 했습니다.",
        "situation": "비슷한 안건이 나왔다는 이유로 이전 결정이 바뀌었다고 연결하면 회의 결론을 오해할 수 있습니다. 승인 후 원문이 수정되는 경우도 고려해야 했습니다.",
        "task": "AI의 관계 제안과 승인된 지식을 나누고, 수정된 원문에 맞춰 검색 근거를 갱신했습니다.",
        "actionTitle": "선택과 구현",
        "action": [
          "같은 프로젝트의 이전 회의와 현재 회의에서 **실제로 존재하는 인용 구간**을 확인했습니다. AI 제안은 바로 그래프에 넣지 않고 사용자가 양쪽 원문을 보고 승인하도록 했습니다.",
          "승인 상태와 원문 스냅샷은 **SQLite 원장**에 보존하고, **Neo4j**는 승인된 관계의 조회 모델로 사용했습니다. 그래프는 원장에서 다시 구성할 수 있습니다.",
          "조회 전과 긴 모델 호출 뒤에 원문 버전을 대조했습니다. 문서 재작성, 삭제로 근거가 바뀌면 관련 승인도 무효화하고, 원장과 그래프의 세대가 다르면 다시 동기화합니다."
        ],
        "result": [
          "AI 제안과 **사람이 승인한 관계를 구분**해 결정 이력과 근거 질의에 사용합니다.",
          "원문이 바뀌면 오래된 관계를 그대로 답변 근거로 쓰지 않도록 했습니다."
        ],
        "fields": [
          "data",
          "rag",
          "llm",
          "dba"
        ],
        "problemTypes": [
          "design",
          "quality",
          "recovery"
        ],
        "version": "추가 고도화 / 로컬 회의 지식 그래프",
        "tags": [
          "SQLite / FTS5",
          "검색 설계",
          "태그 기반 조회",
          "스트리밍",
          "비동기 처리",
          "사용자 흐름",
          "Neo4j",
          "SQLite",
          "원문 버전",
          "승인 기반 검색"
        ],
        "caseGroup": "design",
        "aliases": [
          "local-search",
          "action-items",
          "previous-context",
          "section-rewrite",
          "local-search-title",
          "section-rewrite-title"
        ]
      },
      {
        "id": "long-audio",
        "title": "분할 전사 결과의 원본 시각과 화자 복원",
        "tags": [
          "STT",
          "청크 처리",
          "데이터 정합성"
        ],
        "lead": "**청크 시작 시각을 더하고 전체 녹음의 화자 구분과 결합**해, 긴 회의도 원본 위치로 다시 들을 수 있게 했습니다.",
        "situation": "긴 음성을 나눠 전사하면 각 결과가 청크의 처음부터 시간을 셉니다. 청크마다 화자를 따로 구분하면 같은 사람의 표기도 달라질 수 있습니다.",
        "task": "분할 처리한 텍스트를 원본 녹음의 시간축과 화자 정보로 합쳤습니다.",
        "actionTitle": "선택과 구현",
        "action": [
          "OpenAI 대체 전사 경로에서 무음 구간을 우선해 나누고, 각 조각이 원본에서 시작한 시각을 보관했습니다. 무음이 없으면 목표 길이에서 분할합니다.",
          "전사 구간에 **원본 시작 오프셋**을 더했습니다. 화자 분리는 전체 녹음에 한 번 수행하고 전사 구간과 가장 많이 겹치는 화자를 연결했습니다.",
          "문장, 시각, 화자를 함께 저장해 재열람과 해당 음성 위치 재생에 사용했습니다."
        ],
        "result": [
          "분할 음성의 전사 결과를 **원본 시간축과 화자 정보로 복원**해 사용할 수 있습니다."
        ],
        "fields": [
          "backend"
        ],
        "problemTypes": [
          "quality"
        ],
        "caseGroup": "troubleshooting",
        "aliases": []
      }
    ],
    "highlights": [
      "처리하지 못한 음성이 쌓이면 **4개 국어 자막**이 현재 발화를 따라가지 못했습니다. 오래된 자막 대기 음성은 건너뛰고, 회의록은 **별도로 보존한 전체 녹음으로 작성**해 실시간 자막과 회의 기록을 나눠 처리했습니다.",
      "비슷한 안건이 다시 등장하면 AI가 이전 결정이 바뀌었다고 연결할 수 있었습니다. **두 회의의 원문을 확인해 승인한 관계만 Neo4j 검색에 사용**하고, 원문이 바뀌면 기존 승인과 생성 중인 답변을 무효화했습니다."
    ],
    "projectContext": "회사 프로젝트 / 팀과 그룹사 임원 회의 적용",
    "stack": [
      "Python",
      "Flet",
      "Neo4j",
      "SQLite",
      "OpenAI"
    ]
  },
  {
    "source": "https://app.notion.com/p/40eab4402a31803ab86de76618d7e5e4",
    "sourceReviewed": "2026-11-17",
    "slug": "sap2bom",
    "group": "솔브레인 인턴",
    "name": "SAP2BOM",
    "subtitle": "SAP 생산 실적으로 관세 환급에 필요한 실제 원재료 소요량을 계산하는 도구",
    "category": "제조 데이터 처리 / 업무 자동화",
    "categories": [
      "data",
      "product"
    ],
    "organization": "솔브레인 인턴 / 회사 프로젝트",
    "period": "2026.03–04",
    "role": "SCM 업무 분석 / SAP 수집, BOM 계산과 검토 도구 1인 개발",
    "status": "1인 개발",
    "summary": "SAP 생산 실적과 표준 BOM을 바탕으로 관세 환급에 필요한 실제 원재료 소요량을 계산하는 데스크톱 앱을 1인 개발했습니다. 반제품의 의존 관계에 맞춘 계산 순서와 Excel 자동화로 당시 업무 소요를 30인일 이상에서 7인일 이하로 줄이는 데 기여했습니다. 최종값과 하위 반제품의 계산 근거를 함께 제공하고, 자재 병합은 담당자가 검토하도록 했습니다.",
    "decision": "상위 제품에 필요한 반제품부터 계산하도록 순서를 정했습니다. 순환 의존이 있으면 관련 자재와 합계의 한계를 사용자에게 알렸습니다.",
    "tags": [
      "Python",
      "의존성 그래프",
      "SAP Scripting",
      "Excel COM",
      "LLM",
      "Human-in-the-loop",
      "성능 최적화",
      "검토 기록"
    ],
    "url": null,
    "flow": [
      "SAP 실적, 표준 BOM 수집",
      "자재 매칭, 사용자 검토",
      "반제품 의존성에 따른 역산",
      "실질 BOM, 산출 근거 저장"
    ],
    "sections": [
      {
        "id": "dependency",
        "title": "반제품 의존 관계에 따라 계산 순서 결정",
        "tags": [
          "위상 정렬",
          "의존성 설계",
          "업무 자동화",
          "데이터 계보",
          "업무 규칙",
          "BOM 역산"
        ],
        "lead": "**하위 반제품부터 계산한 결과를 상위 제품에 반영**해, 원재료 소요량을 역산했습니다.",
        "situation": "완제품의 원재료 투입량을 계산하려면 그 안에 들어간 반제품의 실제 BOM이 먼저 필요했습니다. 파일에 나온 순서대로 계산할 수는 없었습니다.",
        "task": "생산품의 투입 관계로 계산 순서를 정하고 결과의 근거도 함께 내보냈습니다.",
        "action": [
          "제품과 반제품의 의존 그래프를 만들고 **깊이 우선 탐색**으로 필요한 하위 결과부터 준비했습니다.",
          "하위 반제품의 원재료 계수에 실제 투입량을 반영해 상위 제품의 소요량으로 환산했습니다. 결과에는 계산에 사용한 반제품의 개별 BOM도 함께 출력합니다.",
          "정상 자기 참조와 반제품 사이의 순환 의존을 구분했습니다. 순환이 있으면 관련 자재와 일부 합계의 불확실성을 사용자에게 알립니다."
        ],
        "result": [
          "BOM 역산 업무를 **30인일 이상 → 7인일 이하**로 줄인 자동화에 기여했습니다."
        ],
        "note": "전체 자동화의 당시 SCM 업무 기록 기준입니다. 의존 관계 계산 하나만의 시간 절감률은 아닙니다.",
        "aliases": [
          "overview",
          "bom-trace",
          "bom-trace-title"
        ],
        "actionTitle": "선택과 구현",
        "fields": [
          "data"
        ],
        "problemTypes": [
          "design",
          "quality"
        ],
        "caseGroup": "design"
      },
      {
        "id": "protected-excel",
        "title": "보호된 Excel은 전용 스레드에서 처리",
        "tags": [
          "Excel COM",
          "자원 관리",
          "I/O 설계"
        ],
        "lead": "**일반 파일은 openpyxl, 보호된 파일은 Excel COM의 전용 STA 작업 큐**로 나눴습니다.",
        "situation": "일반 라이브러리로 열 수 없는 보호된 파일은 Excel 자체가 필요했습니다. 여러 스레드에서 같은 COM 객체를 다루면 실행이 불안정해질 수 있었습니다.",
        "task": "Excel 의존 구간만 분리해 기존 계산 흐름에서 안전하게 호출하도록 했습니다.",
        "actionTitle": "선택과 구현",
        "action": [
          "일반 XLSX는 openpyxl로 처리하고, DRM / IRM 보호 파일 등 Excel이 필요한 경로만 **전용 STA 스레드**에 넘겼습니다.",
          "COM 초기화, 객체 생성, 작업, 종료를 같은 스레드에서 관리했습니다. 호출자는 큐로 작업을 전달하고 완료 결과나 예외를 돌려받습니다."
        ],
        "result": [
          "보호 파일 처리에 필요한 **Excel COM의 실행 스레드와 수명주기를 한곳에서 관리**하도록 했습니다."
        ],
        "fields": [
          "data"
        ],
        "problemTypes": [
          "design"
        ],
        "caseGroup": "design",
        "aliases": []
      },
      {
        "id": "review-memory",
        "title": "검토 완료와 자재 병합 승인 분리",
        "tags": [
          "LLM",
          "Human-in-the-loop",
          "캐시 설계",
          "검토 기록",
          "멱등성",
          "Product Engineering"
        ],
        "lead": "**확인 이력과 계산에 적용할 병합 규칙을 따로 저장**해, 검토했다는 이유로 자재가 합쳐지지 않게 했습니다.",
        "situation": "같은 미매칭 자재를 매번 다시 확인해야 했고, 확인 완료를 곧 병합 승인으로 해석하면 실제 소요량 계산이 달라질 수 있었습니다.",
        "task": "반복 검토를 줄이면서 사용자의 판단이 계산에 반영되는 기준을 명확히 했습니다.",
        "actionTitle": "선택과 구현",
        "action": [
          "플랜트, 생산품, 원재료 코드 또는 정규화한 이름으로 검토 대상을 식별했습니다. 다른 제품의 확인 이력을 그대로 재사용하지 않습니다.",
          "**검토 완료 상태와 병합 매핑을 별도 보존**했습니다. 새 후보만 다시 보여주고 실제 계산에는 저장된 병합 규칙을 적용합니다.",
          "규칙으로 풀리지 않는 이름만 AI의 동일 자재 제안으로 보완했습니다. 최종 판단은 사람이 하며, 기록과 매핑은 필요할 때 각각 초기화할 수 있습니다."
        ],
        "result": [
          "**검토 완료가 자동 병합으로 해석되지 않도록** 했습니다.",
          "이미 확인한 자재와 새 검토 후보를 구분해 반복 확인을 줄였습니다."
        ],
        "fields": [
          "data",
          "llm"
        ],
        "problemTypes": [
          "design",
          "quality"
        ],
        "caseGroup": "design",
        "aliases": [
          "material-matching",
          "lifecycle",
          "material-matching-title"
        ]
      },
      {
        "id": "sap-session",
        "title": "병렬 다운로드가 같은 SAP 세션을 충돌시키는 문제",
        "tags": [
          "SAP Scripting",
          "장애 대응",
          "동시성 제어"
        ],
        "lead": "**실제 SAP GUI 실행은 직렬화**하고, 결과 없음과 일시적인 실패의 재시도 범위를 나눴습니다.",
        "situation": "자재별 다운로드는 나눌 수 있어도 조작하는 SAP GUI 세션은 하나였습니다. 여러 스크립트가 동시에 조작하면 공유 메모리 오류가 반복됐습니다.",
        "task": "공유 세션의 제약을 실행 정책에 반영하고, 없는 데이터를 계속 기다리지 않게 했습니다.",
        "actionTitle": "선택과 구현",
        "action": [
          "실제 SAP 실행은 동시성 설정과 무관하게 **한 번에 하나씩 처리**했습니다. 독립 프로세스인 모의 실행에서만 병렬 경로를 허용합니다.",
          "기본, 보조 플랜트를 각각 조회한 뒤 둘 다 데이터가 없으면 종료했습니다. 결과 없음과 복구할 수 있는 대화상자 오류를 구분해 같은 조회를 반복하지 않았습니다."
        ],
        "result": [
          "단일 SAP 세션을 여러 스크립트가 동시에 조작하는 경로를 제거했습니다.",
          "**양쪽 플랜트에 없는 데이터는 반복 재시도하지 않도록** 했습니다."
        ],
        "fields": [
          "data"
        ],
        "problemTypes": [
          "recovery",
          "design"
        ],
        "caseGroup": "troubleshooting",
        "aliases": []
      },
      {
        "id": "excel",
        "title": "다운로드 대기 단축 후 쌓인 Excel 메모리",
        "tags": [
          "성능 최적화",
          "Producer–Consumer",
          "자원 관리",
          "위젯 재사용",
          "지연 생성"
        ],
        "lead": "**다운로드와 새 Excel 프로세스 정리를 병행**해, 종료 대기를 줄인 뒤 생긴 메모리 누적을 처리했습니다.",
        "situation": "Excel 종료를 마지막으로 미루자 건당 다운로드는 빨라졌지만 약 200개 인스턴스가 쌓여 메모리가 약 20GB까지 늘었습니다.",
        "task": "매 다운로드를 종료 대기로 막지 않으면서 불필요한 인스턴스를 정리했습니다.",
        "action": [
          "SAP 다운로드는 순서대로 진행하고 별도 백그라운드 작업이 이번 실행에서 새로 열린 Excel 프로세스를 찾아 종료하게 했습니다.",
          "실행 전부터 열린 프로세스는 구분해 보존했습니다. 여러 프로세스는 묶어서 정리하고, 대기 중에도 종료 요청에 반응하도록 했습니다."
        ],
        "result": [
          "종료를 뒤로 미룬 중간 실험에서 건당 다운로드 **20초 이상 → 5초 미만**을 기록했습니다.",
          "이후 **다운로드와 프로세스 정리를 병행**해 종료 대기와 마지막 일괄 정리의 문제를 함께 다뤘습니다."
        ],
        "actionTitle": "선택과 구현",
        "fields": [
          "data"
        ],
        "problemTypes": [
          "performance"
        ],
        "note": "20초 → 5초 미만은 메모리 누적이 발생한 중간 실험입니다. 백그라운드 정리 후 전체 시간이나 최종 메모리 감소율로 환산하지 않았습니다.",
        "caseGroup": "troubleshooting",
        "aliases": [
          "rendering",
          "settings-save",
          "rendering-title"
        ]
      }
    ],
    "highlights": [
      "완제품 계산에 필요한 반제품 자료가 준비되지 않으면 계산 순서가 꼬였습니다. **제품 간 의존 관계를 따라 하위 반제품부터 계산하고 SAP 수집과 Excel 처리를 자동화**해, 업무 소요를 **30인일 이상 → 7인일 이하**로 줄이는 데 기여했습니다.",
      "Excel 작업의 스레드 충돌과 종료 대기로 다운로드가 늦어졌습니다. **Excel COM 조작을 전용 STA 스레드로 모으고 다운로드와 프로세스 정리를 분리**해, 충돌과 Excel 누적에 대응했습니다."
    ],
    "projectContext": "회사 프로젝트 / BOM 역산 업무 30인일 이상 → 7인일 이하로 단축에 기여",
    "stack": [
      "Python",
      "CustomTkinter",
      "Excel COM",
      "SAP Scripting"
    ]
  },
  {
    "source": "https://app.notion.com/p/40eab4402a31806eb38fc5fe53e2653d",
    "sourceReviewed": "2026-11-17",
    "slug": "hr-cbt",
    "group": "솔브레인 인턴",
    "name": "직무전문성 평가 CBT",
    "subtitle": "사내 평가의 응시와 답안 보존, 서술형 AI 채점을 연결하는 서비스",
    "category": "평가 플랫폼",
    "categories": [
      "data",
      "llm",
      "product"
    ],
    "organization": "솔브레인 인턴 / 회사 프로젝트",
    "period": "2026.04–05",
    "role": "평가 웹 / 답안 보존 / 비동기 LLM 채점",
    "status": "1인 개발",
    "summary": "사내 평가의 답안 보존과 비동기 LLM 채점을 개발했습니다. 답안을 먼저 저장한 뒤 별도 워커에서 서술형을 채점하고, 자동저장과 최종 제출이 겹칠 때도 기존 답안을 갱신하도록 했습니다. 조회 캐시 장애에는 반복 연결을 잠시 차단하고 원본 DB로 우회합니다.",
    "decision": "답안 저장을 먼저 확정한 뒤 서술형 AI 채점을 별도 워커에서 처리합니다. 자동저장과 제출 재요청은 기존 답안과 결과를 재사용하고, 조회 캐시 장애는 DB로 우회합니다.",
    "tags": [
      "PostgreSQL",
      "Redis",
      "LLM-as-a-Judge",
      "비동기 처리",
      "멱등성",
      "성능 최적화",
      "도구 호출",
      "운영 설계",
      "권한 설계",
      "관측성",
      "비동기 DB"
    ],
    "url": null,
    "flow": [
      "평가 배정 / 자유 학습",
      "자동저장, 제출",
      "비동기 채점",
      "평가 결과"
    ],
    "sections": [
      {
        "id": "grading",
        "title": "답안 저장과 AI 채점의 처리 경계",
        "tags": [
          "비동기 처리",
          "Redis",
          "LLM-as-a-Judge"
        ],
        "lead": "**답안을 먼저 커밋하고 RQ 워커에서 서술형을 채점**해, 모델 대기가 답안 보존을 막지 않게 했습니다.",
        "situation": "모델이나 네트워크가 느릴 때 채점과 제출을 한 요청에 묶으면, 점수뿐 아니라 제출 원본까지 불확실해질 수 있었습니다.",
        "task": "응시 기록의 보존과 채점 완료를 분리하고 상태를 사용자에게 보여줬습니다.",
        "action": [
          "객관식, OX는 즉시 채점하고, 서술형은 **채점 대기 상태로 저장한 뒤 Redis/RQ 작업을 예약**했습니다.",
          "워커는 문항의 기준으로 채점하고 점수 범위를 검증했습니다. 기준 누락이나 채점 실패는 완료 점수와 구분해 관리합니다.",
          "결과 화면은 대기, 실패, 완료 상태를 표시하고 채점이 끝나면 총점을 갱신하게 했습니다."
        ],
        "result": [
          "AI 채점 응답을 기다리지 않고 **답안 저장을 먼저 확정**하도록 했습니다.",
          "결과 화면에서 **채점 대기, 실패, 완료를 구분**할 수 있습니다."
        ],
        "aliases": [
          "overview",
          "async-database",
          "incremental",
          "incremental-title",
          "aggregate",
          "aggregate-title",
          "operations",
          "operations-title",
          "analytics-tools",
          "analytics-tools-title"
        ],
        "actionTitle": "선택과 구현",
        "fields": [
          "llm",
          "backend"
        ],
        "problemTypes": [
          "recovery",
          "design"
        ],
        "caseGroup": "design"
      },
      {
        "id": "autosave",
        "title": "자동저장과 최종 제출이 같은 답안을 만드는 문제",
        "tags": [
          "자동저장",
          "멱등성",
          "사용자 흐름"
        ],
        "lead": "**응시, 문항 조합으로 기존 답안을 갱신**하고, 제출 재요청에는 기존 결과를 반환했습니다.",
        "situation": "새로고침으로 답안을 잃는 문제를 막으려 자동저장을 추가했지만, 최종 제출과 동시에 같은 답안을 생성하는 경쟁도 고려해야 했습니다.",
        "task": "재접속 복원과 최종 제출이 중복 행을 만들지 않게 했습니다.",
        "action": [
          "입력이 1.5초 멈추면 서버에 저장하고 브라우저에 복사본을 남겼습니다. 재접속 때 브라우저 작성 내용을 우선 복원하고 차이를 서버에 보냅니다.",
          "**PostgreSQL의 응시, 문항 조합**으로 기존 답안을 갱신했습니다. 제출 직전에는 예약된 자동저장을 취소하고 미응답 문항만 보충합니다.",
          "이미 제출한 응시의 재요청에는 기존 결과를 반환했습니다."
        ],
        "result": [
          "재접속 시 작성 내용을 복원하고, **제출 재요청으로 답안 행이 중복 생성되지 않도록** 했습니다."
        ],
        "aliases": [
          "submission"
        ],
        "actionTitle": "선택과 구현",
        "fields": [
          "backend",
          "dba"
        ],
        "problemTypes": [
          "recovery",
          "quality"
        ],
        "caseGroup": "troubleshooting"
      },
      {
        "id": "cache-fallback",
        "title": "Redis 조회 장애가 같은 연결 실패를 반복하는 문제",
        "tags": [
          "Redis",
          "장애 대응",
          "캐시 무효화"
        ],
        "lead": "**30초 회로 차단과 DB 우회**를 적용해, 캐시 장애 중에도 조회를 이어가게 했습니다.",
        "situation": "읽기 캐시가 중단됐는데 모든 요청이 다시 연결을 시도하면 같은 실패와 대기가 반복됩니다.",
        "task": "원본으로 조회를 이어가되 장애 의존성에 대한 반복 접근을 제한했습니다.",
        "actionTitle": "선택과 구현",
        "action": [
          "캐시 조회가 실패하면 DB로 우회하고 **30초 동안 캐시 연결 시도를 쉬도록** 했습니다.",
          "데이터 변경 시에는 관련 캐시 묶음의 버전을 바꿔, 장애 복구 뒤에도 수정 전 결과를 쓰지 않게 했습니다."
        ],
        "result": [
          "**조회 캐시 장애 시 DB 조회로 업무를 이어가고**, 갱신 후에는 새 버전의 결과를 사용합니다."
        ],
        "fields": [
          "backend"
        ],
        "problemTypes": [
          "recovery",
          "performance"
        ],
        "caseGroup": "troubleshooting",
        "note": "읽기 캐시에 적용한 정책입니다. 채점 작업을 전달하는 Redis 큐에도 같은 우회가 적용된다는 의미는 아닙니다.",
        "aliases": []
      }
    ],
    "highlights": [
      "AI 채점을 기다리다가 답안 제출까지 실패할 수 있었습니다. **답안을 먼저 저장하고 Redis 작업 큐로 LLM 채점을 분리**한 뒤, 결과 화면에서 채점 대기, 실패와 완료를 구분하도록 했습니다.",
      "자동저장과 최종 제출이 동시에 같은 답안을 만들 수 있었습니다. **PostgreSQL에서 응시 건과 문항이 같으면 기존 답안을 갱신하고 제출 재요청에는 기존 결과를 반환**해, 중복 답안 생성을 막았습니다."
    ],
    "projectContext": "회사 프로젝트 / 솔브레인 인턴 / 1인 개발",
    "stack": [
      "Python",
      "TypeScript",
      "FastAPI",
      "Next.js",
      "PostgreSQL",
      "Redis"
    ]
  },
  {
    "source": "https://app.notion.com/p/40eab4402a3180d08f62c22bd677fa3e",
    "sourceReviewed": "2026-11-17",
    "slug": "image-to-3d",
    "group": "왓츠랩 인턴",
    "name": "단일 이미지 기반 3D 생성",
    "subtitle": "정면 사진 한 장을 움직일 수 있는 3D 오브젝트로 바꾸는 생성 파이프라인",
    "category": "3D Vision",
    "categories": [
      "ml"
    ],
    "organization": "왓츠랩 인턴 / 회사 프로젝트",
    "period": "인턴십 2023.12–2025.02",
    "role": "3D 재구성 / 생성 시점 조정 / 자동 리깅",
    "status": "1인 개발",
    "summary": "정면 T 포즈 이미지 한 장으로 움직일 수 있는 3D 오브젝트를 생성합니다. 모델 재학습 없이 3D 재구성에 쓰는 전후면 이미지 수와 각도 분포를 조정했습니다. 당시 내부 실험에서 SSIM을 0.66에서 0.75로 높였습니다.",
    "decision": "3D 재구성에 사용할 이미지의 방향과 개수를 바꿔, 당시 내부 실험의 SSIM을 0.66에서 0.75로 개선했습니다.",
    "tags": [
      "Python",
      "3D Reconstruction",
      "Mediapipe",
      "Blender",
      "성능 최적화"
    ],
    "url": null,
    "flow": [
      "T 포즈 이미지 1장",
      "다시점 이미지 생성",
      "3D Reconstruction",
      "AutoRigging"
    ],
    "sections": [
      {
        "id": "rigging",
        "caseGroup": "design",
        "title": "생성한 3D를 움직일 수 있는 파일로 연결",
        "lead": "**MediaPipe 관절 추정과 Blender 자동 리깅**을 연결해, 사진 입력부터 움직이는 오브젝트 출력까지 구성했습니다.",
        "situation": "3D 표면을 생성하는 것만으로는 VR에서 움직일 수 있는 인물 파일이 완성되지 않았습니다.",
        "task": "한 장의 입력으로 생성한 모델에 움직임을 위한 뼈대를 자동으로 부여했습니다.",
        "action": [
          "**MediaPipe의 관절 추정 결과와 Blender Python 처리**를 연결하는 자동 리깅 알고리즘을 구현했습니다.",
          "3D 재구성 결과에 뼈대를 부여한 뒤 움직일 수 있는 오브젝트 파일로 내보내도록 파이프라인을 구성했습니다."
        ],
        "result": [
          "정면 T 포즈 이미지 **한 장에서 움직일 수 있는 3D 파일까지** 생성하는 흐름을 1인 개발했습니다."
        ],
        "tags": [
          "MediaPipe",
          "Blender",
          "자동 리깅"
        ],
        "fields": [
          "ml"
        ],
        "problemTypes": [
          "design"
        ],
        "actionTitle": "선택과 구현",
        "aliases": []
      },
      {
        "id": "sampling",
        "title": "정면 사진 한 장으로 만든 3D의 후면 표현 보완",
        "tags": [
          "3D Reconstruction",
          "성능 최적화",
          "샘플링 설계"
        ],
        "lead": "**생성 이미지의 수와 각도 분포를 조정**해, 재학습 없이 이미지 유사도 **약 13.6% 향상**을 기록했습니다.",
        "situation": "One-2-3-45로 정면 T 포즈 한 장을 3D로 만들었지만 후면 표현이 부족했습니다. 정면에는 원본이 있어도 후면에는 같은 기준 이미지가 없었습니다.",
        "task": "모델을 다시 학습하기 전에 재구성 입력을 만드는 과정을 바꿨습니다.",
        "action": [
          "논문과 코드를 따라 생성 흐름을 확인하고, 전면 8장, 후면 4장으로 기울어진 시점 배분을 조정했습니다.",
          "전후면을 각각 **12장**, 수평 회전 **30도 간격**, 고도 **30/60도**로 생성해 3D 재구성에 전달했습니다."
        ],
        "result": [
          "당시 내부 실험에서 **SSIM 0.66 → 0.75**, **약 13.6% 향상**을 기록했습니다."
        ],
        "note": "당시 이미지 유사도 지표이며 전체 3D 형상 품질이나 움직임 정확도의 향상률은 아닙니다.",
        "aliases": [
          "selection",
          "overview"
        ],
        "actionTitle": "선택과 구현",
        "fields": [
          "ml"
        ],
        "problemTypes": [
          "design",
          "evaluation"
        ],
        "caseGroup": "troubleshooting"
      }
    ],
    "highlights": [
      "**One-2-3-45**로 정면 사진 한 장에서 3D를 만들 때 후면 표현이 부족했습니다. 전후면 생성 이미지 수와 각도 분포를 조정해, 재학습 없이 이미지 유사도를 **약 13.6% 높였습니다**(당시 내부 실험의 SSIM 0.66 → 0.75).",
      "생성한 3D 모델을 움직이는 파일로 사용하기 위해 **MediaPipe의 관절 추정 결과를 Blender 자동 리깅과 연결**했습니다. 정면 사진 입력부터 움직일 수 있는 오브젝트 출력까지 이어지는 흐름을 구현했습니다."
    ],
    "projectContext": "회사 프로젝트 / 왓츠랩 인턴 / 1인 개발",
    "stack": [
      "Python",
      "One-2-3-45",
      "MediaPipe",
      "Blender"
    ]
  },
  {
    "source": "https://app.notion.com/p/40eab4402a318021963aeb09c19ebf5b",
    "sourceReviewed": "2026-11-17",
    "slug": "cognitive-screening",
    "group": "왓츠랩 인턴",
    "name": "경도 인지 장애 분류 PoC",
    "subtitle": "VR 플레이 기록으로 인지 장애 분류 가능성을 검토한 모델",
    "category": "시계열 분류, XAI",
    "categories": [
      "ml",
      "data"
    ],
    "organization": "왓츠랩 인턴 / 회사 프로젝트",
    "period": "2024.11–2025.02",
    "role": "데이터 정제 / 입력 변수 설계 / 분류 모델 / SHAP",
    "status": "진단 가능성 PoC",
    "summary": "VR 플레이 영상을 관찰하고 데이터를 탐색해 반복 수행의 영향을 확인한 뒤 정제 기준과 입력 변수를 바꿨습니다. 원본 기록을 먼저 분할하고 구간별 증강을 적용했으며, 축별 움직임과 시간 관계를 모델에 반영했습니다. PoC 내부 평가의 최종 재현율은 83%로 목표 75%를 넘었습니다.",
    "decision": "플레이 영상과 반복 수행 이력을 분석해 데이터 정제 기준을 바꾸고, 분류에 필요한 입력 변수를 추가했습니다.",
    "tags": [
      "Python",
      "Transformer",
      "SHAP",
      "데이터 품질"
    ],
    "url": null,
    "flow": [
      "VR 플레이 데이터",
      "영상 관찰, EDA",
      "피처, 윈도 구성",
      "Transformer 분류, SHAP"
    ],
    "sections": [
      {
        "id": "split",
        "title": "같은 원본이 학습과 평가에 섞이지 않는 증강",
        "tags": [
          "데이터 증강",
          "데이터 누출 방지",
          "시계열"
        ],
        "lead": "**원본을 8:1:1로 먼저 분할한 뒤 각 집합 안에서 구간을 잘라** 데이터를 약 3~4배 늘렸습니다.",
        "situation": "정제로 자료가 줄었지만 구간을 먼저 증강한 뒤 무작위 분할하면 같은 플레이의 겹치는 구간이 학습과 평가에 나뉠 수 있었습니다.",
        "task": "적은 자료로 학습 구간을 확보하면서 동일 원본의 중복을 막았습니다.",
        "action": [
          "원본 데이터를 학습 / 검증 / 시험으로 **8:1:1 선분할**했습니다. 원본 수가 적어 학습 자료를 확보하는 조건에서 선택한 비율입니다.",
          "각 집합 안에서 **Sliding Window 증강**을 수행했습니다. 같은 원본의 겹치는 구간이 다른 집합으로 이동하지 않도록 순서를 고정했습니다."
        ],
        "result": [
          "원본의 집합 경계를 유지한 채 **약 3~4배의 구간 데이터**를 만들었습니다."
        ],
        "actionTitle": "선택과 구현",
        "fields": [
          "data",
          "ml"
        ],
        "problemTypes": [
          "quality",
          "evaluation"
        ],
        "caseGroup": "design",
        "aliases": []
      },
      {
        "id": "model",
        "title": "움직임 전체의 관계를 학습하고 예측 근거 제공",
        "tags": [
          "Transformer",
          "SHAP",
          "시계열"
        ],
        "lead": "**PyTorch Transformer Encoder와 SHAP**으로 시계열 분류 결과와 변수 영향도를 함께 제공했습니다.",
        "situation": "한 시점의 값보다 전체 플레이의 변화가 중요했고 X / Y / Z축 움직임도 서로 관련돼 있었습니다.",
        "task": "관찰한 시간과 축별 관계를 모델 선택에 반영하고 결과에 영향을 준 변수를 보여줬습니다.",
        "action": [
          "플레이 영상과 EDA에서 확인한 관계를 반영해 **Transformer Encoder 기반 분류 모델**을 개발했습니다.",
          "출력에 분류 기준값을 적용하고 **SHAP으로 변수 영향도**를 계산해 결과와 함께 제공했습니다."
        ],
        "result": [
          "분류 결과와 **예측에 영향을 준 주요 변수**를 함께 확인하는 PoC를 구성했습니다."
        ],
        "actionTitle": "선택과 구현",
        "fields": [
          "ml"
        ],
        "problemTypes": [
          "evaluation",
          "design"
        ],
        "caseGroup": "design",
        "aliases": []
      },
      {
        "id": "diagnosis",
        "title": "모델 변경으로 풀리지 않은 입력 데이터 문제",
        "tags": [
          "EDA",
          "피처 설계",
          "데이터 품질"
        ],
        "lead": "**플레이 영상과 EDA로 반복 수행 효과와 가속도 차이를 확인**해 정제 기준과 입력 변수를 바꿨습니다.",
        "situation": "모델과 학습 전략을 바꿔도 초기 정확도가 0.55를 넘지 못했습니다. 데이터가 만들어진 조건을 다시 살펴야 했습니다.",
        "task": "숫자만 보던 분석에서 실제 플레이를 함께 확인해 입력을 재구성했습니다.",
        "action": [
          "영상을 보고 세운 가설을 EDA로 대조했습니다. **3회 이상 수행한 환자의 움직임이 정상군에 가까워지는 현상**과 반복 시간 패턴을 확인했습니다.",
          "반복 수행 자료의 정제 기준을 바꾸고, 기존 입력에 없던 **Z축 가속도**에서 집단 차이를 찾아 추가했습니다."
        ],
        "result": [
          "정제, 입력 구성, 모델 변경을 거친 내부 평가에서 **재현율 83%**로 목표 **75%**를 넘었습니다."
        ],
        "note": "전체 PoC의 최종 결과이며 개별 변경의 효과를 분리 측정하지 않았습니다. 초기 정확도 55%와 최종 재현율 83%는 다른 지표입니다.",
        "aliases": [
          "overview",
          "features"
        ],
        "actionTitle": "선택과 구현",
        "fields": [
          "data",
          "ml"
        ],
        "problemTypes": [
          "quality",
          "evaluation"
        ],
        "caseGroup": "troubleshooting"
      }
    ],
    "highlights": [
      "모델을 바꿔도 분류가 잘되지 않아 플레이 영상과 데이터를 함께 살폈습니다. **반복 수행의 영향에 맞춰 정제 기준을 바꾸고 Z축 가속도를 추가**하는 등 정제, 입력과 모델을 수정해, 내부 평가에서 **재현율 83%**로 목표 75%를 넘었습니다.",
      "같은 원본에서 자른 구간이 학습과 평가에 섞이지 않도록 **원본을 먼저 분할한 뒤 각 분할 안에서만 구간별로 증강**했습니다. **PyTorch의 Transformer**로 축별 움직임과 시계열 관계를 학습했습니다."
    ],
    "projectContext": "회사 PoC / 내부 평가 재현율 83%, 목표 75% 초과",
    "stack": [
      "Python",
      "PyTorch",
      "Transformer",
      "SHAP"
    ]
  },
  {
    "source": "https://app.notion.com/p/40eab4402a31802c8648fcdfcf247dc5",
    "sourceReviewed": "2026-11-17",
    "slug": "stage-anxiety",
    "group": "왓츠랩 인턴",
    "name": "무대 공포증 VR 서비스",
    "subtitle": "발표 자료를 읽고 예상 질문과 음성 질의응답을 제공하는 VR 서비스",
    "category": "sLLM 서비스",
    "categories": [
      "llm",
      "ml",
      "product"
    ],
    "organization": "왓츠랩 인턴 / 회사 프로젝트",
    "period": "2024.12–2025.02",
    "role": "LLM 학습과 평가 / 백엔드 / 사용자 웹",
    "status": "2인 개발",
    "summary": "발표 자료와 전사본에서 질문을 생성해 VR 환경에 음성으로 전달하는 서비스입니다. 소형 언어 모델의 질문 품질은 LoRA 학습으로 높이고, 이후에도 남은 중복 질문과 개수 미달은 Soft Prompt로 개선했습니다. 음성은 완성된 질문부터 전달하고 수신을 백그라운드로 옮겨 VR 화면이 멈추지 않도록 했습니다.",
    "decision": "LoRA로 질문 품질을 높인 뒤, 중복 질문과 개수 미달 등 남은 지시 이행 문제에 Soft Prompt를 적용했습니다.",
    "tags": [
      "FastAPI",
      "STT / TTS",
      "LoRA",
      "Soft Prompt",
      "LLM-as-a-Judge",
      "비동기 처리"
    ],
    "url": null,
    "flow": [
      "발표 PDF, 전사본",
      "Bllossom-8B 질문 5개",
      "병렬 TTS",
      "Unity 전달"
    ],
    "sections": [
      {
        "id": "lora",
        "title": "LoRA 이후 남은 지시 이행 문제에 Soft Prompt 적용",
        "tags": [
          "LoRA",
          "Soft Prompt",
          "PEFT"
        ],
        "lead": "**질문 품질과 지정 개수 준수를 나눠 학습**해, 내부 평가에서 **품질 57% 향상, 지시 이행 100%**를 기록했습니다.",
        "situation": "Bllossom-8B가 발표 자료를 그대로 되묻고, 질문을 중복 생성하거나 5개보다 적게 출력했습니다. 전체 재학습에는 자원이 부족했습니다.",
        "task": "질문의 수준을 높이는 작업과 남은 지시 이행 문제를 나눠 해결했습니다.",
        "action": [
          "GPT로 만든 전문가 질문 사례 **300개를 수동 검토**하고 학습 280개, 평가 20개로 나눴습니다. **LoRA**로 질문 품질을 높였습니다.",
          "학습 뒤에도 남은 중복, 개수 미달에는 입력 앞의 벡터를 학습하는 **Soft Prompt**를 추가했습니다."
        ],
        "result": [
          "당시 내부 평가 **20개 사례**에서 초기 대비 **질문 품질 57% 향상**, **지시 이행 100%**를 기록했습니다."
        ],
        "note": "작은 내부 평가 자료의 결과이며 일반 질문 전체의 성능을 측정한 수치는 아닙니다.",
        "aliases": [
          "overview",
          "prompt"
        ],
        "actionTitle": "선택과 구현",
        "fields": [
          "llm",
          "ml"
        ],
        "problemTypes": [
          "evaluation"
        ],
        "caseGroup": "design"
      },
      {
        "id": "rubric",
        "caseGroup": "design",
        "title": "사람 평가와 비교하며 LLM 채점 기준 조정",
        "lead": "**0~5점별 판단 기준을 구체화**하고, 사람 점수와 모델 판정을 대조해 평가 지시를 조정했습니다.",
        "situation": "LLM 채점은 실행마다 달라지고 사람 평가와 어긋나거나 구체적인 이유가 부족했습니다.",
        "task": "질문 품질의 학습 전후를 같은 기준으로 비교할 평가 체계를 만들었습니다.",
        "action": [
          "**루브릭의 점수별 의미와 판단 기준**을 정의해, 막연한 품질 점수 대신 항목별 평가를 받았습니다.",
          "사람 평가와 LLM 판정을 대조하며 기준을 수정한 뒤 같은 체계로 학습 전후 질문을 평가했습니다."
        ],
        "result": [
          "**질문 품질과 지시 이행을 나눠 비교할 수 있는 평가 기준**을 구성했습니다."
        ],
        "tags": [
          "LLM-as-a-Judge",
          "루브릭",
          "평가 설계"
        ],
        "fields": [
          "llm",
          "ml"
        ],
        "problemTypes": [
          "design",
          "evaluation"
        ],
        "actionTitle": "선택과 구현",
        "aliases": []
      },
      {
        "id": "tts",
        "title": "음성을 받는 동안 멈추던 VR 화면",
        "tags": [
          "비동기 처리",
          "STT / TTS",
          "사용자 흐름"
        ],
        "lead": "**질문별 TTS를 병렬 실행하고 완료된 음성부터 전달**하는 방식으로 Unity의 비차단 수신과 연결했습니다.",
        "situation": "음성 파일을 받는 긴 대기가 VR의 화면 동작을 막아 사용자가 상호작용하기 어려웠습니다.",
        "task": "서버의 생성과 전달, 클라이언트 수신을 함께 바꿨습니다.",
        "action": [
          "질문마다 비동기 음성 변환 작업을 만들고 모든 파일을 기다리는 대신 **먼저 완료된 파일부터 전달**했습니다.",
          "Unity 담당자는 수신을 백그라운드로 옮겼습니다. 서버 전달 순서와 클라이언트 수신을 맞춰 화면 동작에서 대기를 분리했습니다."
        ],
        "result": [
          "음성을 받는 동안에도 **VR 상호작용이 이어지도록** 했습니다."
        ],
        "actionTitle": "선택과 구현",
        "fields": [
          "backend"
        ],
        "problemTypes": [
          "performance"
        ],
        "caseGroup": "troubleshooting",
        "note": "서버 / LLM 개발은 개인 담당, Unity 수신 변경은 해당 개발자와의 협업 결과입니다. 프레임 수나 지연 개선율은 측정하지 않았습니다.",
        "aliases": []
      }
    ],
    "highlights": [
      "발표 자료를 그대로 되묻거나 지정한 수보다 적은 질문을 만드는 문제가 있었습니다. **LoRA로 질문 품질을 높이고 남은 중복과 개수 미달에 Soft Prompt를 적용**해, **질문 품질 57% 향상, 지시 이행 100%**를 기록했습니다(당시 내부 평가 20개 사례).",
      "음성 파일을 받는 동안 VR 화면이 멈췄습니다. **질문별 음성을 병렬 생성해 완성된 파일부터 전달**하고, Unity 담당자와 음성 수신을 백그라운드로 옮겨 수신 중에도 화면을 조작할 수 있게 했습니다."
    ],
    "projectContext": "회사 프로젝트 / 왓츠랩 인턴 / 2인 개발",
    "stack": [
      "Python",
      "FastAPI",
      "LoRA",
      "Soft Prompt"
    ]
  },
  {
    "source": "https://app.notion.com/p/40eab4402a31805b929ec3497f90a159",
    "sourceReviewed": "2026-11-17",
    "slug": "separk",
    "group": "수상",
    "name": "SePark",
    "subtitle": "검색 근거를 바탕으로 창업 아이디어를 사업 기획으로 정리하는 Agent",
    "category": "창업 가이드 Agent",
    "categories": [
      "llm",
      "product"
    ],
    "organization": "SWAI 해커톤 은상",
    "period": "2025.06 해커톤 / 이후 재개발",
    "role": "Agent 흐름 / 검색 도구 / 근거 검증과 평가",
    "status": "3인 팀",
    "summary": "창업 아이디어를 사업 모델 초안인 린 캔버스로 구체화하는 Agent입니다. 재개발에서는 시장과 고객 문제, 경쟁 대안에 관한 검색 결과를 재정렬하고 문장마다 사실과 가설, 출처를 구분했습니다. 검증 실패 이유를 반영해 초안을 최대 두 번 수정하고, 끝내 통과하지 못한 문장은 제외하도록 했습니다.",
    "decision": "문장마다 사실과 가설, 출처를 구분해 검사했습니다. 출처가 없거나 검색 근거와 맞지 않으면 초안을 제한된 횟수 안에서 수정하고, 남은 실패 문장은 제외했습니다.",
    "tags": [
      "LangGraph",
      "BGE Cross-Encoder",
      "검색 재정렬",
      "근거 검증",
      "LLM 평가"
    ],
    "url": "https://github.com/kingrangE/startup-agent",
    "flow": [
      "관점별 질의 분해",
      "병렬 검색과 중복 제거",
      "BGE 근거 재정렬",
      "생성, 문장 검증, 제한된 수정"
    ],
    "sections": [
      {
        "id": "search-reranking",
        "title": "여러 관점의 검색 결과에서 생성 근거 선택",
        "lead": "**Google / DuckDuckGo 검색을 통합하고 BGE로 재정렬**해, 한 관점의 자료에 치우친 사업 초안을 줄이도록 했습니다.",
        "situation": "시장, 고객, 경쟁 대안을 하나의 질의로 찾으면 특정 관점의 결과만 몰릴 수 있었습니다.",
        "task": "사업 아이디어를 설명할 자료를 관점별로 찾고 실제 생성에 전달할 근거를 골랐습니다.",
        "actionTitle": "선택과 구현",
        "action": [
          "시장, 고객 문제, 경쟁사, 트렌드, 규제 관점으로 **검색 질의를 나눴습니다**. Google / DuckDuckGo 결과의 URL 중복을 제거했습니다.",
          "**BGE CrossEncoder**로 관련도를 다시 매겨 상위 8개 근거를 전달하고, LangGraph에서 검색, 생성, 검증의 실행 단계를 나눴습니다."
        ],
        "result": [
          "검색원과 관점이 다른 자료를 모아 **관련도순으로 선택한 근거에 기반한 초안**을 생성합니다."
        ],
        "fields": [
          "llm",
          "rag",
          "agent"
        ],
        "problemTypes": [
          "quality",
          "design"
        ],
        "version": "해커톤 이후 재개발",
        "tags": [
          "병렬 검색",
          "BGE Cross-Encoder",
          "재정렬"
        ],
        "caseGroup": "design",
        "aliases": []
      },
      {
        "id": "bounded-evidence-validation",
        "title": "출처 검증에 실패한 문장은 수정 후 다시 검사",
        "lead": "**문장별 출처와 근거를 검사하고 최대 두 번 수정**한 뒤, 남은 실패 문장은 제외했습니다.",
        "situation": "출처를 붙였어도 존재하지 않는 자료 번호를 쓰거나 검색 내용과 무관한 주장을 만들 수 있었습니다.",
        "task": "검증 실패를 생성 단계에 되돌리고 수정 횟수와 최종 통과 기준을 제한했습니다.",
        "actionTitle": "선택과 구현",
        "action": [
          "문장별 출처 ID와 근거의 단어 겹침을 확인하고 **사실과 가설을 구분**했습니다. 실패 이유를 LangGraph의 수정 단계에 전달합니다.",
          "최대 두 번 수정한 뒤에도 실패한 문장은 제외하고, 최종 결과를 다시 검사했습니다. 근거가 부족한 내용을 확인된 사실로 남기지 않도록 했습니다."
        ],
        "result": [
          "**검색 → 생성 → 검증 → 제한된 재작성**으로 이어지는 실행 흐름을 구현했습니다."
        ],
        "fields": [
          "llm",
          "rag",
          "agent"
        ],
        "problemTypes": [
          "quality",
          "design"
        ],
        "version": "해커톤 이후 재개발",
        "note": "출처 ID와 단어 겹침을 확인하는 검사입니다. 문장의 의미적 사실성 전체를 판정하지는 않습니다.",
        "tags": [
          "LangGraph",
          "근거 검증",
          "재생성"
        ],
        "aliases": [
          "validation",
          "overview",
          "tradeoff",
          "result"
        ],
        "caseGroup": "design"
      }
    ],
    "repositoryLabel": "GitHub 현재 버전",
    "repositoryNote": "현재 저장소는 해커톤 이후 재개발한 린 캔버스 생성 버전입니다. 해커톤 당시의 ReAct 질의응답 구현과 구분합니다.",
    "evidence": [
      "https://github.com/kingrangE/startup-agent/commit/a83814e863",
      "https://github.com/kingrangE/startup-agent/commit/9b8856b2b3",
      "https://github.com/kingrangE/startup-agent/commit/853c4b6352"
    ],
    "highlights": [
      "시장, 고객과 경쟁 정보를 한 번에 검색하면 특정 관점에 자료가 몰렸습니다. **관점별로 나눠 병렬 검색하고 URL 중복을 제거한 뒤 BGE Cross-Encoder로 관련도를 평가**해, 생성에 사용할 근거를 골랐습니다.",
      "사업 가설이 시장의 사실처럼 작성되지 않도록 **LangGraph에서 문장별 사실, 가설과 출처를 검사**했습니다. 실패 이유를 전달해 **최대 2회 수정**하고 이후에도 검사를 통과하지 못한 문장은 제외합니다."
    ],
    "projectContext": "3인 팀 프로젝트 / SWAI 해커톤 은상 / 이후 재개발",
    "stack": [
      "Python",
      "LangGraph",
      "BGE Cross-Encoder"
    ]
  }
];

export const projectGroups = ['수상', '개인 프로젝트', '솔브레인 인턴', '왓츠랩 인턴'];

export const roles = [
  {
    "id": "data",
    "label": "Data Engineering"
  },
  {
    "id": "llm",
    "label": "LLM / Agent"
  },
  {
    "id": "backend",
    "label": "Backend Engineering"
  },
  {
    "id": "ml",
    "label": "ML / AI Research"
  },
  {
    "id": "product",
    "label": "Product Engineering"
  }
];

export const engineeringFields = [
  { id: 'data', label: 'Data Engineering' },
  { id: 'dba', label: 'DBA' },
  { id: 'llm', label: 'LLM' },
  { id: 'rag', label: 'RAG' },
  { id: 'agent', label: 'Agent' },
  { id: 'backend', label: 'Backend' },
  { id: 'cicd', label: 'CI/CD' },
  { id: 'ml', label: 'ML / AI' },
];

export const problemTypes = [
  { id: 'performance', label: '성능 최적화' },
  { id: 'recovery', label: '안정성과 복구' },
  { id: 'quality', label: '데이터 품질과 정합성' },
  { id: 'design', label: '설계 판단' },
  { id: 'evaluation', label: '평가와 검증' },
  { id: 'operations', label: '운영과 배포' },
];

export function matchesSection(section, field = 'all', problem = 'all') {
  return (field === 'all' || section.fields?.includes(field))
    && (problem === 'all' || section.problemTypes?.includes(problem));
}

export function matchesProject(project, field = 'all', problem = 'all') {
  return project.sections.some(section => matchesSection(section, field, problem));
}

export function fieldsForProject(project) {
  return engineeringFields.filter(field => matchesProject(project, field.id));
}

export const caseGroups = [
  { id: 'design', title: '핵심 설계' },
  { id: 'troubleshooting', title: '문제 해결' },
];
