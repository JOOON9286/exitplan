"use client";

export default function Error({ error, reset }) {
  return (
    <div className="error-shell">
      <div className="status-panel">
        <h2 style={{ fontSize: "1.8rem" }}>문제가 발생했어요</h2>
        <p style={{ color: "var(--muted)", marginTop: "10px" }}>
          {error.message}
        </p>
        <button
          onClick={() => reset()}
          className="btn-primary"
          style={{ marginTop: "18px" }}
        >
          다시 시도하기
        </button>
      </div>
    </div>
  );
}
