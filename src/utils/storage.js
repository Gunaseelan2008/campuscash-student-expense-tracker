// Reconstructed placeholder source layer for CampusCash — Student Expense Tracker.
// Note: Original source was lost; this mirrors the real app's localStorage keys & financial logic.

export const STORAGE_KEYS = {
  EXPENSES: "campus_cash_expenses_v5",
  BUDGET: "campus_cash_budget_v2",
  THEME: "campus_cash_theme_v1",
  SAVINGS_GOALS: "campus_cash_savings_goals_v1",
  USER_NAME: "campus_cash_user_name_v1",
  SAMPLE_DELETED: "campus_cash_sample_deleted_v1",
  GUIDE_LANG: "campus_cash_guide_lang_v1",
};

export const CATEGORIES = [
  "Food",
  "Transport",
  "Education",
  "Shopping",
  "Entertainment",
  "Bills",
  "Other",
];

export const CATEGORY_CAPS = {
  Food: 5000,
  Transport: 10000,
  Education: 100000,
  Shopping: 100000,
  Entertainment: 10000,
  Bills: 100000,
  Other: 100000,
};

export const CATEGORY_ICONS = {
  Food: "🍔",
  Transport: "🚌",
  Education: "📚",
  Shopping: "🛍️",
  Entertainment: "🎮",
  Bills: "💡",
  Savings: "🎯",
  Other: "📦",
};

export const formatINR = (amount) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 2,
  }).format(amount || 0);

export function localDateStr(date = new Date()) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function getSampleExpenses() {
  const now = new Date();
  const offsetDate = (monthsAgo, day) =>
    localDateStr(new Date(now.getFullYear(), now.getMonth() - monthsAgo, Math.min(day, 28)));

  return [
    { id: "sample-curr-1", title: "Calculus & Physics Textbooks", amount: 1450, category: "Education", date: offsetDate(0, 10), notes: "Campus bookstore student discount", type: "expense" },
    { id: "sample-curr-2", title: "Weekly Grocery Run", amount: 685, category: "Food", date: offsetDate(0, 8), notes: "Hostel snacks & milk", type: "expense" },
    { id: "sample-curr-3", title: "Monthly Transit Pass", amount: 450, category: "Transport", date: offsetDate(0, 5), notes: "Metro & campus bus pass", type: "expense" },
    { id: "sample-curr-4", title: "Campus Coffee & Canteen", amount: 125, category: "Food", date: offsetDate(0, 11), notes: "Library study session", type: "expense" },
    { id: "sample-curr-5", title: "Roommate Wifi & Power Share", amount: 350, category: "Bills", date: offsetDate(0, 4), notes: "Split share", type: "expense" },
    { id: "sample-curr-savings-1", title: "Laptop Savings Deposit", amount: 500, category: "Savings", type: "savings", goalId: "goal-1", date: offsetDate(0, 10), notes: "Monthly deposit" },
    { id: "sample-prev-1", title: "Lab Equipment & Coursepack", amount: 1850, category: "Education", date: offsetDate(1, 12), notes: "Physics lab manuals", type: "expense" },
    { id: "sample-prev-2", title: "Hostel Mess & Rent Advance", amount: 3500, category: "Bills", date: offsetDate(1, 5), notes: "Monthly mess charges", type: "expense" },
    { id: "sample-prev-3", title: "Monthly Metro Pass", amount: 550, category: "Transport", date: offsetDate(1, 2), notes: "Smartcard topup", type: "expense" },
    { id: "sample-m2-1", title: "Semester Break Train Ticket", amount: 2400, category: "Transport", date: offsetDate(2, 18), notes: "Hometown trip", type: "expense" },
    { id: "sample-m3-1", title: "Internship Formal Wear", amount: 3400, category: "Shopping", date: offsetDate(3, 10), notes: "Interview prep", type: "expense" },
    { id: "sample-m4-1", title: "Tech Fest Registration", amount: 2100, category: "Education", date: offsetDate(4, 15), notes: "Inter-college hackathon", type: "expense" },
    { id: "sample-m5-1", title: "Reference Books & Kit", amount: 2800, category: "Education", date: offsetDate(5, 8), notes: "Mid-term guides", type: "expense" },
  ];
}

export function getSampleGoals() {
  return [
    { id: "goal-1", name: "New Laptop Fund", targetAmount: 45000, savedAmount: 28500, targetDate: "2027-03-30" },
    { id: "goal-2", name: "Semester Break Trip", targetAmount: 8000, savedAmount: 8000, targetDate: "2027-01-15" },
    { id: "goal-3", name: "Emergency Medical Reserve", targetAmount: 10000, savedAmount: 4200, targetDate: "2027-06-30" },
  ];
}
