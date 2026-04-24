"use client";

import { useEffect, useMemo, useState } from "react";

const initialForm = {
  item_name: "",
  amount: "",
  type: "asset",
};

export default function DashPage() {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState(initialForm);
  const [editingId, setEditingId] = useState(null);
  const [search, setSearch] = useState("");
  const [filterType, setFilterType] = useState("all");
  const [sortBy, setSortBy] = useState("latest");
  const [targetDays, setTargetDays] = useState(90);

  const load = async () => {
    const response = await fetch("/api/finance/items");
    const data = await response.json();
    setItems(Array.isArray(data) ? data : []);
  };

  useEffect(() => {
    load();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const payload = {
      ...form,
      amount: Number(form.amount),
    };

    const method = editingId ? "PUT" : "POST";
    const body = editingId ? { ...payload, id: editingId } : payload;

    await fetch("/api/finance/items", {
      method,
      body: JSON.stringify(body),
    });

    setForm(initialForm);
    setEditingId(null);
    load();
  };

  const handleDelete = async (id) => {
    if (!confirm("정말 이 항목을 삭제할까요?")) return;

    await fetch("/api/finance/items", {
      method: "DELETE",
      body: JSON.stringify({ id }),
    });

    if (editingId === id) {
      setEditingId(null);
      setForm(initialForm);
    }

    load();
  };

  const startEdit = (item) => {
    setEditingId(item.id);
    setForm({
      item_name: item.item_name,
      amount: String(item.amount),
      type: item.type,
    });
  };

  const cancelEdit = () => {
    setEditingId(null);
    setForm(initialForm);
  };

  const assets = items
    .filter((item) => item.type === "asset")
    .reduce((sum, item) => sum + Number(item.amount), 0);
  const costs = items
    .filter((item) => item.type === "expense")
    .reduce((sum, item) => sum + Number(item.amount), 0);
  const dailyCost = costs > 0 ? costs / 30 : 0;
  const days = dailyCost > 0 ? Math.floor(assets / dailyCost) : 0;
  const netWorth = assets - costs;
  const assetCount = items.filter((item) => item.type === "asset").length;
  const expenseCount = items.filter((item) => item.type === "expense").length;
  const targetAssetNeeded = Math.ceil(dailyCost * targetDays);
  const gapAmount = Math.max(targetAssetNeeded - assets, 0);
  const targetReached = gapAmount === 0;
  const progress = targetAssetNeeded > 0 ? Math.min((assets / targetAssetNeeded) * 100, 100) : 0;

  const visibleItems = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase();

    const filtered = items.filter((item) => {
      const matchesType = filterType === "all" ? true : item.type === filterType;
      const matchesSearch = normalizedSearch
        ? item.item_name.toLowerCase().includes(normalizedSearch)
        : true;

      return matchesType && matchesSearch;
    });

    const sorted = [...filtered];
    sorted.sort((a, b) => {
      if (sortBy === "amount-desc") return Number(b.amount) - Number(a.amount);
      if (sortBy === "amount-asc") return Number(a.amount) - Number(b.amount);
      if (sortBy === "name") return a.item_name.localeCompare(b.item_name, "ko");
      return Number(b.id) - Number(a.id);
    });

    return sorted;
  }, [filterType, items, search, sortBy]);

  return (
    <div className="dashboard-wrapper">
      <section className="dashboard-header">
        <div>
          <span className="eyebrow">Dashboard</span>
          <h1>지금 버틸 수 있는 시간을 한눈에</h1>
          <p>자산과 월 지출을 기준으로 현재 재정 체력을 계산해 보여줍니다.</p>
        </div>
      </section>

      <section className="summary-card">
        <div className="summary-copy">
          <div>
            <p className="summary-label">Survival Days Left</p>
            <strong className="summary-value">{days}</strong>
          </div>
          <p className="summary-note">
            월 지출을 하루 기준으로 나눠 계산한 예상 생존 기간입니다. 지출이나
            자산이 바뀌면 숫자도 즉시 달라집니다.
          </p>
        </div>

        <div className="summary-mini-grid">
          <div className="summary-mini">
            <span>총 보유 자산</span>
            <strong>₩{assets.toLocaleString()}</strong>
          </div>
          <div className="summary-mini">
            <span>월 지출 합계</span>
            <strong>₩{costs.toLocaleString()}</strong>
          </div>
          <div className="summary-mini">
            <span>일평균 지출</span>
            <strong>₩{Math.round(dailyCost).toLocaleString()}</strong>
          </div>
        </div>
      </section>

      <section className="grid-2 grid-3">
        <div className="stat-box">
          <p className="stat-kicker">안전 자산</p>
          <strong className="stat-value amount-positive">
            ₩{assets.toLocaleString()}
          </strong>
          <p className="stat-caption">
            예금, 현금, 바로 활용 가능한 자산을 모두 포함한 합계
          </p>
        </div>

        <div className="stat-box">
          <p className="stat-kicker">고정 지출</p>
          <strong className="stat-value amount-negative">
            ₩{costs.toLocaleString()}
          </strong>
          <p className="stat-caption">
            월세, 생활비, 구독료처럼 매달 반복되는 비용의 총합
          </p>
        </div>

        <div className="stat-box">
          <p className="stat-kicker">순자산 기준</p>
          <strong className="stat-value">₩{netWorth.toLocaleString()}</strong>
          <p className="stat-caption">
            총 자산에서 월 지출 합계를 뺀 현재 기준 여유 금액
          </p>
        </div>
      </section>

      <section className="dashboard-panel">
        <div className="panel-title">
          <div>
            <h2>목표 생존일 체크</h2>
            <p>원하는 목표 기간과 비교해서 지금 얼마나 부족한지 확인할 수 있어요.</p>
          </div>
        </div>

        <div className="goal-tools">
          <label className="goal-input-wrap">
            <span>목표 일수</span>
            <input
              className="input-field"
              type="number"
              min="1"
              value={targetDays}
              onChange={(e) => setTargetDays(Number(e.target.value || 0))}
            />
          </label>

          <div className={`goal-status ${targetReached ? "good" : "warn"}`}>
            <strong>
              {targetReached
                ? `${targetDays}일 목표를 달성했어요`
                : `${targetDays}일 목표까지 ₩${gapAmount.toLocaleString()} 부족해요`}
            </strong>
            <p>
              목표 기준 필요 자산은 ₩{targetAssetNeeded.toLocaleString()}이고,
              현재 달성률은 {Math.round(progress)}%입니다.
            </p>
            <div className="progress-track">
              <div
                className="progress-fill"
                style={{ width: `${Math.max(progress, 2)}%` }}
              />
            </div>
          </div>
        </div>
      </section>

      <section className="dashboard-panel">
        <div className="panel-title">
          <div>
            <h2>{editingId ? "항목 수정" : "항목 추가"}</h2>
            <p>
              자산과 지출을 등록하거나 수정하면 위 숫자가 바로 갱신됩니다.
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="dashboard-form">
          <input
            className="input-field"
            placeholder="항목 이름"
            value={form.item_name}
            onChange={(e) => setForm({ ...form, item_name: e.target.value })}
            required
          />
          <input
            className="input-field"
            type="number"
            placeholder="금액"
            value={form.amount}
            onChange={(e) => setForm({ ...form, amount: e.target.value })}
            required
          />
          <select
            className="input-field"
            value={form.type}
            onChange={(e) => setForm({ ...form, type: e.target.value })}
          >
            <option value="asset">자산</option>
            <option value="expense">지출</option>
          </select>
          <button className="btn-primary" type="submit">
            {editingId ? "수정 저장" : "저장"}
          </button>
        </form>

        {editingId ? (
          <div className="form-actions">
            <button type="button" className="btn-secondary" onClick={cancelEdit}>
              수정 취소
            </button>
          </div>
        ) : null}
      </section>

      <section className="dashboard-panel">
        <div className="panel-title">
          <div>
            <h2>등록된 항목</h2>
            <p>
              검색, 필터, 정렬로 필요한 항목만 빠르게 보고 수정할 수 있습니다.
            </p>
          </div>
        </div>

        <div className="toolbar-grid">
          <input
            className="input-field"
            placeholder="항목 이름 검색"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <select
            className="input-field"
            value={filterType}
            onChange={(e) => setFilterType(e.target.value)}
          >
            <option value="all">전체 타입</option>
            <option value="asset">자산만</option>
            <option value="expense">지출만</option>
          </select>
          <select
            className="input-field"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
          >
            <option value="latest">최신순</option>
            <option value="amount-desc">금액 큰 순</option>
            <option value="amount-asc">금액 작은 순</option>
            <option value="name">이름순</option>
          </select>
        </div>

        <div className="mini-summary">
          <span>총 {visibleItems.length}개 표시</span>
          <span>자산 {assetCount}개</span>
          <span>지출 {expenseCount}개</span>
        </div>

        <div className="item-list">
          {visibleItems.length === 0 ? (
            <div className="empty-state">
              조건에 맞는 항목이 없어요. 검색어나 필터를 바꿔 보세요.
            </div>
          ) : (
            visibleItems.map((item) => (
              <div key={item.id} className="item-row">
                <div className="item-meta">
                  <div className="item-topline">
                    <span className="item-name">{item.item_name}</span>
                    <span className={`item-badge ${item.type}`}>
                      {item.type === "asset" ? "asset" : "expense"}
                    </span>
                  </div>
                  <p className="item-amount">
                    ₩{Number(item.amount).toLocaleString()}
                  </p>
                </div>

                <div className="row-actions">
                  <button
                    onClick={() => startEdit(item)}
                    className="edit-btn"
                    type="button"
                  >
                    수정
                  </button>
                  <button
                    onClick={() => handleDelete(item.id)}
                    className="delete-btn"
                    type="button"
                  >
                    삭제
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </section>
    </div>
  );
}
