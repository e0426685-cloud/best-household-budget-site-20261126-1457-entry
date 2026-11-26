/* HomeLedger — seed data for the Alvarez family, November 2026.
   All figures are invented for this demo household. */
window.HL_DATA = {
  family: "Alvarez Family",
  month: "November 2026",
  members: ["Daniel Alvarez", "Maya Alvarez", "Leo Alvarez", "Sofia Alvarez"],
  income: [
    { source: "Daniel — salary (Northgate Logistics)", amount: 4200, date: "2026-11-01" },
    { source: "Maya — freelance design", amount: 1650, date: "2026-11-14" },
    { source: "Savings account interest", amount: 18, date: "2026-11-30" }
  ],
  categories: [
    { id: "groceries",     label: "Groceries",     budget: 650,  color: "#2e7d5b" },
    { id: "housing",       label: "Rent & Mortgage", budget: 1450, color: "#33526e" },
    { id: "utilities",     label: "Utilities",     budget: 210,  color: "#8a6d1d" },
    { id: "transport",     label: "Transport",     budget: 320,  color: "#5b4a8a" },
    { id: "dining",        label: "Dining Out",    budget: 240,  color: "#b4552d" },
    { id: "entertainment", label: "Entertainment", budget: 150,  color: "#a03d63" },
    { id: "health",        label: "Health",        budget: 180,  color: "#2f6f7e" },
    { id: "household",     label: "Household",     budget: 120,  color: "#6b7a3a" },
    { id: "clothing",      label: "Clothing",      budget: 100,  color: "#7a4a2b" },
    { id: "savings",       label: "Savings",       budget: 800,  color: "#1f6f4a" }
  ],
  transactions: [
    { id: 1,  date: "2026-11-01", desc: "Rent — Maple Court apartment",        category: "housing",       amount: 1450.00 },
    { id: 2,  date: "2026-11-01", desc: "GreenMart weekly shop",               category: "groceries",     amount: 142.80 },
    { id: 3,  date: "2026-11-02", desc: "City electric bill",                  category: "utilities",     amount: 96.40 },
    { id: 4,  date: "2026-11-03", desc: "Bus & metro passes — Daniel",         category: "transport",     amount: 78.00 },
    { id: 5,  date: "2026-11-04", desc: "Pasta night at Nonna's",              category: "dining",        amount: 54.60 },
    { id: 6,  date: "2026-11-05", desc: "GreenMart weekly shop",               category: "groceries",     amount: 118.25 },
    { id: 7,  date: "2026-11-06", desc: "Cinema — Leo & Sofia, family film",   category: "entertainment", amount: 42.00 },
    { id: 8,  date: "2026-11-07", desc: "Petrol — family car",                 category: "transport",     amount: 46.50 },
    { id: 9,  date: "2026-11-08", desc: "Pharmacy — Maya's prescription",      category: "health",        amount: 24.90 },
    { id: 10, date: "2026-11-09", desc: "GreenMart weekly shop",               category: "groceries",     amount: 131.40 },
    { id: 11, date: "2026-11-10", desc: "Internet & phone bundle",             category: "utilities",     amount: 84.00 },
    { id: 12, date: "2026-11-11", desc: "School lunches — Leo & Sofia",        category: "dining",        amount: 38.00 },
    { id: 13, date: "2026-11-12", desc: "New winter coats — Leo & Sofia",      category: "clothing",      amount: 89.00 },
    { id: 14, date: "2026-11-13", desc: "GreenMart weekly shop",               category: "groceries",     amount: 126.90 },
    { id: 15, date: "2026-11-14", desc: "Streaming — movies & music",          category: "entertainment", amount: 27.98 },
    { id: 16, date: "2026-11-15", desc: "Transfer to emergency fund",          category: "savings",       amount: 500.00 },
    { id: 17, date: "2026-11-16", desc: "Petrol — family car",                 category: "transport",     amount: 52.30 },
    { id: 18, date: "2026-11-17", desc: "Dentist check-up — Sofia",            category: "health",        amount: 65.00 },
    { id: 19, date: "2026-11-18", desc: "GreenMart weekly shop",               category: "groceries",     amount: 109.55 },
    { id: 20, date: "2026-11-19", desc: "Birthday dinner — Maya's mum",        category: "dining",        amount: 86.40 },
    { id: 21, date: "2026-11-20", desc: "Water bill",                          category: "utilities",     amount: 41.20 },
    { id: 22, date: "2026-11-21", desc: "Board games & puzzle books",          category: "entertainment", amount: 33.50 },
    { id: 23, date: "2026-11-22", desc: "GreenMart weekly shop",               category: "groceries",     amount: 97.30 },
    { id: 24, date: "2026-11-23", desc: "Transfer to holiday fund",            category: "savings",       amount: 300.00 },
    { id: 25, date: "2026-11-24", desc: "Car wash & tyre check",               category: "transport",     amount: 28.00 },
    { id: 26, date: "2026-11-25", desc: "Cleaning supplies & light bulbs",     category: "household",     amount: 46.75 },
    { id: 27, date: "2026-11-25", desc: "Takeaway pizza — Friday night",       category: "dining",        amount: 31.90 },
    { id: 28, date: "2026-11-26", desc: "Gym membership — Daniel",             category: "health",        amount: 35.00 },
    { id: 29, date: "2026-11-26", desc: "GreenMart weekly shop",               category: "groceries",     amount: 88.40 },
    { id: 30, date: "2026-11-26", desc: "School fundraiser — raffle tickets",  category: "entertainment", amount: 15.00 }
  ],
  goals: [
    { id: "emergency", name: "Emergency fund",    target: 6000, saved: 4350, note: "Six months of essentials, for peace of mind." },
    { id: "holiday",   name: "Summer holiday",    target: 2400, saved: 1650, note: "Two weeks by the coast next July." },
    { id: "car",       name: "New family car",    target: 9000, saved: 2100, note: "Replace the old hatchback in 2027." }
  ],
  bills: [
    { name: "Rent — Maple Court",      amount: 1450.00, due: "Dec 1",  status: "paid" },
    { name: "City electric",           amount: 96.40,   due: "Dec 5",  status: "upcoming" },
    { name: "Internet & phone bundle", amount: 84.00,   due: "Dec 10", status: "upcoming" },
    { name: "Gym membership — Daniel",amount: 35.00,   due: "Dec 15", status: "upcoming" },
    { name: "Water bill",              amount: 41.20,   due: "Dec 20", status: "upcoming" },
    { name: "Home insurance",          amount: 62.00,   due: "Dec 28", status: "upcoming" }
  ],
  lastMonth: {
    groceries: 588.10, housing: 1450.00, utilities: 214.60, transport: 268.40,
    dining: 301.20, entertainment: 96.00, health: 142.50, household: 88.30,
    clothing: 42.00, savings: 700.00
  },
  history: [
    { month: "Jun", spending: 3560 },
    { month: "Jul", spending: 3890 },
    { month: "Aug", spending: 3410 },
    { month: "Sep", spending: 3720 },
    { month: "Oct", spending: 3891 },
    { month: "Nov", spending: 0 }
  ]
};
