export const mockUser = {
    name: "Alexander",
    netWorth: 842100.50,
    monthlyIncome: 14500,
    monthlyExpenses: 6200,
    healthScore: 92,
    fireTarget: 2500000,
    currentAge: 31,
    targetRetirementAge: 45,
};

export const netWorthHistory = [
    { month: "Jan", value: 720000 },
    { month: "Feb", value: 735000 },
    { month: "Mar", value: 742000 },
    { month: "Apr", value: 750000 },
    { month: "May", value: 765000 },
    { month: "Jun", value: 790000 },
    { month: "Jul", value: 812000 },
    { month: "Aug", value: 842100 }
];

export const healthScoreBreakdown = [
    { category: "Emergency Fund", score: 100, status: "Excellent", description: "6+ months of expenses saved." },
    { category: "Debt Management", score: 95, status: "Excellent", description: "Only low-interest mortgage remaining." },
    { category: "Retirement Savings", score: 85, status: "Good", description: "On track, but could optimize tax-advantaged accounts." },
    { category: "Diversification", score: 88, status: "Good", description: "Strong equity portfolio, low bond exposure." }
];

export const recentActivity = [
    { id: 1, type: "deposit", amount: 2500, date: "Today", description: "Vanguard Index Fund Auto-Invest" },
    { id: 2, type: "dividend", amount: 412.50, date: "Yesterday", description: "Quarterly Dividend (SCHD)" },
    { id: 3, type: "expense", amount: -1200, date: "Aug 15", description: "Mortgage Payment" },
    { id: 4, type: "transfer", amount: 1000, date: "Aug 12", description: "To High Yield Savings" }
];

export const chatMessages = [
    { role: "assistant", content: "Good morning, Alexander. I noticed your portfolio is heavily skewed towards US large-cap equities (82%). Given current market valuations, would you like me to run a scenario on increasing international exposure?" },
    { role: "user", content: "Show me the projected impact on my FIRE target if I shift 10% to international exactly as you suggested." },
    { role: "assistant", content: "Moving 10% from VOO to VXUS reduces projected volatility by 1.2% while only reducing expected CAGR by 0.15%. This keeps your target retirement age at 45, but improves your safe withdrawal rate success probability during the first decade to 98%." }
];
