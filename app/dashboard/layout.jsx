import Link from "next/link";

export default function DashboardLayout({ children }) {
  return (
    <div className="dash-container">
      <aside className="sidebar">
        <div className="sidebar-brand">
          <Link href="/" style={{ textDecoration: "none" }}>
            <span className="title">EXIT PLAN</span>
          </Link>
          <p>지금 가진 시간과 자원을 더 차분하게 정리하는 개인 재정 대시보드</p>
        </div>

        <nav className="sidebar-menu">
          <Link href="/dashboard" className="sidebar-link">
            대시보드
          </Link>
          <Link href="/register" className="sidebar-link">
            새 계정 만들기
          </Link>
          <Link href="/login" className="sidebar-link">
            다른 계정 로그인
          </Link>
        </nav>

        <div className="sidebar-tip">
          <strong>Quick tip</strong>
          <p>
            자산은 넉넉하게, 지출은 현실적으로 입력할수록 남은 기간 계산이 더
            정확해집니다.
          </p>
        </div>
      </aside>

      <main className="main-content">{children}</main>
    </div>
  );
}
