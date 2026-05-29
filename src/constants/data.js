export const CATEGORIES = [
  { id: "food",          label: "Food & Dining",     icon: "🍜", color: "#FF6B6B" },
  { id: "transport",     label: "Transport",          icon: "🚇", color: "#4ECDC4" },
  { id: "entertainment", label: "Entertainment",      icon: "🎬", color: "#A78BFA" },
  { id: "shopping",      label: "Shopping",           icon: "🛍️", color: "#FB923C" },
  { id: "health",        label: "Health",             icon: "💊", color: "#34D399" },
  { id: "bills",         label: "Bills & Utilities",  icon: "⚡", color: "#60A5FA" },
  { id: "other",         label: "Other",              icon: "📦", color: "#F9A8D4" },
];

export const MONTHS = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
];

export const SAMPLE_DATA = [
  { id: "s1",  description: "Grocery run",       amount: 64.50,  category: "food",          date: "2026-05-20", type: "expense" },
  { id: "s2",  description: "Monthly salary",     amount: 3200,   category: "other",         date: "2026-05-01", type: "income"  },
  { id: "s3",  description: "Netflix",            amount: 15.99,  category: "entertainment", date: "2026-05-05", type: "expense" },
  { id: "s4",  description: "Uber rides",         amount: 32.40,  category: "transport",     date: "2026-05-12", type: "expense" },
  { id: "s5",  description: "Electric bill",      amount: 89.00,  category: "bills",         date: "2026-05-08", type: "expense" },
  { id: "s6",  description: "New shoes",          amount: 110.00, category: "shopping",      date: "2026-05-15", type: "expense" },
  { id: "s7",  description: "Doctor visit",       amount: 40.00,  category: "health",        date: "2026-05-18", type: "expense" },
  { id: "s8",  description: "Freelance project",  amount: 500,    category: "other",         date: "2026-05-10", type: "income"  },
  { id: "s9",  description: "Restaurant dinner",  amount: 78.00,  category: "food",          date: "2026-05-22", type: "expense" },
  { id: "s10", description: "Gym membership",     amount: 45.00,  category: "health",        date: "2026-05-03", type: "expense" },
];

export const CURRENT_DATE = "2026-05-23";
export const CURRENT_MONTH = 4;   // May (0-indexed)
export const CURRENT_YEAR  = 2026;
