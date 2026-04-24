"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";

const points = [
  "현재 자산과 월 지출을 입력하면 바로 남은 기간을 계산해줘요.",
  "복잡한 가계부 대신 핵심 숫자만 관리하는 흐름에 집중했어요.",
  "로그인 후 대시보드에서 자산과 지출을 빠르게 추가하고 삭제할 수 있어요.",
];

export default function LoginPage() {
  const [form, setForm] = useState({ email: "", password: "" });
  const router = useRouter();

  const handleLogin = async (e) => {
    e.preventDefault();
    const res = await fetch("/api/auth/login", {
      method: "POST",
      body: JSON.stringify(form),
    });

    if (res.ok) {
      router.push("/dashboard");
      router.refresh();
      return;
    }

    alert("로그인에 실패했어요. 이메일과 비밀번호를 다시 확인해 주세요.");
  };

  return (
    <main className="page-shell auth-shell">
      <section className="auth-card">
        <div className="auth-showcase">
          <div>
            <span className="eyebrow">Welcome Back</span>
            <h1>
              계획은
              <br />
              다시 이어서
            </h1>
            <p>
              저장해 둔 재정 흐름을 이어 보고, 지금 버틸 수 있는 시간을 다시
              점검해 보세요.
            </p>
          </div>

          <div className="auth-points">
            {points.map((point) => (
              <div key={point} className="auth-point">
                {point}
              </div>
            ))}
          </div>
        </div>

        <div className="auth-form-wrap">
          <form onSubmit={handleLogin} className="auth-form">
            <h2>로그인</h2>
            <p className="title-copy">
              계정에 접속해서 현재 플랜을 계속 관리해 보세요.
            </p>

            <div className="form-grid">
              <input
                className="input-field"
                type="email"
                placeholder="이메일"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                required
              />
              <input
                className="input-field"
                type="password"
                placeholder="비밀번호"
                value={form.password}
                onChange={(e) =>
                  setForm({ ...form, password: e.target.value })
                }
                required
              />
              <button className="button" type="submit">
                대시보드로 들어가기
              </button>
            </div>

            <p className="auth-footer">
              아직 계정이 없으신가요? <Link href="/register">회원가입</Link>
            </p>
          </form>
        </div>
      </section>
    </main>
  );
}
