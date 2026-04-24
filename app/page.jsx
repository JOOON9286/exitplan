import Link from "next/link";

const metrics = [
  { label: "예상 생존 기간", value: "90일+" },
  { label: "월별 지출 흐름", value: "한눈에" },
  { label: "정리 시간", value: "3분 시작" },
];

const highlights = [
  {
    title: "현실적인 잔여 기간 계산",
    description: "보유 자산과 월 지출을 기준으로 지금 버틸 수 있는 시간을 바로 확인합니다.",
  },
  {
    title: "자산과 지출을 분리해서 정리",
    description: "복잡한 표 없이 필요한 항목만 빠르게 입력하고, 숫자를 즉시 비교할 수 있어요.",
  },
  {
    title: "흐름이 보이는 대시보드",
    description: "남은 기간, 총 자산, 월 지출을 같은 화면에서 확인하며 계획을 세울 수 있습니다.",
  },
];

export default function LandingPage() {
  return (
    <main className="page-shell landing-shell">
      <section className="hero-panel">
        <div className="hero-copy">
          <div>
            <span className="eyebrow">Exit Plan</span>
            <h1 className="hero-title">
              돈의 흐름을 정리하고
              <br />
              버틸 시간을 계산하세요
            </h1>
            <p className="hero-subtitle">
              EXIT PLAN은 흩어진 자산과 지출을 간단하게 기록해서, 지금의
              재정 상태로 얼마나 버틸 수 있는지 감각적으로 보여주는 개인용
              플래너입니다.
            </p>
          </div>

          <div className="hero-actions">
            <Link href="/register" className="btn-primary">
              무료로 시작하기
            </Link>
            <Link href="/login" className="btn-secondary">
              로그인
            </Link>
          </div>

          <div className="hero-metrics">
            {metrics.map((metric) => (
              <div key={metric.label} className="metric-card">
                <p className="metric-label">{metric.label}</p>
                <strong className="metric-value">{metric.value}</strong>
              </div>
            ))}
          </div>
        </div>

        <div className="hero-side">
          <div className="hero-side-card">
            <p className="summary-label">Plan Snapshot</p>
            <strong>128</strong>
            <p>현재 자산과 고정 지출을 기준으로 계산된 예상 생존 일수</p>
          </div>

          <div className="hero-list">
            {highlights.map((item, index) => (
              <div key={item.title} className="hero-list-item">
                <span className="hero-list-badge">0{index + 1}</span>
                <div>
                  <strong>{item.title}</strong>
                  <p>{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
