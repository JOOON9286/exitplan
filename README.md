# EXIT PLAN

8시간 해커톤 과제로 구현한 금융 웹 서비스입니다. 사용자가 자산과 지출을 직접 기록하면, 현재 보유 자산과 월 지출을 기준으로 얼마나 버틸 수 있는지 직관적으로 확인할 수 있는 개인 재무 대시보드입니다.

## 1. 프로젝트 개요

- 해커톤: 3차 해커톤 - 실무 풀스택 웹 서비스 구축 및 클라우드 배포 챌린지
- 수행 주제: 금융 데이터를 활용한 개인 생존 자금 관리 대시보드
- 프로젝트명: EXIT PLAN
- 참가자 이름: `홍길동` ← 제출 전 본인 이름으로 수정
- 배포 URL: `https://your-domain.example` ← 제출 전 실제 Cloudflare 도메인으로 수정
- GitHub 저장소: `https://github.com/your-account/exit-plan` ← 제출 전 실제 저장소 URL로 수정

### 서비스 소개

EXIT PLAN은 사용자의 자산(`asset`)과 지출(`expense`) 데이터를 등록하고, 이를 바탕으로 총 자산, 총 지출, 순자산, 예상 생존 기간을 계산해 보여주는 금융 서비스입니다. 회원가입과 로그인 이후 사용자별 데이터만 조회할 수 있도록 JWT 쿠키 인증을 적용했고, MariaDB와 연동하여 CRUD가 가능한 구조로 구현했습니다.

### 핵심 기능

- JWT 기반 회원가입 / 로그인 / 로그아웃
- 사용자별 금융 항목 CRUD
- 자산 / 지출 분류 관리
- 총 자산, 총 지출, 순자산, 일평균 지출 계산
- 목표 생존 일수 대비 부족 자산 및 달성률 시각화
- 검색, 유형 필터, 정렬 기능
- Next.js App Router 기반 화면 구성 및 API 구현

## 2. 사용 기술

- Frontend: Next.js 16, React 19, App Router, CSS, Tailwind CSS 설치
- Backend: Next.js Route Handlers
- Database: MariaDB, `mysql2`
- Auth: JWT, HTTP Only Cookie
- Infra/Ops: GCP VM, Cloudflare, SSL 배포 예정 또는 적용
- Version Control: Git, GitHub

## 3. 해커톤 운영 내용 반영

이번 프로젝트는 해커톤 요구사항에 맞춰 기획부터 배포까지의 전체 흐름을 짧은 시간 안에 완성하는 것을 목표로 했습니다.

- 금융 분야 주제로 개인 자산 관리 서비스 기획
- React / Next.js 기반 UI 구현
- Next.js Route Handlers 기반 API 구성
- MariaDB 연동 및 SQL CRUD 구현
- JWT 인증 및 사용자별 접근 제어 적용
- README 문서화 및 제출 형식 정리

## 4. 프로젝트 구조

```bash
app/
  api/
    auth/
      login/route.js
      logout/route.js
      register/route.js
    finance/
      items/route.js
  dashboard/
    error.jsx
    layout.jsx
    loading.jsx
    page.jsx
  (auth)/
    login/page.jsx
    register/page.jsx
  globals.css
  layout.jsx
  page.jsx
lib/
  auth.js
  db.js
middleware.js
```

## 5. 화면 및 기능 설명

### 랜딩 페이지

- 서비스 소개와 핵심 가치 설명
- 회원가입 / 로그인 페이지로 이동

### 인증 페이지

- 회원가입: 이름, 이메일, 비밀번호 입력 후 계정 생성
- 로그인: 이메일, 비밀번호 검증 후 JWT 발급
- 로그아웃: 쿠키 만료 처리

### 대시보드

- 자산 / 지출 항목 추가, 수정, 삭제
- 검색어 기반 항목 검색
- 자산 / 지출 필터링
- 최신순, 금액순, 이름순 정렬
- 총 자산 / 총 지출 / 순자산 통계 표시
- 월 지출 기준 예상 생존 일수 계산
- 목표 생존 일수 대비 자산 부족분과 진행률 확인

## 6. 백엔드 구성 및 라우팅

### 구현 방식

Next.js App Router의 Route Handlers를 사용해 서버 API를 구성했습니다. 별도의 Express 서버 없이 `app/api/...` 경로에서 인증 및 금융 데이터 CRUD를 처리합니다.

### 주요 API 경로

| Method | Path | 설명 |
| --- | --- | --- |
| `POST` | `/api/auth/register` | 회원가입 |
| `POST` | `/api/auth/login` | 로그인 및 JWT 쿠키 발급 |
| `POST` | `/api/auth/logout` | 로그아웃 및 쿠키 만료 |
| `GET` | `/api/finance/items` | 로그인한 사용자의 금융 항목 조회 |
| `POST` | `/api/finance/items` | 금융 항목 생성 |
| `PUT` | `/api/finance/items` | 금융 항목 수정 |
| `DELETE` | `/api/finance/items` | 금융 항목 삭제 |

### 인증 및 접근 제어

- `lib/auth.js`에서 JWT 서명 및 검증
- 로그인 성공 시 `token` 쿠키 발급
- `middleware.js`에서 `/dashboard`, `/api/finance/*` 접근 보호
- 금융 데이터 조회/수정/삭제 시 쿠키의 사용자 정보를 기반으로 본인 데이터만 처리

## 7. 데이터베이스 및 SQL 활용

### 사용 테이블

- `users`
- `finance_items`

### 테이블 예시

```sql
CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  email VARCHAR(255) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  username VARCHAR(100) NOT NULL
);

CREATE TABLE finance_items (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  item_name VARCHAR(255) NOT NULL,
  amount INT NOT NULL,
  type ENUM('asset', 'expense') NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id)
);
```

### 주요 SQL

```sql
SELECT * FROM users WHERE email = ? AND password = ?;
SELECT id FROM users WHERE email = ?;
INSERT INTO users (email, password, username) VALUES (?, ?, ?);

SELECT * FROM finance_items WHERE user_id = ? ORDER BY id DESC;
INSERT INTO finance_items (user_id, item_name, amount, type) VALUES (?, ?, ?, ?);
UPDATE finance_items
SET item_name = ?, amount = ?, type = ?
WHERE id = ? AND user_id = ?;
DELETE FROM finance_items WHERE id = ? AND user_id = ?;
```

### 데이터 처리 포인트

- 사용자별 `user_id`를 기준으로 금융 데이터 분리
- 로그인한 사용자만 자신의 데이터에 접근 가능
- SQL 쿼리로 생성, 조회, 수정, 삭제 전 과정을 직접 처리

## 8. 프론트엔드 상태 관리 및 데이터 처리

### 상태 관리 전략

현재 프로젝트는 React 내장 상태 관리인 `useState`, `useEffect`, `useMemo`를 중심으로 구현했습니다.

- 입력 폼 상태 관리
- 수정 모드 상태 관리
- 검색 / 필터 / 정렬 상태 관리
- 계산된 통계 값 메모이제이션

### 서버 데이터 관리

- `fetch()`를 사용해 API와 직접 통신
- CRUD 이후 데이터를 다시 조회해 최신 상태 반영
- 이번 버전에서는 React Query, Zustand 등 외부 상태 관리 라이브러리는 적용하지 않았습니다.

### 가점 항목 관련 설명

해커톤 가점 항목으로 제시된 Zustand / Jotai / TanStack Query는 현재 버전에는 미적용 상태입니다. 이후 확장 시 서버 상태 캐싱, 낙관적 업데이트, 전역 사용자 세션 관리 용도로 도입할 수 있습니다.

## 9. 실행 방법

### 1) 패키지 설치

```bash
npm install
```

### 2) MariaDB 준비

- DB 이름: `exit_plan`
- 필요한 테이블: `users`, `finance_items`

현재 `lib/db.js`에는 DB 접속 정보가 하드코딩되어 있으므로, 로컬 환경에 맞게 값을 수정해야 합니다.

```js
const pool = mysql.createPool({
  host: "127.0.0.1",
  user: "root",
  password: "1234",
  database: "exit_plan",
});
```

### 3) 개발 서버 실행

```bash
npm run dev
```

브라우저에서 `http://localhost:3000`으로 접속합니다.

## 10. 배포 구성

해커톤 요구사항 기준 배포 흐름은 다음과 같습니다.

1. GCP VM 인스턴스 생성
2. Node.js 및 MariaDB 실행 환경 구성
3. GitHub 저장소 클론 및 서비스 실행
4. Cloudflare 도메인 연결
5. SSL 설정 적용
6. 외부 접속 테스트 후 제출

### 배포 체크리스트

- [ ] GCP VM 생성 완료
- [ ] 애플리케이션 실행 확인
- [ ] MariaDB 연결 확인
- [ ] Cloudflare DNS 연결
- [ ] HTTPS 접속 확인
- [ ] GitHub 공개 저장소 설정

## 11. 트러블슈팅

### 1) 보호된 페이지 접근 제어

- 문제: 로그인하지 않은 사용자가 대시보드나 금융 API에 접근할 수 있음
- 해결: `middleware.js`에서 `/dashboard`와 `/api/finance/*` 경로를 보호하고, 토큰이 없으면 로그인 페이지로 리다이렉트하도록 처리

### 2) 사용자별 데이터 분리

- 문제: 금융 데이터를 전체 조회하면 다른 사용자의 데이터가 섞일 수 있음
- 해결: JWT에서 `userId`를 추출한 뒤 모든 금융 SQL에 `WHERE user_id = ?` 조건을 추가해 본인 데이터만 다루도록 구현

### 3) CRUD 후 화면 즉시 반영

- 문제: 생성/수정/삭제 이후 화면이 즉시 갱신되지 않으면 사용자 경험이 떨어짐
- 해결: 각 작업 이후 `GET /api/finance/items`를 다시 호출해 최신 데이터로 UI를 갱신

### 4) App Router 환경에서의 인증 처리

- 문제: 클라이언트와 서버가 혼합된 구조에서 인증 상태를 단순하게 유지하기 어려움
- 해결: 클라이언트에서는 로그인 요청만 담당하고, 서버에서는 HTTP Only 쿠키와 Route Handler를 통해 인증 책임을 분리

## 12. 평가 항목 대응

### 백엔드 설계

- Next.js Route Handlers로 인증 및 금융 CRUD API 정상 구현

### 데이터 처리

- MariaDB와 SQL을 활용하여 `users`, `finance_items` CRUD 처리

### 배포 성공 여부

- GCP VM + Cloudflare + SSL 기준으로 배포 가능 구조 설계

### 문서화

- 프로젝트 개요, API, DB, 실행 방법, 트러블슈팅까지 README 문서화

## 13. 아쉬운 점 및 개선 방향

- 비밀번호가 현재 평문 저장 방식이므로 해시 처리 필요
- DB 접속 정보와 JWT 시크릿을 `.env`로 분리할 필요가 있음
- React Query, Zustand 등 도구를 도입하면 확장성과 유지보수성이 더 좋아짐
- 금융 차트, 월별 리포트, 카테고리 분석 기능 추가 가능

## 14. 제출용 요약

- 프로젝트명: EXIT PLAN
- 한 줄 소개: 자산과 지출을 기반으로 사용자의 예상 생존 기간을 계산해 주는 개인 금융 대시보드
- 필수 구현: JWT 인증, MariaDB CRUD, Next.js 기반 풀스택 구현
- 문서 링크: 본 `README.md`
