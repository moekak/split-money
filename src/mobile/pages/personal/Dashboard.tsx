import React from "react";
import { Link } from "react-router-dom";
import { ROUTES } from "@/common/constants/routes";
import RecentActivity from "@/mobile/pages/personal/RecentActivity";

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------
interface CategoryItem {
  color: string;
  label: string;
  percent: number;
}

interface BudgetItem {
  icon: string;
  iconColor: string;
  label: string;
  spent: string;
  total: string;
  percent: number;
  barColor: string;
  note: string;
  noteColor: string;
  amountColor: string;
}

interface NavItem {
  icon: string;
  label: string;
  route: string;
  active?: boolean;
}

// ---------------------------------------------------------------------------
// Dummy Data
// ---------------------------------------------------------------------------
// ダミーデータ
const MONTHLY_BUDGET = 180000;
const SPENT = 142580;
const REMAINING = MONTHLY_BUDGET - SPENT; // 37,420
const PERCENT = Math.round((SPENT / MONTHLY_BUDGET) * 100); // 79%
const CATEGORIES: CategoryItem[] = [
  { color: "bg-[#005dac]", label: "Tech", percent: 45 },
  { color: "bg-[#944700]", label: "Food", percent: 30 },
  { color: "bg-[#006e1c]", label: "Living", percent: 25 },
  { color: "bg-[#e0e3e6]", label: "Other", percent: 0 },
];

const BUDGET_ITEMS: BudgetItem[] = [
  {
    icon: "shopping_cart",
    iconColor: "text-[#006e1c]",
    label: "Grocery",
    spent: "¥ 8,500",
    total: "of ¥ 10,000",
    percent: 85,
    barColor: "bg-[#006e1c]",
    note: "15% budget remaining for this month",
    noteColor: "text-[#414752]",
    amountColor: "text-[#191c1e]",
  },
  {
    icon: "movie",
    iconColor: "text-[#944700]",
    label: "Entertainment",
    spent: "¥ 2,100",
    total: "of ¥ 5,000",
    percent: 42,
    barColor: "bg-[#944700]",
    note: "Safe to spend ¥ 2,900 more",
    noteColor: "text-[#944700]",
    amountColor: "text-[#191c1e]",
  },
  {
    icon: "devices",
    iconColor: "text-[#ba1a1a]",
    label: "Technology",
    spent: "¥ 11,040",
    total: "of ¥ 12,000",
    percent: 92,
    barColor: "bg-[#ba1a1a]",
    note: "Critical: 92% budget used",
    noteColor: "text-[#ba1a1a] font-bold uppercase tracking-tight",
    amountColor: "text-[#ba1a1a]",
  },
];

const NAV_ITEMS: NavItem[] = [
  { icon: "home", label: "Home", route: ROUTES.PERSONAL.DASHBOARD, active: true },
  { icon: "receipt_long", label: "History", route: ROUTES.PERSONAL.TRANSACTIONS },
  { icon: "group", label: "Groups", route: ROUTES.SHARED.DASHBOARD },
  { icon: "settings", label: "Settings", route: ROUTES.SETTINGS },
];

// ---------------------------------------------------------------------------
// Icon helper
// ---------------------------------------------------------------------------
const Icon: React.FC<{
  name: string;
  filled?: boolean;
  className?: string;
}> = ({ name, filled = false, className = "" }) => (
  <span
    className={`material-symbols-outlined ${className}`}
    style={{
      fontVariationSettings: `'FILL' ${filled ? 1 : 0}, 'wght' 400, 'GRAD' 0, 'opsz' 24`,
    }}
  >
    {name}
  </span>
);

// ---------------------------------------------------------------------------
// Top App Bar
// ---------------------------------------------------------------------------
const TopAppBar: React.FC = () => (
  <header className="fixed top-0 left-0 w-full z-50 flex justify-between items-center px-6 h-16 bg-[#f7f9fc] border-b border-[#c1c6d4]/10">
    <div className="flex bg-[#f2f4f7] p-1 rounded-full border border-[#c1c6d4]/15">
      <button className="px-4 py-1.5 rounded-full text-sm font-semibold bg-[#005dac] text-white shadow-sm transition-all active:scale-95">
        Personal
      </button>
      <button className="px-4 py-1.5 rounded-full text-sm font-medium text-[#414752] hover:bg-[#e6e8eb] transition-all active:scale-95">
        Shared
      </button>
    </div>

    <button className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-[#e6e8eb] transition-colors text-[#717783]">
      <Icon name="notifications" />
    </button>
  </header>
);

// ---------------------------------------------------------------------------
// Balance Summary Section
// ---------------------------------------------------------------------------
const BalanceSummarySection: React.FC = () => (
  <section className="border-b border-[#c1c6d4]/30 pb-10 px-6">
    <p className="text-[#414752] text-xs font-bold  tracking-widest mb-4 opacity-70">
      Total Available Balance
    </p>
    <div className="flex items-baseline gap-2 mb-8">
      <span className="text-5xl font-extrabold tracking-tight text-[#191c1e]">¥ 142,580</span>
    </div>
    <div className="space-y-3">
      <div className="flex justify-between items-end">
        <span className="text-sm font-semibold text-[#414752]">Monthly Budget</span>
        <span className="text-lg font-bold text-[#006e1c]">
          ¥ {REMAINING.toLocaleString()}{" "}
          <span className="text-xs font-normal text-[#414752]/60 ml-1">
            left of ¥ {MONTHLY_BUDGET / 1000}k
          </span>
        </span>
      </div>
      <div className="h-3 w-full bg-[#e0e3e6] rounded-full overflow-hidden">
        <div className="h-full bg-[#006e1c] rounded-full" style={{ width: `${PERCENT}%` }} />
      </div>
    </div>
  </section>
);

// ---------------------------------------------------------------------------
// Spending by Category Section
// ---------------------------------------------------------------------------
const SpendingCategorySection: React.FC = () => (
  <section className="space-y-6 border-b border-[#c1c6d4]/30 pb-10 px-6">
    <div className="flex justify-between items-center">
      <h3 className="text-xl font-bold text-[#191c1e]">Spending by Category</h3>
      <span className="text-xs font-medium text-[#414752] bg-[#e6e8eb] px-2 py-1 rounded-md">
        Last 30 Days
      </span>
    </div>

    <div className="flex flex-col items-center">
      <div className="relative w-56 h-56 mb-8">
        <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
          <circle cx="50" cy="50" r="40" fill="transparent" stroke="#e0e3e6" strokeWidth="12" />
          <circle
            cx="50"
            cy="50"
            r="40"
            fill="transparent"
            stroke="#005dac"
            strokeWidth="12"
            strokeDasharray="251.2"
            strokeDashoffset="138.16"
            strokeLinecap="round"
          />
          <circle
            cx="50"
            cy="50"
            r="40"
            fill="transparent"
            stroke="#944700"
            strokeWidth="12"
            strokeDasharray="251.2"
            strokeDashoffset="175.84"
            strokeLinecap="round"
            transform="rotate(162 50 50)"
          />
          <circle
            cx="50"
            cy="50"
            r="40"
            fill="transparent"
            stroke="#006e1c"
            strokeWidth="12"
            strokeDasharray="251.2"
            strokeDashoffset="188.4"
            strokeLinecap="round"
            transform="rotate(270 50 50)"
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-xs font-bold text-[#414752]/60 uppercase">Total</span>
          <span className="text-3xl font-black text-[#191c1e]">¥ 24.7k</span>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-x-12 gap-y-4 w-full px-4">
        {CATEGORIES.map((cat) => (
          <div key={cat.label} className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className={`w-3 h-3 rounded-full ${cat.color}`} />
              <span className="text-sm font-semibold text-[#414752]">{cat.label}</span>
            </div>
            <span className="text-sm font-bold">{cat.percent}%</span>
          </div>
        ))}
      </div>
    </div>
  </section>
);

// ---------------------------------------------------------------------------
// Budget Utilization Section
// ---------------------------------------------------------------------------
const BudgetUtilizationSection: React.FC = () => (
  <section className="space-y-6 border-b border-[#c1c6d4]/30 pb-10 px-6">
    <h3 className="text-xl font-bold text-[#191c1e]">Budget Utilization</h3>
    <div className="space-y-8">
      {BUDGET_ITEMS.map((item) => (
        <div key={item.label} className="space-y-3">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-3">
              <Icon name={item.icon} className={`text-2xl ${item.iconColor}`} />
              <span className="font-bold text-[#191c1e] text-lg">{item.label}</span>
            </div>
            <div className="text-right">
              <span className={`text-base font-black ${item.amountColor}`}>{item.spent}</span>
              <span className="text-[11px] text-[#414752] block uppercase font-bold">
                {item.total}
              </span>
            </div>
          </div>
          <div className="h-2 w-full bg-[#e0e3e6] rounded-full overflow-hidden">
            <div
              className={`h-full ${item.barColor} rounded-full`}
              style={{ width: `${item.percent}%` }}
            />
          </div>
        </div>
      ))}
    </div>
  </section>
);

// ---------------------------------------------------------------------------
// FAB
// ---------------------------------------------------------------------------
const FAB: React.FC = () => (
  <div className="fixed bottom-28 right-6 z-40">
    <button className="flex items-center gap-2 h-14 pl-4 pr-6 rounded-2xl bg-gradient-to-br from-[#005dac] to-[#1976d2] text-white shadow-2xl active:scale-95 duration-200 transition-all group border border-white/20">
      <Icon name="add" className="group-hover:rotate-90 transition-transform" />
      <span className="font-bold tracking-tight">Add Expense</span>
    </button>
  </div>
);

// ---------------------------------------------------------------------------
// Bottom Nav Bar
// ---------------------------------------------------------------------------
const BottomNavBar: React.FC = () => (
  <nav className="fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-4 pb-6 pt-3 bg-white/90 backdrop-blur-md border-t border-[#c1c6d4]/10 shadow-[0_-8px_24px_rgba(0,0,0,0.06)] rounded-t-3xl">
    {NAV_ITEMS.map((item) => (
      <Link
        key={item.label}
        to={item.route}
        className={`flex flex-col items-center justify-center px-5 py-1 rounded-2xl active:scale-90 duration-150 transition-all ${
          item.active ? "bg-[#005dac]/10 text-[#005dac]" : "text-slate-500 hover:text-[#005dac]"
        }`}
      >
        <Icon name={item.icon} filled={item.active ?? false} />
        <span className="text-[10px] font-bold uppercase tracking-wider mt-1">{item.label}</span>
      </Link>
    ))}
  </nav>
);

// ---------------------------------------------------------------------------
// Main
// ---------------------------------------------------------------------------
const Dashboard: React.FC = () => (
  <div className="bg-[#f7f9fc] text-[#191c1e] min-h-screen">
    <TopAppBar />
    <main className="pt-24 pb-32  max-w-md mx-auto space-y-10">
      <BalanceSummarySection />
      <SpendingCategorySection />
      <BudgetUtilizationSection />
      <RecentActivity />
    </main>
    <FAB />
    <BottomNavBar />
  </div>
);

export default Dashboard;
