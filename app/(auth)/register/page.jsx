"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";

const points = [
  "자산과 지출을 각각 관리해서 내가 가진 여유를 더 선명하게 볼 수 있어요.",
  "복잡한 설정 없이 가입 후 바로 대시보드에서 입력을 시작할 수 있어요.",
  "현재 상황을 빠르게 정리하고 계획을 다시 세우는 데 초점을 맞췄어요.",
];

export default function RegisterPage() {
  const [form, setForm] = useState({ email: "", password: "", username: "" });
  const router = useRouter();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await fetch("/api/auth/register", {
      method: "POST",
      body: JSON.stringify(form),
    });

    if (res.ok) {
      alert("회원가입이 완료됐어요. 로그인 후 플랜을 시작해 보세요.");
      router.push("/login");
      return;
    }

    alert("가입 중 문제가 발생했어요. 잠시 후 다시 시도해 주세요.");
  };

  return (
    <main className="page-shell auth-shell">
      <section className="auth-card">
        <div className="auth-showcase">
          <div>
            <span className="eyebrow">Start Fresh</span>
            <h1>
              EXIT PLAN을
              <br />
              지금 시작하세요
            </h1>
            <p>
              지금 가진 자산과 지출만 정리해도, 남은 시간을 훨씬 차분하게
              판단할 수 있어요.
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
          <form onSubmit={handleSubmit} className="auth-form">
            <h2>회원가입</h2>
            <p className="title-copy">
              간단한 정보만 입력하고 바로 나만의 재정 플랜을 만들어 보세요.
            </p>

            <div className="form-grid">
              <input
                className="input-field"
                placeholder="이름"
                value={form.username}
                required
                onChange={(e) =>
                  setForm({ ...form, username: e.target.value })
                }
              />
              <input
                className="input-field"
                type="email"
                placeholder="이메일"
                value={form.email}
                required
                onChange={(e) => setForm({ ...form, email: e.target.value })}
              />
              <input
                className="input-field"
                type="password"
                placeholder="비밀번호"
                value={form.password}
                required
                onChange={(e) =>
                  setForm({ ...form, password: e.target.value })
                }
              />
              <button type="submit" className="btn-primary">
                계정 만들기
              </button>
            </div>

            <p className="auth-footer">
              이미 계정이 있으신가요? <Link href="/login">로그인</Link>
            </p>
          </form>
        </div>
      </section>
    </main>
  );
}
