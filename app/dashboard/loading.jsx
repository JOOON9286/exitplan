export default function Loading() {
  return (
    <div className="loading-shell">
      <div className="status-panel">
        <div className="spinner" />
        <h2>데이터를 불러오는 중이에요</h2>
        <p style={{ color: "var(--muted)", marginTop: "10px" }}>
          저장된 자산과 지출 항목을 정리해서 대시보드를 준비하고 있습니다.
        </p>
      </div>
    </div>
  );
}
