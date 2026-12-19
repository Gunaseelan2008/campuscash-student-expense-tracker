// Reconstructed placeholder React App for CampusCash — Student Expense Tracker.
// Note: Original source was deleted; real compiled binaries (.exe and .apk) are in the repo/releases.

import React, { useEffect, useMemo, useState } from "react";
import {
  CATEGORIES,
  CATEGORY_CAPS,
  CATEGORY_ICONS,
  STORAGE_KEYS,
  formatINR,
  getSampleExpenses,
  getSampleGoals,
  localDateStr,
} from "./utils/storage";

const TABS = [
  { id: "dashboard", label: "🏠 Dashboard" },
  { id: "expenses", label: "💸 Expense List" },
  { id: "previous_month", label: "📅 Previous Month" },
  { id: "comparison", label: "📈 6-Month Compare" },
  { id: "savings", label: "🎯 Savings Goals" },
  { id: "analytics", label: "📊 Analytics" },
  { id: "budget", label: "💵 Budget Manager" },
  { id: "tips", label: "💡 Smart Saving Tips" },
  { id: "about", label: "📖 About & Guide" },
];

export default function App() {
  const [activeTab, setActiveTab] = useState("dashboard");
  const [theme, setTheme] = useState(() => localStorage.getItem(STORAGE_KEYS.THEME) || "dark");
  const [monthlyBudget, setMonthlyBudget] = useState(() => Number(localStorage.getItem(STORAGE_KEYS.BUDGET)) || 5000);
  const [expenses, setExpenses] = useState(() => {
    const raw = localStorage.getItem(STORAGE_KEYS.EXPENSES);
    return raw ? JSON.parse(raw) : getSampleExpenses();
  });
  const [goals, setGoals] = useState(() => {
    const raw = localStorage.getItem(STORAGE_KEYS.SAVINGS_GOALS);
    return raw ? JSON.parse(raw) : getSampleGoals();
  });
  const [showAdd, setShowAdd] = useState(false);
  const [form, setForm] = useState({ title: "", amount: "", category: "Food", date: localDateStr(), notes: "" });

  useEffect(() => {
    document.body.classList.toggle("light-mode", theme === "light");
    localStorage.setItem(STORAGE_KEYS.THEME, theme);
  }, [theme]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.EXPENSES, JSON.stringify(expenses));
  }, [expenses]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.SAVINGS_GOALS, JSON.stringify(goals));
  }, [goals]);

  const now = new Date();
  const monthItems = useMemo(
    () =>
      expenses.filter((e) => {
        const [y, m] = (e.date || "").split("-").map(Number);
        return y === now.getFullYear() && m - 1 === now.getMonth();
      }),
    [expenses]
  );

  const monthSpent = monthItems.filter((e) => e.type !== "savings").reduce((s, e) => s + Number(e.amount || 0), 0);
  const monthSaved = monthItems.filter((e) => e.type === "savings").reduce((s, e) => s + Number(e.amount || 0), 0);
  const availableBudget = monthlyBudget - monthSpent - monthSaved;

  const handleAddExpense = (ev) => {
    ev.preventDefault();
    const amt = parseFloat(form.amount);
    if (!form.title.trim() || !amt || amt <= 0) return;
    if (amt > (CATEGORY_CAPS[form.category] || 100000)) return;
    setExpenses([{ id: `exp_${Date.now()}`, ...form, amount: amt, type: "expense" }, ...expenses]);
    setForm({ title: "", amount: "", category: "Food", date: localDateStr(), notes: "" });
    setShowAdd(false);
  };

  return (
    <div className="app-container">
      <header className="navbar">
        <div>
          <strong style={{ fontSize: "1.2rem" }}>Campus<span style={{ color: "var(--success)" }}>Cash</span></strong>
          <div style={{ fontSize: "0.7rem", color: "var(--text-muted)" }}>STUDENT EXPENSE TRACKER</div>
        </div>
        <div style={{ display: "flex", gap: "0.6rem", alignItems: "center" }}>
          <span style={{ fontSize: "0.85rem", color: availableBudget < 0 ? "var(--danger)" : "var(--success)", fontWeight: 700 }}>
            {formatINR(availableBudget)} Available / {formatINR(monthlyBudget)}
          </span>
          <button className="btn" onClick={() => setTheme(theme === "dark" ? "light" : "dark")}>
            {theme === "dark" ? "☀️" : "🌙"}
          </button>
          <button className="btn btn-primary" onClick={() => setShowAdd(true)}>+ Add Expense</button>
        </div>
      </header>

      <main className="main-layout">
        <aside className="sidebar glass-card">
          <nav className="sidebar-nav">
            {TABS.map((t) => (
              <button
                key={t.id}
                className={`nav-item ${activeTab === t.id ? "active" : ""}`}
                onClick={() => setActiveTab(t.id)}
              >
                <span>{t.label}</span>
              </button>
            ))}
          </nav>
        </aside>

        <section style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
          <div className="glass-card">
            <h2>{TABS.find((t) => t.id === activeTab)?.label}</h2>
            <p style={{ color: "var(--text-muted)", marginTop: "0.35rem" }}>
              Available Budget: <strong>{formatINR(availableBudget)}</strong> (Spent {formatINR(monthSpent)} + Saved {formatINR(monthSaved)})
            </p>
          </div>

          <div className="glass-card">
            <h3 style={{ marginBottom: "0.75rem" }}>Recent Activity ({expenses.length})</h3>
            {expenses.slice(0, 6).map((item) => (
              <div key={item.id} style={{ display: "flex", justifyContent: "space-between", padding: "0.5rem 0", borderBottom: "1px solid var(--border-color)" }}>
                <span>{CATEGORY_ICONS[item.type === "savings" ? "Savings" : item.category] || "📦"} {item.title}</span>
                <strong>{formatINR(item.amount)}</strong>
              </div>
            ))}
          </div>
        </section>
      </main>

      {showAdd && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.6)", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <form className="glass-card" style={{ width: "360px", display: "flex", flexDirection: "column", gap: "0.75rem" }} onSubmit={handleAddExpense}>
            <h3>Add Expense</h3>
            <input placeholder="Title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required />
            <input type="number" placeholder="Amount (₹)" value={form.amount} onChange={(e) => setForm({ ...form, amount: e.target.value })} required />
            <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
              {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
            <input type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} required />
            <div style={{ display: "flex", gap: "0.5rem", justifyContent: "flex-end" }}>
              <button type="button" className="btn" onClick={() => setShowAdd(false)}>Cancel</button>
              <button type="submit" className="btn btn-primary">Save</button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
